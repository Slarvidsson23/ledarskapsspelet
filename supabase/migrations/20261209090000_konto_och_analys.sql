-- Konto, profil, testgrupper, användningsspår och administratörens analys.
--
-- Principer
-- * Gäster spelar som förut med ett anonymt konto. Ett konto med e-post är samma användare: id:t ändras inte när
--   gästen sparar sin profil, så omgången följer med.
-- * Profilen läser spelaren själv (RLS). All skrivning går via spelservern (Edge Function konto).
-- * Användningsspåret (vyer, klick, tider) sparas bara med samtycke och ligger i game_private. Det når bara
--   administratörer, via funktioner som kontrollerar behörigheten.
-- * En administratör får inte samtidigt vara bedömare. Administratören ser motorns bedömning och vem som spelade,
--   och bedömarna ska vara blinda för båda.

-- ———————————————————————————————————————————— Testgrupper och profil

create table public.grupp (
  id uuid primary key default gen_random_uuid(),
  namn text not null check (length(namn) between 1 and 80),
  kod text not null unique check (kod ~ '^[A-Z0-9]{4,12}$'),
  created_at timestamptz not null default now()
);

comment on table public.grupp is 'Testgrupper. Spelaren går med via koden. Skapas av administratören.';

alter table public.grupp enable row level security;
revoke all on public.grupp from anon, authenticated;
grant all on public.grupp to service_role;

