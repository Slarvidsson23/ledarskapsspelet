-- Gruppmål: testgruppen har ett gemensamt mål, ett antal fall att spela tillsammans. Mätaren visar bara
-- summan för gruppen, aldrig vem som spelat vad, och visas först när minst tre spelare är med i gruppen, så att
-- ingen kan räkna ut en enskild spelares antal.

alter table public.grupp add column mal integer not null default 100 check (mal between 1 and 100000);

comment on column public.grupp.mal is 'Gruppens gemensamma mål: antal klara fall tillsammans.';

-- Poängen sparar nu också antal klara fall, som gruppmålet summerar.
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
    or coalesce(jsonb_typeof(p_poang -> 'klara'), 'number') <> 'number' then
    raise exception 'INVALID';
  end if;
  insert into public.profil (user_id) values (p_user) on conflict (user_id) do nothing;
  update public.profil
  set poang = jsonb_build_object(
      'val', p_poang -> 'val', 'engagemang', p_poang -> 'engagemang', 'total', p_poang -> 'total',
      'utveckling', p_poang -> 'utveckling', 'fall', p_poang -> 'fall',
      'klara', coalesce(p_poang -> 'klara', '0'::jsonb)
    ),
    poang_at = now()
  where user_id = p_user;
end;
$$;

create or replace function public.las_gruppmal(p_user uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with egen as (
    select g.id, g.namn, g.mal
    from public.profil p join public.grupp g on g.id = p.grupp_id
    where p.user_id = p_user
  ),
  medlemmar as (
    select coalesce((p.poang ->> 'klara')::integer, 0) as klara
    from public.profil p
    where p.grupp_id = (select id from egen)
  )
  select case
    when not exists (select 1 from egen) then null
    else jsonb_build_object(
      'grupp', (select namn from egen),
      'mal', (select mal from egen),
      'spelare', (select count(*) from medlemmar),
      'klara', case when (select count(*) from medlemmar) >= 3
        then (select coalesce(sum(klara), 0) from medlemmar) end
    )
  end;
$$;

-- Administratören sätter gruppens mål.
create or replace function public.admin_satt_gruppmal(p_admin uuid, p_kod text, p_mal integer)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin(p_admin) then
    raise exception 'FORBIDDEN';
  end if;
  update public.grupp set mal = p_mal where kod = upper(btrim(p_kod));
  if not found then
    raise exception 'NOT_FOUND';
  end if;
end;
$$;

revoke all on function public.spara_poang(uuid, jsonb) from public, anon, authenticated;
revoke all on function public.las_gruppmal(uuid) from public, anon, authenticated;
revoke all on function public.admin_satt_gruppmal(uuid, text, integer) from public, anon, authenticated;
grant execute on function public.spara_poang(uuid, jsonb) to service_role;
grant execute on function public.las_gruppmal(uuid) to service_role;
grant execute on function public.admin_satt_gruppmal(uuid, text, integer) to service_role;
