-- Gruppläget: ett pass där en grupp spelar ett fall tillsammans, till exempel i ett klassrum med en skärm.
-- Ledaren för passet skapar det och får en kod. Deltagarna går med med koden och ett alias. Alla röstar på samma
-- valpunkt, sedan visar skärmen hur gruppen röstade och hur varje alternativ bedöms, och gruppen samtalar.
--
-- Skrivning och läsning går bara via spelservern (service_role). Spelservern räknar fram bedömningen och poängen
-- ur motorn; tabellerna sparar bara resultatet. Ingen ser en enskild deltagares röst. Fördelningen visas först
-- när minst tre har röstat, och topplistan visar bara alias för den som valt att synas, rangordnad efter lyft.

create table public.klassrum (
  id uuid primary key default gen_random_uuid(),
  kod text not null unique check (kod ~ '^[A-HJ-NP-Z2-9]{6}$'),
  ledare uuid not null references auth.users (id) on delete cascade,
  fall text not null check (char_length(fall) between 1 and 64),
  -- Gruppens gemensamma väg: valen i ordning. Spelas om av motorn i spelservern.
  val jsonb not null default '[]'::jsonb check (jsonb_typeof(val) = 'array'),
  steg integer not null default 0 check (steg >= 0),
  -- 0: första röstningen, 1: röstningen efter samtalet.
  runda integer not null default 0 check (runda in (0, 1)),
  fas text not null default 'samlas' check (fas in ('samlas', 'rosta', 'visa', 'slut')),
  antal_lag integer not null default 0 check (antal_lag between 0 and 6),
  skapad timestamptz not null default now(),
  andrad timestamptz not null default now(),
  utgar timestamptz not null default now() + interval '8 hours'
);

comment on table public.klassrum is 'Pass i gruppläget. Skapas och styrs av ledaren via spelservern.';