create table public.profil (
  user_id uuid primary key references auth.users (id) on delete cascade,
  visningsnamn text check (visningsnamn is null or length(visningsnamn) between 1 and 60),
  grupp_id uuid references public.grupp (id) on delete set null,
  -- Samtycke till att vyer, klick och tider sparas. null: inte tillfrågad ännu.
  samtycke boolean,
  samtycke_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profil is 'Spelarens profil. Läses av spelaren själv, skrivs bara via spelservern.';

create trigger profil_touch before update on public.profil
  for each row execute function public.touch_updated_at();

alter table public.profil enable row level security;
revoke all on public.profil from anon, authenticated;
grant select on public.profil to authenticated;
grant all on public.profil to service_role;

create policy profil_own on public.profil
  for select to authenticated
  using (user_id = (select auth.uid()));

-- ———————————————————————————————————————————— Administratörer

create table public.admin_user (
  user_id uuid primary key references auth.users (id) on delete cascade,
  note text check (note is null or length(note) <= 200),
  created_at timestamptz not null default now()
);

comment on table public.admin_user is
  'Administratörer. Läggs till för hand: insert into public.admin_user (user_id, note) '
  'select id, ''namn'' from auth.users where email = ''...''. Den som är bedömare kan inte vara administratör.';

alter table public.admin_user enable row level security;
revoke all on public.admin_user from anon, authenticated;
grant all on public.admin_user to service_role;

-- ———————————————————————————————————————————— Användningsspåret

create table game_private.spar (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  -- Ett id per flik och besök, så att tider kan räknas mellan händelser i samma besök.
  session text not null check (length(session) between 8 and 64),
  kind text not null check (kind in ('session', 'vy', 'scen', 'oppna', 'klick', 'fel', 'tema')),
  target text check (target is null or length(target) <= 120),
  scene text check (scene is null or length(scene) <= 64),
  ms integer check (ms is null or ms between 0 and 86400000),
  at timestamptz not null,
  received_at timestamptz not null default now()
);

create index spar_user_at on game_private.spar (user_id, at);
create index spar_at on game_private.spar (at);

create table game_private.avvikelse_notering (
  nyckel text primary key check (length(nyckel) between 1 and 200),
  status text not null check (status in ('ny', 'noterad', 'atgardad', 'ignorerad')),
  notering text check (notering is null or length(notering) <= 2000),
  av uuid references auth.users (id) on delete set null,
  updated_at timestamptz not null default now()
);

grant all on all tables in schema game_private to service_role;

-- ———————————————————————————————————————————— Spelserverns funktioner

create or replace function public.las_profil(p_user uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'visningsnamn', p.visningsnamn,
    'samtycke', p.samtycke,
    'grupp', case when g.id is null then null else jsonb_build_object('namn', g.namn, 'kod', g.kod) end
  )
  from (select p_user as id) u
  left join public.profil p on p.user_id = u.id
  left join public.grupp g on g.id = p.grupp_id;
$$;

-- Ändrar bara de fält som finns i p_andring. Tom gruppkod lämnar gruppen.
create or replace function public.spara_profil(p_user uuid, p_andring jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  g uuid;
  namn text;
begin
  if jsonb_typeof(p_andring) <> 'object' then
    raise exception 'INVALID';
  end if;
  insert into public.profil (user_id) values (p_user) on conflict (user_id) do nothing;

  if p_andring ? 'visningsnamn' then
    namn := nullif(btrim(coalesce(p_andring ->> 'visningsnamn', '')), '');
    if namn is not null and length(namn) > 60 then
      raise exception 'INVALID';
    end if;
    update public.profil set visningsnamn = namn where user_id = p_user;
  end if;

  if p_andring ? 'gruppkod' then
    if coalesce(p_andring ->> 'gruppkod', '') = '' then
      update public.profil set grupp_id = null where user_id = p_user;
    else
      select id into g from public.grupp where kod = upper(btrim(p_andring ->> 'gruppkod'));
      if not found then
        raise exception 'NOT_FOUND';
      end if;
      update public.profil set grupp_id = g where user_id = p_user;
    end if;
  end if;

  if p_andring ? 'samtycke' then
    if jsonb_typeof(p_andring -> 'samtycke') <> 'boolean' then
      raise exception 'INVALID';
    end if;
    update public.profil
    set samtycke = (p_andring ->> 'samtycke')::boolean, samtycke_at = now()
    where user_id = p_user;
    -- Den som tar tillbaka samtycket får sitt spår raderat.
    if not (p_andring ->> 'samtycke')::boolean then
      delete from game_private.spar where user_id = p_user;
    end if;
  end if;

  return public.las_profil(p_user);
end;
$$;

-- Sparar en sats spårhändelser. Utan samtycke sparas ingenting. Returnerar antalet sparade.
create or replace function public.spara_spar(p_user uuid, p_session text, p_rader jsonb)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  r jsonb;
  n integer := 0;
  t timestamptz;
  senaste integer;
begin
  if p_session is null or p_session !~ '^[A-Za-z0-9-]{8,64}$' or jsonb_typeof(p_rader) <> 'array' then
    raise exception 'INVALID';
  end if;
  if jsonb_array_length(p_rader) > 200 then
    raise exception 'INVALID';
  end if;
  if not coalesce((select samtycke from public.profil where user_id = p_user), false) then
    return 0;
  end if;
  -- Ett tak per minut, så att en trasig klient inte fyller tabellen.
  select count(*) into senaste from game_private.spar
  where user_id = p_user and received_at > now() - interval '1 minute';
  if senaste > 600 then
    return 0;
  end if;

  for r in select * from jsonb_array_elements(p_rader) loop
    if jsonb_typeof(r) <> 'object'
      or coalesce(r ->> 'kind', '') not in ('session', 'vy', 'scen', 'oppna', 'klick', 'fel', 'tema') then
      continue;
    end if;
    begin
      t := (r ->> 'at')::timestamptz;
    exception when others then
      t := null;
    end;
    -- Klientens klocka används för ordningen inom ett besök, men bara om den är rimlig.
    if t is null or t < now() - interval '2 days' or t > now() + interval '5 minutes' then
      t := now();
    end if;
    insert into game_private.spar (user_id, session, kind, target, scene, ms, at)
    values (
      p_user, p_session, r ->> 'kind',
      nullif(left(r ->> 'target', 120), ''),
      case when coalesce(r ->> 'scene', '') ~ '^[A-Za-z0-9_.\-]{1,64}$' then r ->> 'scene' end,
      case when jsonb_typeof(r -> 'ms') = 'number' and (r ->> 'ms')::numeric between 0 and 86400000
        then round((r ->> 'ms')::numeric)::integer end,
      t
    );
    n := n + 1;
  end loop;
  return n;
end;
$$;

-- ———————————————————————————————————————————— Administratörens funktioner

create or replace function public.is_admin(p_user uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admin_user where user_id = p_user)
    and not exists (select 1 from public.rater where user_id = p_user);
$$;

-- Allt som behövs för översikten. Omgångar som varit aktiva sedan p_fran, med hela sina händelseloggar.
-- Fritexter tas bort av spelservern innan något lämnar den; spåret följer med bara för dem som samtyckt.
create or replace function public.admin_export(p_admin uuid, p_fran timestamptz)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  res jsonb;
begin
  if not public.is_admin(p_admin) then
    raise exception 'NOT_ALLOWED';
  end if;
  with pts as (
    select * from public.playthrough where updated_at >= p_fran
  ),
  anv as (
    select distinct user_id from pts
    union
    select user_id from public.profil where updated_at >= p_fran
  )
  select jsonb_build_object(
    'users', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', u.id, 'email', u.email, 'skapad', u.created_at,
        'namn', p.visningsnamn, 'grupp', p.grupp_id, 'samtycke', coalesce(p.samtycke, false)
      ))
      from anv a join auth.users u on u.id = a.user_id
      left join public.profil p on p.user_id = u.id
    ), '[]'::jsonb),
    'grupper', coalesce((
      select jsonb_agg(jsonb_build_object('id', id, 'namn', namn, 'kod', kod, 'skapad', created_at) order by created_at)
      from public.grupp
    ), '[]'::jsonb),
    'omgangar', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', id, 'user', user_id, 'kurs', course_id, 'version', content_version, 'status', status,
        'skapad', created_at, 'andrad', updated_at
      ))
      from pts
    ), '[]'::jsonb),
    'handelser', coalesce((
      select jsonb_agg(jsonb_build_object('p', e.playthrough_id, 's', e.seq, 'e', e.event, 't', e.created_at)
        order by e.playthrough_id, e.seq)
      from public.playthrough_event e join pts on pts.id = e.playthrough_id
    ), '[]'::jsonb),
    'spar', coalesce((
      select jsonb_agg(jsonb_build_object(
        'u', s.user_id, 'sid', s.session, 'k', s.kind, 'tg', s.target, 'sc', s.scene, 'ms', s.ms, 't', s.at
      ) order by s.user_id, s.session, s.at, s.id)
      from game_private.spar s
      join public.profil p on p.user_id = s.user_id and p.samtycke
      where s.at >= p_fran
    ), '[]'::jsonb),
    -- Bedömarnas överensstämmelse per kriterium, utan omgång eller spelare.
    'bedomning', coalesce((
      select jsonb_agg(x) from (
        select jsonb_build_object(
          'scen', i.scene_id, 'krit', c ->> 'key', 'motor', i.engine_levels ->> (c ->> 'key'),
          'a', (array_agg(r.levels order by r.created_at, r.rater_id))[1] ->> (c ->> 'key'),
          'b', (array_agg(r.levels order by r.created_at, r.rater_id))[2] ->> (c ->> 'key')
        ) as x
        from game_private.rating_item i
        join game_private.rating r on r.item_id = i.id
        cross join lateral jsonb_array_elements(i.criteria) c
        group by i.id, i.scene_id, i.engine_levels, c
        having count(*) >= 2
      ) t
    ), '[]'::jsonb),
    'noteringar', coalesce((
      select jsonb_agg(jsonb_build_object('nyckel', nyckel, 'status', status, 'notering', notering, 'andrad', updated_at))
      from game_private.avvikelse_notering
    ), '[]'::jsonb)
  ) into res;
  return res;
