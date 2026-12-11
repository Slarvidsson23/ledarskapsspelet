-- Gruppläget, efter användartestet: tyst röst, samtal, tyst röst igen.
--
-- * analys_efter: ledaren kan vänta med bedömningen av alternativen till efter andra röstningen, så att
--   samtalet handlar om argumenten och inte om vad spelet klassar som visat.
-- * skal: den som byter alternativ i andra röstningen kan skriva vad som fick hen att byta. Skälen visas utan
--   alias, i en ordning som inte följer vem eller när, och bara när minst tre har röstat i rundan.
-- * Lagen visar hur många som svarat, och ett lag med färre än tre röster visar inget snitt, så att ett litet
--   lag inte röjer en enskild röst.
-- * historik: när passet är slut får skärmen fördelningen per valpunkt, före och efter samtalet, för
--   sammanfattningen. Bara rundor med minst tre röster.

alter table public.klassrum add column analys_efter boolean not null default false;
alter table public.klassrum_svar add column skal text check (skal is null or char_length(skal) between 1 and 200);

drop function public.skapa_klassrum(uuid, text, integer);
create function public.skapa_klassrum(
  p_user uuid, p_fall text, p_antal_lag integer default 0, p_analys_efter boolean default false
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  tecken constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  k text;
begin
  delete from public.klassrum where utgar < now();
  if (select count(*) from public.klassrum where ledare = p_user) >= 5 then
    raise exception 'TOO_MANY';
  end if;
  loop
    k := '';
    for i in 1..6 loop
      k := k || substr(tecken, 1 + floor(random() * length(tecken))::int, 1);
    end loop;
    exit when not exists (select 1 from public.klassrum where kod = k);
  end loop;
  insert into public.klassrum (kod, ledare, fall, antal_lag, analys_efter)
  values (k, p_user, p_fall, greatest(0, least(6, coalesce(p_antal_lag, 0))), coalesce(p_analys_efter, false));
  return k;
end;
$$;

drop function public.rosta_klassrum(uuid, text, integer, text, integer, integer);
create function public.rosta_klassrum(
  p_user uuid, p_kod text, p_steg integer, p_val text, p_sakerhet integer, p_poang integer, p_skal text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  r public.klassrum;
  forsta text;
  s text := nullif(btrim(coalesce(p_skal, '')), '');
begin
  select * into r from public.klassrum where kod = upper(btrim(p_kod)) and utgar > now();
  if not found then raise exception 'NOT_FOUND'; end if;
  if not exists (select 1 from public.klassrum_deltagare where klassrum_id = r.id and user_id = p_user) then
    raise exception 'NOT_MEMBER';
  end if;
  if r.fas <> 'rosta' or r.steg <> p_steg then raise exception 'CLOSED'; end if;
  -- Ett skäl hör bara till ett byte i andra röstningen.
  if s is not null then
    select val into forsta from public.klassrum_svar
    where klassrum_id = r.id and steg = r.steg and runda = 0 and user_id = p_user;
    if r.runda <> 1 or forsta is null or forsta = p_val then s := null; end if;
  end if;
  insert into public.klassrum_svar (klassrum_id, steg, runda, user_id, val, sakerhet, poang, skal)
  values (r.id, r.steg, r.runda, p_user, p_val, p_sakerhet, p_poang, left(s, 200))
  on conflict (klassrum_id, steg, runda, user_id)
  do update set val = excluded.val, sakerhet = excluded.sakerhet, poang = excluded.poang,
    skal = excluded.skal, svarat = now();
end;
$$;

create or replace function public.las_klassrum(p_user uuid, p_kod text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  r public.klassrum;
  ar_ledare boolean;
  ar_med boolean;
  n_svar integer;
begin
  select * into r from public.klassrum where kod = upper(btrim(p_kod)) and utgar > now();
  if not found then raise exception 'NOT_FOUND'; end if;
  ar_ledare := r.ledare = p_user;
  ar_med := exists (select 1 from public.klassrum_deltagare where klassrum_id = r.id and user_id = p_user);
  if not ar_ledare and not ar_med then raise exception 'NOT_MEMBER'; end if;
  select count(*) into n_svar from public.klassrum_svar where klassrum_id = r.id and steg = r.steg and runda = r.runda;

  return jsonb_build_object(
    'kod', r.kod,
    'fall', r.fall,
    'val', r.val,
    'steg', r.steg,
    'runda', r.runda,
    'fas', r.fas,
    'antal_lag', r.antal_lag,
    'analys_efter', r.analys_efter,
    'ledare', ar_ledare,
    'deltagare', (select count(*) from public.klassrum_deltagare where klassrum_id = r.id),
    'svar', n_svar,
    'jag', (
      select jsonb_build_object('alias', d.alias, 'lag', d.lag, 'synas', d.synas,
        'rost', (select s.val from public.klassrum_svar s
                 where s.klassrum_id = r.id and s.steg = r.steg and s.runda = r.runda and s.user_id = p_user),
        'forsta', (select s.val from public.klassrum_svar s
                   where s.klassrum_id = r.id and s.steg = r.steg and s.runda = 0 and s.user_id = p_user),
        'poang', (select coalesce(sum(s.poang), 0) from public.klassrum_svar s
                  where s.klassrum_id = r.id and s.user_id = p_user
                    and (s.runda = 1 or not exists (
                      select 1 from public.klassrum_svar t where t.klassrum_id = r.id and t.steg = s.steg
                        and t.user_id = s.user_id and t.runda = 1))))
      from public.klassrum_deltagare d where d.klassrum_id = r.id and d.user_id = p_user
    ),
    'fordelning', case when r.fas = 'visa' and n_svar >= 3 then (
      select jsonb_object_agg(x.val, x.n) from (
        select s.val, count(*) as n from public.klassrum_svar s
        where s.klassrum_id = r.id and s.steg = r.steg and s.runda = r.runda group by s.val
      ) x
    ) end,
    'fordelning_forsta', case when r.fas = 'visa' and r.runda = 1 and (
      select count(*) from public.klassrum_svar s where s.klassrum_id = r.id and s.steg = r.steg and s.runda = 0
    ) >= 3 then (
      select jsonb_object_agg(x.val, x.n) from (
        select s.val, count(*) as n from public.klassrum_svar s
        where s.klassrum_id = r.id and s.steg = r.steg and s.runda = 0 group by s.val
      ) x
    ) end,
    -- Skälen till att byta: utan alias, ordnade efter texten, bara från tre röster i rundan.
    'skal', case when r.fas = 'visa' and r.runda = 1 and n_svar >= 3 then (
      select coalesce(jsonb_agg(s.skal order by md5(s.skal)), '[]'::jsonb) from public.klassrum_svar s
      where s.klassrum_id = r.id and s.steg = r.steg and s.runda = 1 and s.skal is not null
    ) end,
    -- Lagen: antal som svarat och snittpoäng per röst. Ett lag med färre än tre röster visar inget snitt.
    'lag', case when r.antal_lag > 0 and (select count(*) from public.klassrum_deltagare where klassrum_id = r.id) >= 3 then (
      select coalesce(jsonb_agg(jsonb_build_object('lag', g, 'medlemmar', m, 'svar', n,
        'snitt', case when n >= 3 then snitt end) order by g), '[]'::jsonb)
      from (
        select g,
          (select count(*) from public.klassrum_deltagare d where d.klassrum_id = r.id and d.lag = g) as m,
          (select count(*) from public.klassrum_svar s
            join public.klassrum_deltagare d on d.klassrum_id = s.klassrum_id and d.user_id = s.user_id
            where s.klassrum_id = r.id and d.lag = g) as n,
          (select round(avg(s.poang)::numeric, 2) from public.klassrum_svar s
            join public.klassrum_deltagare d on d.klassrum_id = s.klassrum_id and d.user_id = s.user_id
            where s.klassrum_id = r.id and d.lag = g) as snitt
        from generate_series(1, r.antal_lag) g
      ) t
    ) end,
    'lyft', case when (select count(*) from public.klassrum_deltagare where klassrum_id = r.id and synas) >= 3 then (
      select coalesce(jsonb_agg(jsonb_build_object('alias', alias, 'lyft', lyft) order by lyft desc, lower(alias)), '[]'::jsonb)
      from (
        select d.alias, coalesce(sum(b.poang - a.poang), 0) as lyft
        from public.klassrum_deltagare d
        left join public.klassrum_svar a on a.klassrum_id = d.klassrum_id and a.user_id = d.user_id and a.runda = 0
        left join public.klassrum_svar b on b.klassrum_id = a.klassrum_id and b.user_id = a.user_id
          and b.steg = a.steg and b.runda = 1
        where d.klassrum_id = r.id and d.synas and b.val is not null
        group by d.alias
        having coalesce(sum(b.poang - a.poang), 0) > 0
        order by 2 desc, lower(d.alias)
        limit 5
      ) t
    ) end,
    -- Sammanfattningen när passet är slut: per valpunkt och runda, antal röster och fördelning från tre röster.
    'historik', case when r.fas = 'slut' then (
      select coalesce(jsonb_agg(jsonb_build_object('steg', h.steg, 'runda', h.runda, 'svar', h.n,
        'fordelning', case when h.n >= 3 then h.f end) order by h.steg, h.runda), '[]'::jsonb)
      from (
        select x.steg, x.runda, sum(x.c)::int as n, jsonb_object_agg(x.val, x.c) as f
        from (
          select s.steg, s.runda, s.val, count(*) as c from public.klassrum_svar s
          where s.klassrum_id = r.id group by s.steg, s.runda, s.val
        ) x
        group by x.steg, x.runda
      ) h
    ) end
  );
end;
$$;

revoke all on function public.skapa_klassrum(uuid, text, integer, boolean) from public, anon, authenticated;
revoke all on function public.rosta_klassrum(uuid, text, integer, text, integer, integer, text) from public, anon, authenticated;
grant execute on function public.skapa_klassrum(uuid, text, integer, boolean) to service_role;
grant execute on function public.rosta_klassrum(uuid, text, integer, text, integer, integer, text) to service_role;
