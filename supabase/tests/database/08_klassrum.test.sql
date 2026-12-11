-- Gruppläget: bara via spelservern, ingen enskild röst syns för andra, fördelningen först från tre röster,
-- bara ledaren styr, och topplistan visar bara alias för dem som valt att synas.
begin;
select plan(20);

insert into auth.users (id) values
  ('00000000-0000-0000-0000-0000000003a0'),
  ('00000000-0000-0000-0000-0000000003a1'),
  ('00000000-0000-0000-0000-0000000003a2'),
  ('00000000-0000-0000-0000-0000000003a3'),
  ('00000000-0000-0000-0000-0000000003a9');

-- Klienten når varken tabellerna eller funktionerna.
select ok(not has_table_privilege('authenticated', 'public.klassrum', 'select'), 'inloggade läser inte passen');
select ok(not has_table_privilege('anon', 'public.klassrum_svar', 'select'), 'anonyma läser inte svaren');
select ok(not has_table_privilege('authenticated', 'public.klassrum_svar', 'insert'), 'inloggade skriver inte svar');
select ok(
  not has_function_privilege('authenticated', 'public.las_klassrum(uuid, text)', 'execute'),
  'inloggade anropar inte läsfunktionen direkt'
);
select ok(
  not has_function_privilege('anon', 'public.rosta_klassrum(uuid, text, integer, text, integer, integer, text)', 'execute'),
  'anonyma röstar inte direkt'
);

create temp table t_kod as
  select public.skapa_klassrum('00000000-0000-0000-0000-0000000003a0', 'C1', 2) as kod;
select matches((select kod from t_kod), '^[A-HJ-NP-Z2-9]{6}$', 'koden har sex tecken utan förväxlingsbara');

select throws_ok(
  format('select public.las_klassrum(%L, %L)', '00000000-0000-0000-0000-0000000003a1', (select kod from t_kod)),
  'P0001', 'NOT_MEMBER', 'den som inte gått med ser inte passet'
);

do $$
declare k text := (select kod from t_kod);
begin
  perform public.ga_med_klassrum('00000000-0000-0000-0000-0000000003a1', lower(k), 'Ugglan', true);
  perform public.ga_med_klassrum('00000000-0000-0000-0000-0000000003a2', k, 'Räven', true);
end $$;

select throws_ok(
  format('select public.ga_med_klassrum(%L, %L, %L, false)', '00000000-0000-0000-0000-0000000003a3', (select kod from t_kod), ' ugglan '),
  'P0001', 'ALIAS_TAKEN', 'två deltagare kan inte ha samma alias'
);
select throws_ok(
  format('select public.styr_klassrum(%L, %L, %L, 0)', '00000000-0000-0000-0000-0000000003a1', (select kod from t_kod), 'rosta'),
  'P0001', 'FORBIDDEN', 'bara ledaren styr passet'
);
select throws_ok(
  format('select public.rosta_klassrum(%L, %L, 0, %L, null, 3)', '00000000-0000-0000-0000-0000000003a1', (select kod from t_kod), 'a'),
  'P0001', 'CLOSED', 'det går inte att rösta innan röstningen öppnats'
);

do $$
declare k text := (select kod from t_kod);
begin
  perform public.ga_med_klassrum('00000000-0000-0000-0000-0000000003a3', k, 'Igelkotten', false);
  perform public.styr_klassrum('00000000-0000-0000-0000-0000000003a0', k, 'rosta', 0);
  perform public.rosta_klassrum('00000000-0000-0000-0000-0000000003a1', k, 0, 'a', 80, 3);
  perform public.rosta_klassrum('00000000-0000-0000-0000-0000000003a2', k, 0, 'b', 50, 0);
end $$;