end;
$$;

-- En spelare i detalj: alla omgångar och händelser, och spåret om hon samtyckt.
create or replace function public.admin_person(p_admin uuid, p_user uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  res jsonb;
  ok boolean;
begin
  if not public.is_admin(p_admin) then
    raise exception 'NOT_ALLOWED';
  end if;
  if not exists (select 1 from auth.users where id = p_user) then
    raise exception 'NOT_FOUND';
  end if;
  ok := coalesce((select samtycke from public.profil where user_id = p_user), false);
  select jsonb_build_object(
    'user', (
      select jsonb_build_object(
        'id', u.id, 'email', u.email, 'skapad', u.created_at,
        'namn', p.visningsnamn, 'grupp', p.grupp_id, 'samtycke', coalesce(p.samtycke, false)
      )
      from auth.users u left join public.profil p on p.user_id = u.id where u.id = p_user
    ),
    'omgangar', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', id, 'user', user_id, 'kurs', course_id, 'version', content_version, 'status', status,
        'skapad', created_at, 'andrad', updated_at
      ) order by created_at)
      from public.playthrough where user_id = p_user
    ), '[]'::jsonb),
    'handelser', coalesce((
      select jsonb_agg(jsonb_build_object('p', e.playthrough_id, 's', e.seq, 'e', e.event, 't', e.created_at)
        order by e.playthrough_id, e.seq)
      from public.playthrough_event e join public.playthrough p on p.id = e.playthrough_id
      where p.user_id = p_user
    ), '[]'::jsonb),
    'spar', case when ok then coalesce((
      select jsonb_agg(jsonb_build_object(
        'u', s.user_id, 'sid', s.session, 'k', s.kind, 'tg', s.target, 'sc', s.scene, 'ms', s.ms, 't', s.at
      ) order by s.session, s.at, s.id)
      from game_private.spar s where s.user_id = p_user
    ), '[]'::jsonb) else '[]'::jsonb end
  ) into res;
  return res;
