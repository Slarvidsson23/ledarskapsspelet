-- Gruppläget: tyst röst, samtal, tyst röst igen. Skäl till att byta visas utan alias och bara från tre röster,
-- ett litet lag röjer inte en enskild röst, och sammanfattningen visar fördelningen per valpunkt.
begin;
select plan(10);

insert into auth.users (id) values
  ('00000000-0000-0000-0000-0000000004b0'),
  ('00000000-0000-0000-0000-0000000004b1'),
  ('00000000-0000-0000-0000-0000000004b2'),
  ('00000000-0000-0000-0000-0000000004b3'),
  ('00000000-0000-0000-0000-0000000004b4');

select ok(
  not has_function_privilege('authenticated', 'public.rosta_klassrum(uuid, text, integer, text, integer, integer, text)', 'execute'),
  'inloggade röstar inte direkt'
);
select ok(
  not has_function_privilege('anon', 'public.skapa_klassrum(uuid, text, integer, boolean)', 'execute'),
  'anonyma skapar inte pass direkt'
);

create temp table t_kod as
  select public.skapa_klassrum('00000000-0000-0000-0000-0000000004b0', 'C1', 2, true) as kod;

select is(
  (public.las_klassrum('00000000-0000-0000-0000-0000000004b0', (select kod from t_kod)) ->> 'analys_efter')::boolean,
  true,
  'ledaren kan vänta med bedömningen till efter andra röstningen'
);

do $$
declare k text := (select kod from t_kod);
begin
  perform public.ga_med_klassrum('00000000-0000-0000-0000-0000000004b1', k, 'Ugglan', false);
  perform public.ga_med_klassrum('00000000-0000-0000-0000-0000000004b2', k, 'Räven', false);
  perform public.ga_med_klassrum('00000000-0000-0000-0000-0000000004b3', k, 'Haren', false);
  perform public.ga_med_klassrum('00000000-0000-0000-0000-0000000004b4', k, 'Lon', false);
  perform public.styr_klassrum('00000000-0000-0000-0000-0000000004b0', k, 'rosta', 0);
  perform public.rosta_klassrum('00000000-0000-0000-0000-0000000004b1', k, 0, 'a', null, 3, 'skäl i första röstningen');
  perform public.rosta_klassrum('00000000-0000-0000-0000-0000000004b2', k, 0, 'b', null, 0);
  perform public.rosta_klassrum('00000000-0000-0000-0000-0000000004b3', k, 0, 'b', null, 0);
  perform public.rosta_klassrum('00000000-0000-0000-0000-0000000004b4', k, 0, 'a', null, 3);
end $$;

select is(
  (select count(*)::int from public.klassrum_svar where skal is not null),
  0,
  'ett skäl sparas bara vid ett byte i andra röstningen'
);

do $$
declare k text := (select kod from t_kod);
begin
  perform public.styr_klassrum('00000000-0000-0000-0000-0000000004b0', k, 'visa', 0);
end $$;
select is(
  (select jsonb_agg(x -> 'snitt') from jsonb_array_elements(
    public.las_klassrum('00000000-0000-0000-0000-0000000004b0', (select kod from t_kod)) -> 'lag') x),
  '[null, null]'::jsonb,
  'ett lag med färre än tre röster visar inget snitt'
);
select is(
  (select jsonb_agg(x -> 'svar') from jsonb_array_elements(
    public.las_klassrum('00000000-0000-0000-0000-0000000004b0', (select kod from t_kod)) -> 'lag') x),
  '[2, 2]'::jsonb,
  'lagen visar hur många som svarat'
);

-- Andra röstningen: Räven och Haren byter och skriver varför, Ugglan står kvar.
do $$
declare k text := (select kod from t_kod);
begin
  perform public.styr_klassrum('00000000-0000-0000-0000-0000000004b0', k, 'rosta', 1);
  perform public.rosta_klassrum('00000000-0000-0000-0000-0000000004b1', k, 0, 'a', null, 3, 'står kvar');
  perform public.rosta_klassrum('00000000-0000-0000-0000-0000000004b2', k, 0, 'a', null, 3, '  Lin visste något ingen frågat om.  ');
end $$;
do $$ begin
  perform public.styr_klassrum('00000000-0000-0000-0000-0000000004b0', (select kod from t_kod), 'visa', 1);
end $$;
select is(
  public.las_klassrum('00000000-0000-0000-0000-0000000004b1', (select kod from t_kod)) -> 'skal',
  'null'::jsonb,
  'med två röster i rundan visas inga skäl'
);

do $$
declare k text := (select kod from t_kod);
begin
  perform public.styr_klassrum('00000000-0000-0000-0000-0000000004b0', k, 'rosta', 1);
  perform public.rosta_klassrum('00000000-0000-0000-0000-0000000004b3', k, 0, 'a', null, 3, 'Tiden räckte.');
  perform public.styr_klassrum('00000000-0000-0000-0000-0000000004b0', k, 'visa', 1);
end $$;
select is(
  (select jsonb_agg(x order by x) from jsonb_array_elements_text(
    public.las_klassrum('00000000-0000-0000-0000-0000000004b1', (select kod from t_kod)) -> 'skal') x),
  '["Lin visste något ingen frågat om.", "Tiden räckte."]'::jsonb,
  'från tre röster visas skälen till byten, utan alias och utan skäl från den som stod kvar'
);
select ok(
  (public.las_klassrum('00000000-0000-0000-0000-0000000004b1', (select kod from t_kod)) -> 'skal')::text not like '%Räven%',
  'skälen visar inte vem som skrev dem'
);

do $$ begin
  perform public.styr_klassrum('00000000-0000-0000-0000-0000000004b0', (select kod from t_kod), 'slut', 1);
end $$;
select is(
  public.las_klassrum('00000000-0000-0000-0000-0000000004b0', (select kod from t_kod)) -> 'historik',
  '[{"steg": 0, "runda": 0, "svar": 4, "fordelning": {"a": 2, "b": 2}}, {"steg": 0, "runda": 1, "svar": 3, "fordelning": {"a": 3}}]'::jsonb,
  'sammanfattningen visar fördelningen före och efter samtalet per valpunkt'
);

select * from finish();
rollback;