select is(
  (select array_agg(distinct lag order by lag) from public.klassrum_deltagare),
  array[1, 2],
  'deltagarna fördelas på lagen av spelservern'
);
select is(
  public.las_klassrum('00000000-0000-0000-0000-0000000003a2', (select kod from t_kod)) -> 'jag' ->> 'rost',
  'b',
  'deltagaren ser sin egen röst'
);
select ok(
  public.las_klassrum('00000000-0000-0000-0000-0000000003a2', (select kod from t_kod))::text not like '%Ugglan%',
  'en deltagare ser inte andras alias medan röstningen pågår'
);

do $$ begin
  perform public.styr_klassrum('00000000-0000-0000-0000-0000000003a0', (select kod from t_kod), 'visa', 0);
end $$;
select is(
  public.las_klassrum('00000000-0000-0000-0000-0000000003a0', (select kod from t_kod)) -> 'fordelning',
  'null'::jsonb,
  'med två röster visas ingen fördelning'
);

do $$
declare k text := (select kod from t_kod);
begin
  perform public.styr_klassrum('00000000-0000-0000-0000-0000000003a0', k, 'rosta', 0);
  perform public.rosta_klassrum('00000000-0000-0000-0000-0000000003a3', k, 0, 'a', null, 3);
  perform public.styr_klassrum('00000000-0000-0000-0000-0000000003a0', k, 'visa', 0);
end $$;
select is(
  public.las_klassrum('00000000-0000-0000-0000-0000000003a1', (select kod from t_kod)) -> 'fordelning',
  '{"a": 2, "b": 1}'::jsonb,
  'från tre röster visas fördelningen, utan vem som röstat på vad'
);

-- Omröstning efter samtalet: Räven byter till det bättre alternativet.
do $$
declare k text := (select kod from t_kod);
begin
  perform public.styr_klassrum('00000000-0000-0000-0000-0000000003a0', k, 'rosta', 1);
  perform public.rosta_klassrum('00000000-0000-0000-0000-0000000003a1', k, 0, 'a', null, 3);
  perform public.rosta_klassrum('00000000-0000-0000-0000-0000000003a2', k, 0, 'a', null, 3);
  perform public.rosta_klassrum('00000000-0000-0000-0000-0000000003a3', k, 0, 'a', null, 3);
  perform public.styr_klassrum('00000000-0000-0000-0000-0000000003a0', k, 'visa', 1);
end $$;
select is(
  public.las_klassrum('00000000-0000-0000-0000-0000000003a0', (select kod from t_kod)) -> 'fordelning_forsta',
  '{"a": 2, "b": 1}'::jsonb,
  'efter omröstningen visas också den första fördelningen'
);
select is(
  (public.las_klassrum('00000000-0000-0000-0000-0000000003a2', (select kod from t_kod)) -> 'jag' ->> 'poang')::int,
  3,
  'poängen räknas på rösten efter samtalet när den finns'
);
select is(
  public.las_klassrum('00000000-0000-0000-0000-0000000003a0', (select kod from t_kod)) -> 'lyft',
  'null'::jsonb,
  'lyftet visas inte när färre än tre valt att synas'
);

do $$ begin
  perform public.ga_med_klassrum('00000000-0000-0000-0000-0000000003a3', (select kod from t_kod), 'Igelkotten', true);
end $$;
select is(
  public.las_klassrum('00000000-0000-0000-0000-0000000003a0', (select kod from t_kod)) -> 'lyft',
  '[{"alias": "Räven", "lyft": 3}]'::jsonb,
  'lyftet visar bara alias, bara den som höjt sig och bara den som valt att synas'
);

do $$ begin
  perform public.styr_klassrum('00000000-0000-0000-0000-0000000003a0', (select kod from t_kod), 'rosta', 0, '["a"]'::jsonb);
end $$;
select is(
  (public.las_klassrum('00000000-0000-0000-0000-0000000003a0', (select kod from t_kod)) ->> 'steg')::int,
  1,
  'när berättelsen går vidare börjar nästa valpunkt'
);

select * from finish();
rollback;
