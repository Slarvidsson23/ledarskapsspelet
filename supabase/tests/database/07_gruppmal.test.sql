-- Gruppmålet: bara gruppens summa, bara från tre spelare, och bara via spelservern.
begin;
select plan(9);

insert into auth.users (id) values
  ('00000000-0000-0000-0000-0000000002a1'),
  ('00000000-0000-0000-0000-0000000002a2'),
  ('00000000-0000-0000-0000-0000000002a3'),
  ('00000000-0000-0000-0000-0000000002a4'),
  ('00000000-0000-0000-0000-0000000002d1');
insert into public.admin_user (user_id) values ('00000000-0000-0000-0000-0000000002d1');
insert into public.grupp (namn, kod) values ('Pilot mål', 'MAL1');

select is(public.las_gruppmal('00000000-0000-0000-0000-0000000002a1'), null, 'utan grupp finns inget gruppmål');

do $$ begin
  perform public.spara_profil('00000000-0000-0000-0000-0000000002a1', '{"gruppkod":"MAL1"}');
  perform public.spara_profil('00000000-0000-0000-0000-0000000002a2', '{"gruppkod":"MAL1"}');
  perform public.spara_poang('00000000-0000-0000-0000-0000000002a1', '{"val":1,"engagemang":0,"total":1,"utveckling":null,"fall":2,"klara":4}');
  perform public.spara_poang('00000000-0000-0000-0000-0000000002a2', '{"val":1,"engagemang":0,"total":1,"utveckling":null,"fall":2,"klara":6}');
end $$;

select is(
  public.las_gruppmal('00000000-0000-0000-0000-0000000002a1') ->> 'klara',
  null,
  'med två spelare visas ingen summa, så att ingen kan räkna ut den andras antal'
);
select is((public.las_gruppmal('00000000-0000-0000-0000-0000000002a1') ->> 'spelare')::int, 2, 'antalet spelare visas');

do $$ begin
  perform public.spara_profil('00000000-0000-0000-0000-0000000002a3', '{"gruppkod":"MAL1"}');
  perform public.spara_poang('00000000-0000-0000-0000-0000000002a3', '{"val":1,"engagemang":0,"total":1,"utveckling":null,"fall":1,"klara":1}');
  perform public.spara_poang('00000000-0000-0000-0000-0000000002a4', '{"val":1,"engagemang":0,"total":1,"utveckling":null,"fall":9,"klara":9}');
end $$;

select is(
  (public.las_gruppmal('00000000-0000-0000-0000-0000000002a1') ->> 'klara')::int,
  11,
  'från tre spelare visas summan av gruppens klara fall, utan den som inte är med i gruppen'
);
select is(
  (select array_agg(k order by k) from jsonb_object_keys(public.las_gruppmal('00000000-0000-0000-0000-0000000002a1')) k),
  array['grupp', 'klara', 'mal', 'spelare'],
  'svaret innehåller ingen enskild spelare'
);
do $$ begin
  perform public.admin_satt_gruppmal('00000000-0000-0000-0000-0000000002d1', 'mal1', 30);
end $$;
select is((public.las_gruppmal('00000000-0000-0000-0000-0000000002a1') ->> 'mal')::int, 30, 'administratören sätter målet');
select throws_ok(
  $$ select public.admin_satt_gruppmal('00000000-0000-0000-0000-0000000002a1', 'MAL1', 5) $$,
  'P0001', 'FORBIDDEN', 'en spelare kan inte ändra målet'
);

set local role authenticated;
select throws_ok(
  $$ select public.las_gruppmal('00000000-0000-0000-0000-0000000002a1') $$,
  '42501', null, 'en spelare kan bara läsa gruppmålet via spelservern'
);
select throws_ok(
  $$ select mal from public.grupp $$,
  '42501', null, 'en spelare kan inte läsa grupptabellen direkt'
);
reset role;

select * from finish();
rollback;
