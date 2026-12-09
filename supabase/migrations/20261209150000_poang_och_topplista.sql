-- Poäng och topplistan.
--
-- Principer
-- * Poängen räknas av spelservern ur spelarens egen händelselogg, med samma motor som i webbläsaren. Klienten
--   skickar aldrig in några poäng.
-- * Topplistan är frivillig. Den som vill synas väljer ett alias; inget annat om spelaren lämnar servern, varken
--   id, e-post, grupp eller visningsnamn.
-- * Listan rangordnar utveckling, inte nivå. Poängen påverkar inte intyg eller diplom.

alter table public.profil
  add column alias text check (alias is null or alias ~ '^[A-Za-z0-9ÅÄÖåäöÉéÜü _-]{2,24}$'),
  add column topplista boolean not null default false,
  add column poang jsonb,
  add column poang_at timestamptz;

create unique index profil_alias_unik on public.profil (lower(alias)) where alias is not null;

comment on column public.profil.poang is
  'Senaste poäng som spelservern räknat fram: val, engagemang, total, utveckling, fall. Skrivs bara av servern.';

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
    'grupp', case when g.id is null then null else jsonb_build_object('namn', g.namn, 'kod', g.kod) end,
    'alias', p.alias,
    'topplista', coalesce(p.topplista, false)
  )
  from (select p_user as id) u
  left join public.profil p on p.user_id = u.id
  left join public.grupp g on g.id = p.grupp_id;
$$;

-- Ändrar bara de fält som finns i p_andring. Tom gruppkod lämnar gruppen. Topplistan kräver ett alias.
create or replace function public.spara_profil(p_user uuid, p_andring jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  g uuid;
  namn text;
  al text;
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
    if not (p_andring ->> 'samtycke')::boolean then
      delete from game_private.spar where user_id = p_user;
    end if;
  end if;

  if p_andring ? 'alias' then
    al := nullif(btrim(coalesce(p_andring ->> 'alias', '')), '');
    if al is not null and al !~ '^[A-Za-z0-9ÅÄÖåäöÉéÜü _-]{2,24}$' then
      raise exception 'INVALID';
    end if;
    if al is not null and exists (
      select 1 from public.profil where lower(alias) = lower(al) and user_id <> p_user
    ) then
      raise exception 'ALIAS_TAKEN';
    end if;
    update public.profil set alias = al where user_id = p_user;
    if al is null then
      update public.profil set topplista = false where user_id = p_user;
    end if;
  end if;

  if p_andring ? 'topplista' then
    if jsonb_typeof(p_andring -> 'topplista') <> 'boolean' then
      raise exception 'INVALID';
    end if;
    if (p_andring ->> 'topplista')::boolean
      and (select alias from public.profil where user_id = p_user) is null then
      raise exception 'ALIAS_REQUIRED';
    end if;
    update public.profil set topplista = (p_andring ->> 'topplista')::boolean where user_id = p_user;
  end if;

  return public.las_profil(p_user);
end;
$$;

-- Spelservern sparar poängen den räknat fram ur spelarens logg.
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
    or jsonb_typeof(p_poang -> 'utveckling') not in ('number', 'null') then
    raise exception 'INVALID';
  end if;
  insert into public.profil (user_id) values (p_user) on conflict (user_id) do nothing;
  update public.profil
  set poang = jsonb_build_object(
      'val', p_poang -> 'val', 'engagemang', p_poang -> 'engagemang', 'total', p_poang -> 'total',
      'utveckling', p_poang -> 'utveckling', 'fall', p_poang -> 'fall'
    ),
    poang_at = now()
  where user_id = p_user;
end;
$$;

-- Topplistan: alias och poäng för dem som valt att synas, och spelarens egen plats. Rangordnas efter
-- utveckling; den som ännu har för få fall för att utvecklingen ska räknas står sist, efter total poäng.
create or replace function public.las_topplista(p_user uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with lista as (
    select
      p.user_id,
      p.alias,
      (p.poang ->> 'utveckling')::numeric as utveckling,
      coalesce((p.poang ->> 'total')::integer, 0) as total,
      coalesce((p.poang ->> 'fall')::integer, 0) as fall
    from public.profil p
    where p.topplista and p.alias is not null and p.poang is not null
  ),
  rangad as (
    select *, row_number() over (
      order by (utveckling is null), utveckling desc, total desc, lower(alias)
    ) as plats
    from lista
  )
  select jsonb_build_object(
    'rader', coalesce((
      select jsonb_agg(jsonb_build_object(
        'plats', plats, 'alias', alias, 'utveckling', utveckling, 'total', total, 'fall', fall,
        'du', user_id = p_user
      ) order by plats)
      from rangad where plats <= 50
    ), '[]'::jsonb),
    'antal', (select count(*) from rangad),
    'din_plats', (select plats from rangad where user_id = p_user)
  );
$$;

revoke all on function public.las_profil(uuid) from public, anon, authenticated;
revoke all on function public.spara_profil(uuid, jsonb) from public, anon, authenticated;
revoke all on function public.spara_poang(uuid, jsonb) from public, anon, authenticated;
revoke all on function public.las_topplista(uuid) from public, anon, authenticated;
grant execute on function public.las_profil(uuid) to service_role;
grant execute on function public.spara_profil(uuid, jsonb) to service_role;
grant execute on function public.spara_poang(uuid, jsonb) to service_role;
grant execute on function public.las_topplista(uuid) to service_role;