create table public.klassrum_deltagare (
  klassrum_id uuid not null references public.klassrum (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  alias text not null check (char_length(btrim(alias)) between 2 and 24),
  lag integer check (lag between 1 and 6),
  synas boolean not null default false,
  ansluten timestamptz not null default now(),
  primary key (klassrum_id, user_id)
);
create unique index klassrum_deltagare_alias on public.klassrum_deltagare (klassrum_id, lower(btrim(alias)));

create table public.klassrum_svar (
  klassrum_id uuid not null references public.klassrum (id) on delete cascade,
  steg integer not null,
  runda integer not null check (runda in (0, 1)),
  user_id uuid not null references auth.users (id) on delete cascade,
  val text not null check (char_length(val) between 1 and 64),
  sakerhet integer check (sakerhet between 0 and 100),
  poang integer not null check (poang between 0 and 3),
  svarat timestamptz not null default now(),
  primary key (klassrum_id, steg, runda, user_id)
);

alter table public.klassrum enable row level security;
alter table public.klassrum_deltagare enable row level security;
alter table public.klassrum_svar enable row level security;
revoke all on public.klassrum, public.klassrum_deltagare, public.klassrum_svar from anon, authenticated;
grant all on public.klassrum, public.klassrum_deltagare, public.klassrum_svar to service_role;

-- ———————————————————————————————————————————— Skapa och gå med

create or replace function public.skapa_klassrum(p_user uuid, p_fall text, p_antal_lag integer default 0)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  tecken constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  k text;
begin
  -- Gamla pass städas bort när ett nytt skapas.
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
  insert into public.klassrum (kod, ledare, fall, antal_lag)
  values (k, p_user, p_fall, greatest(0, least(6, coalesce(p_antal_lag, 0))));
  return k;
end;
$$;

-- Går med i passet, eller byter alias. Laget väljs av spelservern: det minsta laget, så att ingen väljer bort någon.
create or replace function public.ga_med_klassrum(p_user uuid, p_kod text, p_alias text, p_synas boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  r public.klassrum;
  l integer;
begin
  select * into r from public.klassrum where kod = upper(btrim(p_kod)) and utgar > now();
  if not found then raise exception 'NOT_FOUND'; end if;
  if r.fas = 'slut' then raise exception 'FINISHED'; end if;
  if char_length(btrim(coalesce(p_alias, ''))) not between 2 and 24 then raise exception 'INVALID'; end if;
  if exists (
    select 1 from public.klassrum_deltagare
    where klassrum_id = r.id and lower(btrim(alias)) = lower(btrim(p_alias)) and user_id <> p_user
  ) then
    raise exception 'ALIAS_TAKEN';
  end if;
  if r.antal_lag > 0 then
    select coalesce((
      select x.lag from (
        select g as lag, (select count(*) from public.klassrum_deltagare d where d.klassrum_id = r.id and d.lag = g) as n
        from generate_series(1, r.antal_lag) g
      ) x order by x.n, x.lag limit 1
    ), 1) into l;
  end if;
  insert into public.klassrum_deltagare (klassrum_id, user_id, alias, lag, synas)
  values (r.id, p_user, btrim(p_alias), l, coalesce(p_synas, false))
  on conflict (klassrum_id, user_id) do update set alias = excluded.alias, synas = excluded.synas;
end;
$$;

-- ———————————————————————————————————————————— Rösta och styra

-- Spelservern räknar poängen ur motorns bedömning av alternativet och skickar med den. En röst kan ändras
-- så länge röstningen pågår.
create or replace function public.rosta_klassrum(
  p_user uuid, p_kod text, p_steg integer, p_val text, p_sakerhet integer, p_poang integer
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  r public.klassrum;
begin
  select * into r from public.klassrum where kod = upper(btrim(p_kod)) and utgar > now();
  if not found then raise exception 'NOT_FOUND'; end if;
  if not exists (select 1 from public.klassrum_deltagare where klassrum_id = r.id and user_id = p_user) then
    raise exception 'NOT_MEMBER';
  end if;
  if r.fas <> 'rosta' or r.steg <> p_steg then raise exception 'CLOSED'; end if;
  insert into public.klassrum_svar (klassrum_id, steg, runda, user_id, val, sakerhet, poang)
  values (r.id, r.steg, r.runda, p_user, p_val, p_sakerhet, p_poang)
  on conflict (klassrum_id, steg, runda, user_id)
  do update set val = excluded.val, sakerhet = excluded.sakerhet, poang = excluded.poang, svarat = now();
end;
$$;

-- Ledaren styr passet. p_val är gruppens nya gemensamma väg när berättelsen går vidare (spelservern har spelat
-- den i motorn och vet att den håller).
create or replace function public.styr_klassrum(
  p_user uuid, p_kod text, p_fas text, p_runda integer, p_val jsonb default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  r public.klassrum;
begin
  select * into r from public.klassrum where kod = upper(btrim(p_kod)) and utgar > now() for update;
  if not found then raise exception 'NOT_FOUND'; end if;
  if r.ledare <> p_user then raise exception 'FORBIDDEN'; end if;
  if p_fas not in ('samlas', 'rosta', 'visa', 'slut') or p_runda not in (0, 1) then raise exception 'INVALID'; end if;
  if p_val is not null and jsonb_typeof(p_val) <> 'array' then raise exception 'INVALID'; end if;
  update public.klassrum
  set fas = p_fas,
      runda = p_runda,
      val = coalesce(p_val, val),
      steg = case when p_val is not null and jsonb_array_length(p_val) <> jsonb_array_length(val) then steg + 1 else steg end,
      andrad = now()
  where id = r.id;
end;
$$;

-- ———————————————————————————————————————————— Läsa

-- Läget för en deltagare eller ledaren. Ingen enskild röst syns, utom den egna. Fördelningen per alternativ
-- visas i visningsfasen och bara när minst tre har röstat i rundan.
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
    -- Den första röstningens fördelning, för att visa hur gruppen ändrade sig efter samtalet.
    'fordelning_forsta', case when r.fas = 'visa' and r.runda = 1 and (
      select count(*) from public.klassrum_svar s where s.klassrum_id = r.id and s.steg = r.steg and s.runda = 0
    ) >= 3 then (
      select jsonb_object_agg(x.val, x.n) from (
        select s.val, count(*) as n from public.klassrum_svar s
        where s.klassrum_id = r.id and s.steg = r.steg and s.runda = 0 group by s.val
      ) x
    ) end,
    -- Lagen: snittpoäng per röst, så att lagets storlek inte avgör. Visas från tre deltagare i passet.
    'lag', case when r.antal_lag > 0 and (select count(*) from public.klassrum_deltagare where klassrum_id = r.id) >= 3 then (
      select coalesce(jsonb_agg(jsonb_build_object('lag', g, 'medlemmar', m, 'snitt', snitt) order by g), '[]'::jsonb)
      from (
        select g,
          (select count(*) from public.klassrum_deltagare d where d.klassrum_id = r.id and d.lag = g) as m,
          (select round(avg(s.poang)::numeric, 2) from public.klassrum_svar s
            join public.klassrum_deltagare d on d.klassrum_id = s.klassrum_id and d.user_id = s.user_id
            where s.klassrum_id = r.id and d.lag = g) as snitt
        from generate_series(1, r.antal_lag) g
      ) t
    ) end,
    -- Störst lyft: hur mycket röstningen efter samtalet höjde poängen mot den första, summerat över passet.
    -- Bara deltagare som valt att synas, bara alias, och bara när minst tre syns.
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
    ) end
  );
end;
$$;

revoke all on function public.skapa_klassrum(uuid, text, integer) from public, anon, authenticated;
revoke all on function public.ga_med_klassrum(uuid, text, text, boolean) from public, anon, authenticated;
revoke all on function public.rosta_klassrum(uuid, text, integer, text, integer, integer) from public, anon, authenticated;
revoke all on function public.styr_klassrum(uuid, text, text, integer, jsonb) from public, anon, authenticated;
revoke all on function public.las_klassrum(uuid, text) from public, anon, authenticated;
grant execute on function public.skapa_klassrum(uuid, text, integer) to service_role;
grant execute on function public.ga_med_klassrum(uuid, text, text, boolean) to service_role;
grant execute on function public.rosta_klassrum(uuid, text, integer, text, integer, integer) to service_role;
grant execute on function public.styr_klassrum(uuid, text, text, integer, jsonb) to service_role;
grant execute on function public.las_klassrum(uuid, text) to service_role;
