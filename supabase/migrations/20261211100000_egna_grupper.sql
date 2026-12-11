-- Egna grupper: kompisgäng och team skapar en grupp själva och delar koden. Gruppen får samma topplista och
-- gruppmål som testgrupperna, och ett flöde där medlemmarna ser varandras framgångar.
--
-- Principer
-- * Flödet visar bara medlemmar som valt att synas på topplistan, och bara deras alias.
-- * Framgångar är sådant spelaren gjort: klara fall, medaljer och diplom. Inga bedömningar av enskilda val.
-- * Så valde gruppen visar antal per val, och bara när minst fem i gruppen valt i scenen, som för alla.
-- * Spelservern räknar medaljer och diplom ur spelarens logg. Klienten skickar inget av det.

alter table public.grupp add column skapad_av uuid references auth.users (id) on delete set null;
alter table public.grupp add column egen boolean not null default false;

comment on column public.grupp.egen is 'Skapad av en spelare, inte av administratören.';

-- Poängen sparar nu också antal medaljer och diplom, som flödet visar.
create or replace function public.spara_poang(p_user uuid, p_poang jsonb)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if jsonb_typeof(p_poang) <> 'object'
    or jsonb_typeof(p_poang -> 'total') <> 'number'
    or jsonb_typeof(p_poang -> 'fall') <> 'number'
    or jsonb_typeof(p_poang -> 'utveckling') not in ('number', 'null')
    or coalesce(jsonb_typeof(p_poang -> 'klara'), 'number') <> 'number'
    or coalesce(jsonb_typeof(p_poang -> 'medaljer'), 'number') <> 'number'
    or coalesce(jsonb_typeof(p_poang -> 'diplom'), 'number') <> 'number' then
    raise exception 'INVALID';
  end if;
  insert into public.profil (user_id) values (p_user) on conflict (user_id) do nothing;
  update public.profil
  set poang = jsonb_build_object(
      'val', p_poang -> 'val', 'engagemang', p_poang -> 'engagemang', 'total', p_poang -> 'total',
      'utveckling', p_poang -> 'utveckling', 'fall', p_poang -> 'fall',
      'klara', coalesce(p_poang -> 'klara', '0'::jsonb),
      'medaljer', coalesce(p_poang -> 'medaljer', '0'::jsonb),
      'diplom', coalesce(p_poang -> 'diplom', '0'::jsonb)
    ),
    poang_at = now()
  where user_id = p_user;
end;
$$;

-- En spelare skapar en egen grupp och går med i den. Högst tre egna grupper per spelare.
create or replace function public.skapa_egen_grupp(p_user uuid, p_namn text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  g public.grupp;
  k text;
  i integer := 0;
begin
  if p_namn is null or length(btrim(p_namn)) not between 2 and 40 then
    raise exception 'INVALID';
  end if;
  if (select count(*) from public.grupp where skapad_av = p_user and egen) >= 3 then
    raise exception 'TOO_MANY';
  end if;
  loop
    k := translate(upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6)), '01', 'XY');
    begin
      insert into public.grupp (namn, kod, skapad_av, egen) values (btrim(p_namn), k, p_user, true) returning * into g;
      exit;
    exception when unique_violation then
      i := i + 1;
      if i > 10 then raise; end if;
    end;
  end loop;
  insert into public.profil (user_id) values (p_user) on conflict (user_id) do nothing;
  update public.profil set grupp_id = g.id where user_id = p_user;
  return jsonb_build_object('namn', g.namn, 'kod', g.kod);
end;
$$;

-- Gruppens flöde: medlemmar som valt att synas, med alias och det de gjort. Senast aktiva först.
create or replace function public.las_gruppflode(p_user uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with egen as (
    select g.id, g.namn, g.egen from public.profil p join public.grupp g on g.id = p.grupp_id where p.user_id = p_user
  )
  select case when (select id from egen) is null then null else jsonb_build_object(
    'grupp', (select namn from egen),
    'egen', (select egen from egen),
    'medlemmar', (select count(*) from public.profil where grupp_id = (select id from egen)),
    'rader', coalesce((
      select jsonb_agg(jsonb_build_object(
        'alias', p.alias,
        'du', p.user_id = p_user,
        'klara', coalesce((p.poang ->> 'klara')::int, 0),
        'medaljer', coalesce((p.poang ->> 'medaljer')::int, 0),
        'diplom', coalesce((p.poang ->> 'diplom')::int, 0),
        'utveckling', (p.poang ->> 'utveckling')::numeric,
        'senast', to_char(p.poang_at at time zone 'Europe/Stockholm', 'YYYY-MM-DD')
      ) order by p.poang_at desc nulls last, lower(p.alias))
      from public.profil p
      where p.grupp_id = (select id from egen) and p.topplista and p.alias is not null and p.poang is not null
    ), '[]'::jsonb)
  ) end;
$$;

-- Så valde gruppen: som las_valfordelning, men bara för spelarna i den egna gruppen. Minst fem val per scen.
create or replace function public.las_valfordelning_grupp(p_user uuid, p_scenes text[])
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  gid uuid := (select grupp_id from public.profil where user_id = p_user);
begin
  if p_scenes is null or cardinality(p_scenes) > 100 then
    raise exception 'INVALID';
  end if;
  if gid is null then
    return '{}'::jsonb;
  end if;
  return coalesce((
    select jsonb_object_agg(scene, jsonb_build_object('n', n, 'val', val))
    from (
      select v.scene, sum(v.k)::int as n, jsonb_object_agg(v.choice, v.k) as val
      from (
        select s.scene, s.choice, count(*)::int as k
        from game_private.valstatistik s
        join public.profil p on p.user_id = s.user_id and p.grupp_id = gid
        where s.scene = any (p_scenes)
        group by s.scene, s.choice
      ) v
      group by v.scene
      having sum(v.k) >= 5
    ) t
  ), '{}'::jsonb);
end;
$$;

revoke all on function public.skapa_egen_grupp(uuid, text) from public, anon, authenticated;
revoke all on function public.las_gruppflode(uuid) from public, anon, authenticated;
revoke all on function public.las_valfordelning_grupp(uuid, text[]) from public, anon, authenticated;
grant execute on function public.skapa_egen_grupp(uuid, text) to service_role;
grant execute on function public.las_gruppflode(uuid) to service_role;
grant execute on function public.las_valfordelning_grupp(uuid, text[]) to service_role;

-- Radera mina uppgifter tar nu också bort röster och deltagande i gruppläget, och pass spelaren lett.
create or replace function public.delete_player_data(p_user uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from game_private.rating where rater_id = p_user;
  delete from game_private.spar where user_id = p_user;
  delete from game_private.valstatistik where user_id = p_user;
  delete from public.klassrum_svar where user_id = p_user;
  delete from public.klassrum_deltagare where user_id = p_user;
  delete from public.klassrum where ledare = p_user;
  update public.grupp set skapad_av = null where skapad_av = p_user;
  delete from public.playthrough where user_id = p_user;
  delete from public.profil where user_id = p_user;
end;
$$;

revoke all on function public.delete_player_data(uuid) from public, anon, authenticated;
grant execute on function public.delete_player_data(uuid) to service_role;
