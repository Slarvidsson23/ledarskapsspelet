-- Profil, testgrupper, användningsspåret och administratörens läsvägar.
begin;
select plan(26);

-- a, b: spelare. d: administratör. c: bedömare som också lagts in som administratör.
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', null),
  ('00000000-0000-0000-0000-00000000000b', 'b@exempel.se'),
  ('00000000-0000-0000-0000-0000000000c1', 'c@exempel.se'),
  ('00000000-0000-0000-0000-0000000000d1', 'd@exempel.se');
insert into public.rater (user_id) values ('00000000-0000-0000-0000-0000000000c1');
insert into public.admin_user (user_id) values
  ('00000000-0000-0000-0000-0000000000c1'),
  ('00000000-0000-0000-0000-0000000000d1');
insert into public.grupp (namn, kod) values ('Pilot vår', 'PILOT1');

-- ——— Profilen

select is(public.las_profil('00000000-0000-0000-0000-00000000000a') ->> 'samtycke', null, 'en ny spelare är inte tillfrågad');
select is(
  public.spara_profil('00000000-0000-0000-0000-00000000000a', '{"visningsnamn":" Alma ","gruppkod":"pilot1"}') #>> '{grupp,namn}',
  'Pilot vår',
  'gruppkoden gäller oavsett skiftläge'
);
select is((select visningsnamn from public.profil where user_id = '00000000-0000-0000-0000-00000000000a'), 'Alma', 'namnet trimmas');
select throws_ok(
  $$ select public.spara_profil('00000000-0000-0000-0000-00000000000a', '{"gruppkod":"FINNS"}') $$,
  'P0001', 'NOT_FOUND', 'en okänd gruppkod avvisas'
);
select throws_ok(
  $$ select public.spara_profil('00000000-0000-0000-0000-00000000000a', '{"samtycke":"ja"}') $$,
  'P0001', 'INVALID', 'samtycket måste vara ja eller nej'
);

-- ——— Spåret

select is(
  public.spara_spar('00000000-0000-0000-0000-00000000000a', 'besok-0001', '[{"kind":"vy","target":"hem"}]'),
  0,
  'utan samtycke sparas inget spår'
);
do $$ begin
  perform public.spara_profil('00000000-0000-0000-0000-00000000000a', '{"samtycke":true}');
end $$;
select is(
  public.spara_spar('00000000-0000-0000-0000-00000000000a', 'besok-0001',
    '[{"kind":"vy","target":"hem","at":"2000-01-01T00:00:00Z"},{"kind":"hack","target":"x"},{"kind":"scen","scene":"S1.start","ms":1200}]'),
  2,
  'med samtycke sparas giltiga rader, okända slag hoppas över'
);
select ok(
  (select min(at) from game_private.spar) > now() - interval '1 hour',
  'en orimlig klientklocka ersätts med serverns'
);
select throws_ok(
  $$ select public.spara_spar('00000000-0000-0000-0000-00000000000a', 'x', '[]') $$,
  'P0001', 'INVALID', 'besöks-id:t måste vara giltigt'
);
select throws_ok(
  $$ select public.spara_spar('00000000-0000-0000-0000-00000000000a', 'besok-0001',
       (select jsonb_agg('{"kind":"vy"}'::jsonb) from generate_series(1, 201))) $$,
  'P0001', 'INVALID', 'högst 200 rader per sats'
);

-- ——— Vad spelaren själv kan läsa och skriva

set local role authenticated;
set local request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
select is((select count(*)::int from public.profil), 1, 'A ser sin egen profil');
select throws_ok($$ select * from public.grupp $$, '42501', null, 'A kan inte lista grupperna och deras koder');
select throws_ok($$ select * from public.admin_user $$, '42501', null, 'A kan inte se vilka som är administratörer');
select throws_ok($$ select * from game_private.spar $$, '42501', null, 'A kan inte läsa spåret');
select throws_ok(
  $$ update public.profil set samtycke = false $$,
  '42501', null, 'A kan inte ändra profilen direkt'
);
select throws_ok(
  $$ select public.admin_export('00000000-0000-0000-0000-0000000000d1', now()) $$,
  '42501', null, 'A kan inte anropa administratörens funktioner'
);
reset role;

set local role authenticated;
set local request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000b';
select is((select count(*)::int from public.profil), 0, 'B ser inte A:s profil');
reset role;

-- ——— Administratören

select ok(public.is_admin('00000000-0000-0000-0000-0000000000d1'), 'D är administratör');
select ok(not public.is_admin('00000000-0000-0000-0000-0000000000c1'), 'en bedömare kan inte vara administratör');
select throws_ok(
  $$ select public.admin_export('00000000-0000-0000-0000-0000000000c1', now() - interval '1 day') $$,
  'P0001', 'NOT_ALLOWED', 'bedömaren får ingen export'
);
select throws_ok(
  $$ select public.admin_person('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-00000000000a') $$,
  'P0001', 'NOT_ALLOWED', 'en spelare får inte se andra spelare'
);

do $$ begin
  perform public.start_playthrough('00000000-0000-0000-0000-00000000000b', 'kurs', 'v1');
  perform public.spara_profil('00000000-0000-0000-0000-00000000000b', '{"samtycke":false}');
end $$;
select is(
  jsonb_array_length(public.admin_export('00000000-0000-0000-0000-0000000000d1', now() - interval '1 day') -> 'spar'),
  2,
  'exporten tar med spåret från den som samtyckt'
);
select is(
  jsonb_array_length(public.admin_export('00000000-0000-0000-0000-0000000000d1', now() - interval '1 day') -> 'omgangar'),
  1,
  'exporten tar med omgångarna'
);
select is(
  public.admin_skapa_grupp('00000000-0000-0000-0000-0000000000d1', 'Höst') ->> 'kod' ~ '^[A-Z2-9]{6}$',
  true,
  'en ny grupp får en kod utan förväxlingsbara tecken'
);

-- ——— Samtycke tillbaka och radering

do $$ begin
  perform public.spara_profil('00000000-0000-0000-0000-00000000000a', '{"samtycke":false}');
end $$;
select is((select count(*)::int from game_private.spar), 0, 'den som tar tillbaka samtycket får sitt spår raderat');

do $$ begin
  perform public.spara_profil('00000000-0000-0000-0000-00000000000a', '{"samtycke":true}');
  perform public.spara_spar('00000000-0000-0000-0000-00000000000a', 'besok-0002', '[{"kind":"vy","target":"hem"}]');
  perform public.delete_player_data('00000000-0000-0000-0000-00000000000a');
end $$;
select is(
  (select count(*)::int from game_private.spar) + (select count(*)::int from public.profil where user_id = '00000000-0000-0000-0000-00000000000a'),
  0,
  'att radera sina uppgifter tar bort profilen och spåret'
);

select * from finish();
rollback;