end;
$$;

create or replace function public.admin_skapa_grupp(p_admin uuid, p_namn text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  g public.grupp;
  kod text;
  i integer := 0;
begin
  if not public.is_admin(p_admin) then
    raise exception 'NOT_ALLOWED';
  end if;
  if p_namn is null or length(btrim(p_namn)) not between 1 and 80 then
    raise exception 'INVALID';
  end if;
  loop
    -- Sex tecken utan tecken som går att förväxla (0/O, 1/I).
    kod := translate(upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6)), '01', 'XY');
    begin
      insert into public.grupp (namn, kod) values (btrim(p_namn), kod) returning * into g;
      exit;
    exception when unique_violation then
      i := i + 1;
      if i > 10 then
        raise;
      end if;
    end;
  end loop;
  return jsonb_build_object('id', g.id, 'namn', g.namn, 'kod', g.kod, 'skapad', g.created_at);
end;
$$;

create or replace function public.admin_notera(p_admin uuid, p_nyckel text, p_status text, p_notering text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin(p_admin) then
    raise exception 'NOT_ALLOWED';
  end if;
  if p_nyckel is null or length(p_nyckel) not between 1 and 200
    or coalesce(p_status, '') not in ('ny', 'noterad', 'atgardad', 'ignorerad') then
    raise exception 'INVALID';
  end if;
  insert into game_private.avvikelse_notering (nyckel, status, notering, av, updated_at)
  values (p_nyckel, p_status, nullif(left(p_notering, 2000), ''), p_admin, now())
  on conflict (nyckel) do update
  set status = excluded.status, notering = excluded.notering, av = excluded.av, updated_at = now();
end;
$$;

-- Radering omfattar nu också profilen och spåret.
create or replace function public.delete_player_data(p_user uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from game_private.rating where rater_id = p_user;
  delete from game_private.spar where user_id = p_user;
  delete from public.playthrough where user_id = p_user;
  delete from public.profil where user_id = p_user;
end;
$$;

revoke all on function public.las_profil(uuid) from public, anon, authenticated;
revoke all on function public.spara_profil(uuid, jsonb) from public, anon, authenticated;
revoke all on function public.spara_spar(uuid, text, jsonb) from public, anon, authenticated;
revoke all on function public.is_admin(uuid) from public, anon, authenticated;
revoke all on function public.admin_export(uuid, timestamptz) from public, anon, authenticated;
revoke all on function public.admin_person(uuid, uuid) from public, anon, authenticated;
revoke all on function public.admin_skapa_grupp(uuid, text) from public, anon, authenticated;
revoke all on function public.admin_notera(uuid, text, text, text) from public, anon, authenticated;
revoke all on function public.delete_player_data(uuid) from public, anon, authenticated;
grant execute on function public.las_profil(uuid) to service_role;
grant execute on function public.spara_profil(uuid, jsonb) to service_role;
grant execute on function public.spara_spar(uuid, text, jsonb) to service_role;
grant execute on function public.is_admin(uuid) to service_role;
grant execute on function public.admin_export(uuid, timestamptz) to service_role;
grant execute on function public.admin_person(uuid, uuid) to service_role;
grant execute on function public.admin_skapa_grupp(uuid, text) to service_role;
grant execute on function public.admin_notera(uuid, text, text, text) to service_role;
grant execute on function public.delete_player_data(uuid) to service_role;
