-- Ledarskapsspelet: spelomgångar, händelselogg och blind bedömning med två bedömare.
--
-- Principer
-- * Spelaren läser sina egna omgångar och händelser direkt (RLS). Ingen tabell har skrivpolicyer för spelare:
--   all skrivning går via Edge Function play, som spelar om händelserna med samma motor som webbläsaren.
-- * Händelseloggen är källan. Tillståndet räknas fram ur den och den innehållsversion omgången startades med.
-- * Bedömarunderlaget ligger i game_private, som inte exponeras. Bedömare ser val och motivering, aldrig vem
--   som spelade, hur motorn bedömde eller vad den andra bedömaren tyckte.

create extension if not exists pgcrypto with schema extensions;

create schema if not exists game_private;
revoke all on schema game_private from public;
revoke all on schema game_private from anon, authenticated;
grant usage on schema game_private to service_role;

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- ———————————————————————————————————————————— Spelomgångar

create table public.playthrough (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_id text not null check (length(course_id) between 1 and 64),
  content_version text not null check (length(content_version) between 1 and 64),
  status text not null default 'active' check (status in ('active', 'finished', 'abandoned')),
  -- Antal godtagna händelser. Nästa händelse måste ha samma nummer.
  seq integer not null default 0 check (seq >= 0),
  -- Profilen när omgången avslutades: läge per kriterium. För utvärderingen av piloten.
  summary jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.playthrough is 'En spelomgång. Tillståndet räknas fram ur playthrough_event och content_version.';

create unique index playthrough_one_active on public.playthrough (user_id, course_id) where status = 'active';
create index playthrough_user on public.playthrough (user_id);

create trigger playthrough_touch before update on public.playthrough
  for each row execute function public.touch_updated_at();

create table public.playthrough_event (
  playthrough_id uuid not null references public.playthrough (id) on delete cascade,
  seq integer not null check (seq >= 0),
  event jsonb not null check (jsonb_typeof(event) = 'object'),
  idempotency_key text not null check (length(idempotency_key) between 8 and 80),
  created_at timestamptz not null default now(),
  primary key (playthrough_id, seq),
  unique (playthrough_id, idempotency_key)
);

comment on table public.playthrough_event is 'Händelseloggen. Skrivs bara av spelservern, i ordning och en gång per idempotensnyckel.';

alter table public.playthrough enable row level security;
alter table public.playthrough_event enable row level security;

revoke all on public.playthrough, public.playthrough_event from anon, authenticated;
grant select on public.playthrough, public.playthrough_event to authenticated;
grant all on public.playthrough, public.playthrough_event to service_role;

create policy playthrough_own on public.playthrough
  for select to authenticated
  using (user_id = (select auth.uid()));

create policy playthrough_event_own on public.playthrough_event
  for select to authenticated
  using (
    exists (
      select 1 from public.playthrough p
      where p.id = playthrough_event.playthrough_id and p.user_id = (select auth.uid())
    )
  );

-- ———————————————————————————————————————————— Bedömare och bedömningar

create table public.rater (
  user_id uuid primary key references auth.users (id) on delete cascade,
  note text check (note is null or length(note) <= 200),
  created_at timestamptz not null default now()
);

comment on table public.rater is
  'Bedömare i piloten. Läggs till för hand: insert into public.rater (user_id, note) values (''<id>'', ''namn'').';

alter table public.rater enable row level security;
revoke all on public.rater from anon, authenticated;
grant all on public.rater to service_role;

create table game_private.rating_item (
  id uuid primary key default gen_random_uuid(),
  playthrough_id uuid not null references public.playthrough (id) on delete cascade,
  seq integer not null,
  content_version text not null,
  scene_id text not null,
  scene_title text not null,
  case_id text not null,
  clock text not null,
  -- Vad spelaren visste när valet gjordes, i läsbar form.
  knew jsonb not null check (jsonb_typeof(knew) = 'array'),
  action text not null,
  reflection text check (reflection is null or length(reflection) <= 2000),
  -- [{ key: "F1.K1", label, lookFor }]
  criteria jsonb not null check (jsonb_typeof(criteria) = 'array'),
  -- { "F1.K1": "visat" }. Visas aldrig för bedömarna förrän två har bedömt.
  engine_levels jsonb not null check (jsonb_typeof(engine_levels) = 'object'),
  created_at timestamptz not null default now(),
  unique (playthrough_id, seq)
);

create table game_private.rating (
  item_id uuid not null references game_private.rating_item (id) on delete cascade,
  rater_id uuid not null references auth.users (id) on delete cascade,
  levels jsonb not null check (jsonb_typeof(levels) = 'object'),
  note text check (note is null or length(note) <= 1000),
  created_at timestamptz not null default now(),
  primary key (item_id, rater_id)
);

grant all on all tables in schema game_private to service_role;

-- ———————————————————————————————————————————— Spelserverns databasfunktioner
-- Bara servicerollen får köra dem. Spelservern kontrollerar inloggningen och skickar spelarens id.

create or replace function public.append_event(
  p_playthrough uuid,
  p_user uuid,
  p_seq integer,
  p_event jsonb,
  p_key text,
  p_finished boolean default false,
  p_summary jsonb default null,
  p_item jsonb default null
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  pt public.playthrough;
begin
  select * into pt from public.playthrough where id = p_playthrough for update;
  if not found or pt.user_id <> p_user then
    raise exception 'NOT_FOUND';
  end if;
  -- Samma nyckel en gång till: händelsen finns redan. Svara som om den nyss sparats.
  if exists (
    select 1 from public.playthrough_event where playthrough_id = p_playthrough and idempotency_key = p_key
  ) then
    return 'duplicate';
  end if;
  if pt.status <> 'active' then
    raise exception 'CLOSED';
  end if;
  if pt.seq <> p_seq then
    raise exception 'STALE';
  end if;

  insert into public.playthrough_event (playthrough_id, seq, event, idempotency_key)
  values (p_playthrough, p_seq, p_event, p_key);

  update public.playthrough
  set seq = p_seq + 1,
      status = case when p_finished then 'finished' else status end,
      summary = coalesce(p_summary, summary)
  where id = p_playthrough;

  if p_item is not null then
    insert into game_private.rating_item (
      playthrough_id, seq, content_version, scene_id, scene_title, case_id, clock, knew, action, reflection,
      criteria, engine_levels
    )
    values (
      p_playthrough, p_seq, pt.content_version, p_item ->> 'scene_id', p_item ->> 'scene_title',
      p_item ->> 'case_id', p_item ->> 'clock', p_item -> 'knew', p_item ->> 'action',
      nullif(p_item ->> 'reflection', ''), p_item -> 'criteria', p_item -> 'engine_levels'
    );
  end if;
  return 'ok';
end;
$$;

create or replace function public.start_playthrough(p_user uuid, p_course text, p_version text)
returns public.playthrough
language plpgsql
security definer
set search_path = ''
as $$
declare
  pt public.playthrough;
begin
  select * into pt from public.playthrough
  where user_id = p_user and course_id = p_course and status = 'active'
  for update;
  if found and pt.content_version = p_version then
    return pt;
  end if;
  if found then
    update public.playthrough set status = 'abandoned' where id = pt.id;
  end if;
  insert into public.playthrough (user_id, course_id, content_version)
  values (p_user, p_course, p_version)
  returning * into pt;
  return pt;
end;
$$;

create or replace function public.is_rater(p_user uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.rater where user_id = p_user);
$$;

-- Nästa val att bedöma: inte ens eget, inte redan bedömt av en själv, färre än två bedömningar, äldst först.
create or replace function public.rating_next(p_rater uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  it game_private.rating_item;
  pending integer;
begin
  if not public.is_rater(p_rater) then
    raise exception 'NOT_ALLOWED';
  end if;
  select count(*) into pending
  from game_private.rating_item i
  join public.playthrough p on p.id = i.playthrough_id
  where p.user_id <> p_rater
    and not exists (select 1 from game_private.rating r where r.item_id = i.id and r.rater_id = p_rater)
    and (select count(*) from game_private.rating r where r.item_id = i.id) < 2;

  select i.* into it
  from game_private.rating_item i
  join public.playthrough p on p.id = i.playthrough_id
  where p.user_id <> p_rater
    and not exists (select 1 from game_private.rating r where r.item_id = i.id and r.rater_id = p_rater)
    and (select count(*) from game_private.rating r where r.item_id = i.id) < 2
  order by i.created_at, i.id
  limit 1;

  if not found then
    return jsonb_build_object('item', null, 'pending', 0);
  end if;
  -- Varken spelarens id, omgångens id eller motorns bedömning följer med.
  return jsonb_build_object(
    'pending', pending,
    'item', jsonb_build_object(
      'id', it.id, 'scene_title', it.scene_title, 'case_id', it.case_id, 'clock', it.clock,
      'knew', it.knew, 'action', it.action, 'reflection', it.reflection, 'criteria', it.criteria
    )
  );
end;
$$;

create or replace function public.rating_submit(p_rater uuid, p_item uuid, p_levels jsonb, p_note text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  it game_private.rating_item;
  k text;
begin
  if not public.is_rater(p_rater) then
    raise exception 'NOT_ALLOWED';
  end if;
  select i.* into it from game_private.rating_item i
  join public.playthrough p on p.id = i.playthrough_id
  where i.id = p_item and p.user_id <> p_rater;
  if not found then
    raise exception 'NOT_FOUND';
  end if;
  if (select count(*) from game_private.rating r where r.item_id = p_item and r.rater_id <> p_rater) >= 2 then
    raise exception 'CLOSED';
  end if;
  -- Varje kriterium i valet måste ha ett giltigt läge, och inget annat får följa med.
  for k in select c ->> 'key' from jsonb_array_elements(it.criteria) c loop
    if coalesce(p_levels ->> k, '') not in ('visat', 'delvis', 'ej', 'otillrackligt') then
      raise exception 'INVALID';
    end if;
  end loop;
  if (select count(*) from jsonb_object_keys(p_levels)) <> jsonb_array_length(it.criteria) then
    raise exception 'INVALID';
  end if;
  insert into game_private.rating (item_id, rater_id, levels, note)
  values (p_item, p_rater, p_levels, nullif(left(p_note, 1000), ''))
  on conflict (item_id, rater_id) do update set levels = excluded.levels, note = excluded.note;
end;
$$;

-- Överensstämmelse för val med två bedömningar: bedömare mot bedömare, och motorn mot båda.
create or replace function public.rating_agreement(p_rater uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  res jsonb;
begin
  if not public.is_rater(p_rater) then
    raise exception 'NOT_ALLOWED';
  end if;
  with two as (
    select i.*,
      (array_agg(r.levels order by r.created_at, r.rater_id))[1] as a,
      (array_agg(r.levels order by r.created_at, r.rater_id))[2] as b
    from game_private.rating_item i
    join game_private.rating r on r.item_id = i.id
    group by i.id
    having count(*) >= 2
  ),
  rows as (
    select t.id, t.scene_title, t.action, c ->> 'key' as key, c ->> 'label' as label,
      t.engine_levels ->> (c ->> 'key') as engine, t.a ->> (c ->> 'key') as a, t.b ->> (c ->> 'key') as b
    from two t, jsonb_array_elements(t.criteria) c
  )
  select jsonb_build_object(
    'items', (select count(*) from two),
    'criteria', count(*),
    'raters_exact', coalesce(avg(case when a = b then 1.0 else 0.0 end), 0),
    'engine_exact', coalesce(avg(case when a = b and engine = a then 1.0 else 0.0 end), 0),
    'disagreements', coalesce(
      jsonb_agg(
        jsonb_build_object('scene_title', scene_title, 'label', label, 'engine', engine, 'a', a, 'b', b, 'action', action)
      ) filter (where not (a = b and engine = a)),
      '[]'::jsonb
    )
  ) into res
  from rows;
  return res;
end;
$$;

-- Radera allt om en spelare: omgångar, händelser, bedömarunderlag om hennes val och hennes egna bedömningar.
create or replace function public.delete_player_data(p_user uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from game_private.rating where rater_id = p_user;
  delete from public.playthrough where user_id = p_user;
end;
$$;

revoke all on function public.append_event(uuid, uuid, integer, jsonb, text, boolean, jsonb, jsonb) from public, anon, authenticated;
revoke all on function public.start_playthrough(uuid, text, text) from public, anon, authenticated;
revoke all on function public.is_rater(uuid) from public, anon, authenticated;
revoke all on function public.rating_next(uuid) from public, anon, authenticated;
revoke all on function public.rating_submit(uuid, uuid, jsonb, text) from public, anon, authenticated;
revoke all on function public.rating_agreement(uuid) from public, anon, authenticated;
revoke all on function public.delete_player_data(uuid) from public, anon, authenticated;
grant execute on function public.append_event(uuid, uuid, integer, jsonb, text, boolean, jsonb, jsonb) to service_role;
grant execute on function public.start_playthrough(uuid, text, text) to service_role;
grant execute on function public.is_rater(uuid) to service_role;
grant execute on function public.rating_next(uuid) to service_role;
grant execute on function public.rating_submit(uuid, uuid, jsonb, text) to service_role;
grant execute on function public.rating_agreement(uuid) to service_role;
grant execute on function public.delete_player_data(uuid) to service_role;
