-- Synlighet och skrivskydd. Spelare ser bara sina egna omgångar och kan inte skriva något direkt.
begin;
select plan(17);

insert into auth.users (id) values
  ('00000000-0000-0000-0000-00000000000a'),
  ('00000000-0000-0000-0000-00000000000b');

do $$ begin
  perform public.start_playthrough('00000000-0000-0000-0000-00000000000a', 'kurs', 'v1');
end $$;
do $$ begin
  perform public.start_playthrough('00000000-0000-0000-0000-00000000000b', 'kurs', 'v1');
end $$;
do $$ begin
  perform public.append_event(
    (select id from public.playthrough where user_id = '00000000-0000-0000-0000-00000000000b'),
    '00000000-0000-0000-0000-00000000000b', 0, '{"kind":"hint","seq":0}', 'nyckel-b-0000'
  );
end $$;

-- Spelare A
set local role authenticated;
set local request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';

select is((select count(*)::int from public.playthrough), 1, 'A ser bara sin egen omgång');
select is(
  (select user_id from public.playthrough),
  '00000000-0000-0000-0000-00000000000a'::uuid,
  'omgången A ser är hennes egen'
);
select is((select count(*)::int from public.playthrough_event), 0, 'A ser inga av B:s händelser');

select throws_ok(
  $$ insert into public.playthrough_event (playthrough_id, seq, event, idempotency_key)
     select id, 0, '{}', 'fusk-0000000' from public.playthrough $$,
  '42501', null, 'A kan inte skriva händelser direkt'
);
select throws_ok(
  $$ update public.playthrough set seq = 99 $$,
  '42501', null, 'A kan inte ändra sin omgång direkt'
);
select throws_ok(
  $$ insert into public.playthrough (user_id, course_id, content_version)
     values ('00000000-0000-0000-0000-00000000000a', 'kurs', 'v2') $$,
  '42501', null, 'A kan inte skapa omgångar direkt'
);
select throws_ok(
  $$ select public.append_event(gen_random_uuid(), '00000000-0000-0000-0000-00000000000a', 0, '{}', 'x-0000000') $$,
  '42501', null, 'A kan inte anropa spelserverns funktion'
);
select throws_ok(
  $$ select public.rating_next('00000000-0000-0000-0000-00000000000a') $$,
  '42501', null, 'A kan inte läsa bedömarunderlaget via funktionen'
);
select throws_ok(
  $$ select * from game_private.rating_item $$,
  '42501', null, 'A kan inte läsa bedömarunderlaget direkt'
);
select throws_ok($$ select * from public.rater $$, '42501', null, 'A kan inte läsa listan över bedömare');
select throws_ok(
  $$ select public.delete_player_data('00000000-0000-0000-0000-00000000000b') $$,
  '42501', null, 'A kan inte radera någon annans uppgifter'
);

-- Spelare B ser sin händelse
set local request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000b';
select is((select count(*)::int from public.playthrough_event), 1, 'B ser sin egen händelse');

-- Utloggad
reset role;
set local role anon;
select throws_ok($$ select * from public.playthrough $$, '42501', null, 'utloggade kan inte läsa omgångar');
select throws_ok($$ select * from public.playthrough_event $$, '42501', null, 'utloggade kan inte läsa händelser');

reset role;
select ok(
  (select bool_and(relrowsecurity) from pg_class
   where oid in ('public.playthrough'::regclass, 'public.playthrough_event'::regclass, 'public.rater'::regclass)),
  'alla publika tabeller har RLS'
);
select is(
  (select count(*)::int from pg_policies where schemaname = 'public' and cmd <> 'SELECT'),
  0,
  'inga skrivpolicyer för spelare'
);
select ok(
  not has_schema_privilege('authenticated', 'game_private', 'USAGE'),
  'game_private är stängt för spelare'
);

select * from finish();
rollback;
