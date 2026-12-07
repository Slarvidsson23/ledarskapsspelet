-- Händelseloggen: i ordning, en gång per nyckel, en aktiv omgång per kurs och version.
begin;
select plan(12);

insert into auth.users (id) values
  ('00000000-0000-0000-0000-00000000000a'),
  ('00000000-0000-0000-0000-00000000000b');

create temp table t as
  select (public.start_playthrough('00000000-0000-0000-0000-00000000000a', 'kurs', 'v1')).id as id;

select is(
  (public.start_playthrough('00000000-0000-0000-0000-00000000000a', 'kurs', 'v1')).id,
  (select id from t),
  'att starta igen med samma version ger samma omgång'
);

select is(
  public.append_event((select id from t), '00000000-0000-0000-0000-00000000000a', 0, '{"kind":"hint","seq":0}', 'nyckel-0000'),
  'ok', 'första händelsen sparas'
);
select is(
  public.append_event((select id from t), '00000000-0000-0000-0000-00000000000a', 0, '{"kind":"hint","seq":0}', 'nyckel-0000'),
  'duplicate', 'samma nyckel en gång till sparas inte igen'
);
select is((select count(*)::int from public.playthrough_event where playthrough_id = (select id from t)), 1,
  'en omladdning ger fortfarande bara en händelse');
select throws_ok(
  $$ select public.append_event((select id from t), '00000000-0000-0000-0000-00000000000a', 0, '{}', 'nyckel-1111') $$,
  'P0001', 'STALE', 'en händelse med gammalt nummer avvisas'
);
select throws_ok(
  $$ select public.append_event((select id from t), '00000000-0000-0000-0000-00000000000b', 1, '{}', 'nyckel-2222') $$,
  'P0001', 'NOT_FOUND', 'någon annans omgång finns inte'
);
select is((select seq from public.playthrough where id = (select id from t)), 1, 'numret har räknats upp');

do $$ begin
  perform public.append_event(
    (select id from t), '00000000-0000-0000-0000-00000000000a', 1, '{"kind":"choose","seq":1,"choice":"x"}',
    'nyckel-3333', true, '{"F1":"pagar"}',
    '{"scene_id":"S1.start","scene_title":"Rapporten","case_id":"S1","clock":"torsdag 14.35","knew":["a"],"action":"gjorde","reflection":"","criteria":[{"key":"F1.K1","label":"Mandat","lookFor":"x"}],"engine_levels":{"F1.K1":"visat"}}'
  );
end $$;
select is((select status from public.playthrough where id = (select id from t)), 'finished', 'sista händelsen avslutar omgången');
select is((select summary ->> 'F1' from public.playthrough where id = (select id from t)), 'pagar', 'profilen sparas');
select is((select count(*)::int from game_private.rating_item), 1, 'ett bedömarunderlag skapas');
select throws_ok(
  $$ select public.append_event((select id from t), '00000000-0000-0000-0000-00000000000a', 2, '{}', 'nyckel-4444') $$,
  'P0001', 'CLOSED', 'en avslutad omgång tar inte emot fler händelser'
);

select isnt(
  (public.start_playthrough('00000000-0000-0000-0000-00000000000a', 'kurs', 'v2')).id,
  (select id from t),
  'en ny innehållsversion ger en ny omgång'
);

select * from finish();
rollback;
