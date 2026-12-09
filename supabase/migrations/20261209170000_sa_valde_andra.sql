-- Så valde andra: hur spelarna fördelade sina val i en scen, för återblicken.
--
-- Principer
-- * Bara första försöket i ett fall räknas, och bara spelarens första val i scenen. Omtag och utforskande omspel
--   räknas inte, så att ingen kan påverka fördelningen genom att spela samma scen om och om igen.
-- * Raderna ligger i game_private och lämnar databasen bara som antal per val, och bara när minst fem spelare har
--   valt i scenen. Inget id och ingen tid lämnar databasen.
-- * Spelservern skriver raden när den godtar valet. Klienten skriver inget.

create table game_private.valstatistik (
  scene text not null check (length(scene) between 1 and 120),
  choice text not null check (length(choice) between 1 and 120),
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (scene, user_id)
);
alter table game_private.valstatistik enable row level security;
revoke all on game_private.valstatistik from public, anon, authenticated;

comment on table game_private.valstatistik is
  'Spelarens första val per scen i första försöket. Läses bara som antal via las_valfordelning.';

create or replace function public.spara_val(p_user uuid, p_scene text, p_choice text)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into game_private.valstatistik (scene, choice, user_id)
  values (p_scene, p_choice, p_user)
  on conflict (scene, user_id) do nothing;
$$;

-- Fördelningen per scen, för de scener där minst fem spelare har valt. Högst 100 scener per anrop.
create or replace function public.las_valfordelning(p_scenes text[])
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if p_scenes is null or cardinality(p_scenes) > 100 then
    raise exception 'INVALID';
  end if;
  return coalesce((
    select jsonb_object_agg(scene, jsonb_build_object('n', n, 'val', val))
    from (
      select v.scene, sum(v.k)::int as n, jsonb_object_agg(v.choice, v.k) as val
      from (
        select scene, choice, count(*)::int as k
        from game_private.valstatistik
        where scene = any (p_scenes)
        group by scene, choice
      ) v
      group by v.scene
      having sum(v.k) >= 5
    ) s
  ), '{}'::jsonb);
end;
$$;

-- Radering omfattar nu också valstatistiken.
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
  delete from public.playthrough where user_id = p_user;
  delete from public.profil where user_id = p_user;
end;
$$;

revoke all on function public.spara_val(uuid, text, text) from public, anon, authenticated;
revoke all on function public.las_valfordelning(text[]) from public, anon, authenticated;
revoke all on function public.delete_player_data(uuid) from public, anon, authenticated;
grant execute on function public.spara_val(uuid, text, text) to service_role;
grant execute on function public.las_valfordelning(text[]) to service_role;
grant execute on function public.delete_player_data(uuid) to service_role;
