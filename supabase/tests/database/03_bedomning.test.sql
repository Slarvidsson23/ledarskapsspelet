-- Blind bedömning med två bedömare, och radering av en spelares uppgifter.
begin;
select plan(14);

-- a: spelare. c1, c2, c3: bedömare.
insert into auth.users (id) values
  ('00000000-0000-0000-0000-00000000000a'),
  ('00000000-0000-0000-0000-0000000000c1'),
  ('00000000-0000-0000-0000-0000000000c2'),
  ('00000000-0000-0000-0000-0000000000c3');
insert into public.rater (user_id) values
  ('00000000-0000-0000-0000-0000000000c1'),
  ('00000000-0000-0000-0000-0000000000c2'),
  ('00000000-0000-0000-0000-0000000000c3');

create temp table t as
  select (public.start_playthrough('00000000-0000-0000-0000-00000000000a', 'kurs', 'v1')).id as id;
do $$ begin
  perform public.append_event(
    (select id from t), '00000000-0000-0000-0000-00000000000a', 0, '{"kind":"choose","seq":0,"choice":"x"}',
    'nyckel-0000', false, null,
    '{"scene_id":"S1.start","scene_title":"Rapporten","case_id":"S1","clock":"torsdag 14.35","knew":["Lin godkänner 15.00"],"action":"Skrev till Lin","reflection":"Jag ville vinna tid","criteria":[{"key":"F1.K1","label":"Mandat","lookFor":"x"},{"key":"F1.K3","label":"Exponering","lookFor":"y"}],"engine_levels":{"F1.K1":"visat","F1.K3":"delvis"}}'
  );
end $$;

-- Bedömaren som spelat själv får inte sina egna val.
insert into public.rater (user_id) values ('00000000-0000-0000-0000-00000000000a');
select is(
  public.rating_next('00000000-0000-0000-0000-00000000000a') -> 'item',
  'null'::jsonb,
  'en bedömare får aldrig sina egna val'
);

select isnt(public.rating_next('00000000-0000-0000-0000-0000000000c1') -> 'item', 'null'::jsonb, 'bedömaren får ett val');
select ok(
  not (public.rating_next('00000000-0000-0000-0000-0000000000c1') -> 'item') ?| array['engine_levels', 'playthrough_id', 'user_id'],
  'valet visas utan motorns bedömning och utan vem som spelade'
);
select is(
  public.rating_next('00000000-0000-0000-0000-0000000000c1') #>> '{item,reflection}',
  'Jag ville vinna tid',
  'motiveringen följer med'
);

select throws_ok(
  $$ select public.rating_submit('00000000-0000-0000-0000-0000000000c1',
       (select id from game_private.rating_item), '{"F1.K1":"visat"}', '') $$,
  'P0001', 'INVALID', 'alla kriterier i valet måste bedömas'
);
select throws_ok(
  $$ select public.rating_submit('00000000-0000-0000-0000-0000000000c1',
       (select id from game_private.rating_item), '{"F1.K1":"visat","F1.K3":"jättebra"}', '') $$,
  'P0001', 'INVALID', 'bara giltiga lägen godtas'
);
select throws_ok(
  $$ select public.rating_next('00000000-0000-0000-0000-00000000000b') $$,
  'P0001', 'NOT_ALLOWED', 'den som inte är bedömare får inget'
);

do $$ begin
  perform public.rating_submit('00000000-0000-0000-0000-0000000000c1',
    (select id from game_private.rating_item), '{"F1.K1":"visat","F1.K3":"ej"}', 'Namnet var tydligt');
end $$;
select is(public.rating_next('00000000-0000-0000-0000-0000000000c1') -> 'item', 'null'::jsonb,
  'ett bedömt val kommer inte tillbaka till samma bedömare');
select is((public.rating_agreement('00000000-0000-0000-0000-0000000000c1') ->> 'items')::int, 0,
  'överensstämmelsen visas först när två har bedömt');

do $$ begin
  perform public.rating_submit('00000000-0000-0000-0000-0000000000c2',
    (select id from game_private.rating_item), '{"F1.K1":"visat","F1.K3":"delvis"}', '');
end $$;
select is((public.rating_agreement('00000000-0000-0000-0000-0000000000c2') ->> 'items')::int, 1, 'ett val har två bedömningar');
select is((public.rating_agreement('00000000-0000-0000-0000-0000000000c2') ->> 'raters_exact')::numeric, 0.5,
  'bedömarna är överens om ett av två kriterier');
select is(jsonb_array_length(public.rating_agreement('00000000-0000-0000-0000-0000000000c2') -> 'disagreements'), 1,
  'oenigheten om exponering listas');

select throws_ok(
  $$ select public.rating_submit('00000000-0000-0000-0000-0000000000c3',
       (select id from game_private.rating_item), '{"F1.K1":"visat","F1.K3":"visat"}', '') $$,
  'P0001', 'CLOSED', 'en tredje bedömning tas inte emot'
);

do $$ begin
  perform public.delete_player_data('00000000-0000-0000-0000-00000000000a');
end $$;
select is(
  (select count(*)::int from game_private.rating_item) + (select count(*)::int from public.playthrough),
  0,
  'att radera en spelares uppgifter tar bort omgångar och bedömarunderlag om hennes val'
);

select * from finish();
rollback;
