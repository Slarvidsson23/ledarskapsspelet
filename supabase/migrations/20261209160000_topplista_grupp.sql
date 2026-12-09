-- Topplistan per testgrupp. Samma regler som den gemensamma listan: frivillig, bara alias, rangordnar
-- utveckling. Med p_grupp visas bara de i spelarens egen grupp; den som inte är med i en grupp får en tom lista.

drop function if exists public.las_topplista(uuid);

create or replace function public.las_topplista(p_user uuid, p_grupp boolean default false)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with egen as (
    select grupp_id from public.profil where user_id = p_user
  ),
  lista as (
    select
      p.user_id,
      p.alias,
      (p.poang ->> 'utveckling')::numeric as utveckling,
      coalesce((p.poang ->> 'total')::integer, 0) as total,
      coalesce((p.poang ->> 'fall')::integer, 0) as fall
    from public.profil p
    where p.topplista and p.alias is not null and p.poang is not null
      and (not p_grupp or p.grupp_id = (select grupp_id from egen))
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
    'din_plats', (select plats from rangad where user_id = p_user),
    'grupp', case when p_grupp then (
      select g.namn from public.grupp g where g.id = (select grupp_id from egen)
    ) end
  );
$$;

revoke all on function public.las_topplista(uuid, boolean) from public, anon, authenticated;
grant execute on function public.las_topplista(uuid, boolean) to service_role;
