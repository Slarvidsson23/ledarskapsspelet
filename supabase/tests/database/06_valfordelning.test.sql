-- Så valde andra: bara antal lämnar databasen, bara från fem spelare, och bara spelservern når läsvägen.
begin;
select plan(9);

insert into auth.users (id)
select ('00000000-0000-0000-0000-0000000001' || lpad(i::text, 2, '0'))::uuid from generate_series(1, 7) i;

do $$ begin
  -- Fem spelare i S1.start, två i S1.mote.
  perform public.spara_val('00000000-0000-0000-0000-000000000101', 'S1.start', 'fraga');
  perform public.spara_val('00000000-0000-0000-0000-000000000102', 'S1.start', 'fraga');
  perform public.spara_val('00000000-0000-0000-0000-000000000103', 'S1.start', 'fraga');
  perform public.spara_val('00000000-0000-0000-0000-000000000104', 'S1.start', 'vanta');
  perform public.spara_val('00000000-0000-0000-0000-000000000105', 'S1.start', 'skicka');
  perform public.spara_val('00000000-0000-0000-0000-000000000106', 'S1.mote', 'prata');
  perform public.spara_val('00000000-0000-0000-0000-000000000107', 'S1.mote', 'prata');
  -- Samma spelare igen i samma scen: det första valet gäller.
  perform public.spara_val('00000000-0000-0000-0000-000000000101', 'S1.start', 'skicka');
end $$;

select is(
  (public.las_valfordelning(array['S1.start', 'S1.mote']) #>> '{S1.start,n}')::int,
  5,
  'varje spelare räknas en gång per scen'
);
select is(
  (public.las_valfordelning(array['S1.start']) #>> '{S1.start,val,fraga}')::int,
  3,
  'det första valet gäller, ett senare val i samma scen räknas inte'
);
select is(
  public.las_valfordelning(array['S1.start', 'S1.mote']) ? 'S1.mote',
  false,
  'en scen där färre än fem valt visas inte'
);
select is(
  (select array_agg(k order by k) from jsonb_object_keys(public.las_valfordelning(array['S1.start']) -> 'S1.start') k),
  array['n', 'val'],
  'bara antal lämnar databasen, inga id och inga tider'
);
select throws_ok(
  $$ select public.las_valfordelning(array_fill('x'::text, array[101])) $$,
  'P0001', 'INVALID', 'högst hundra scener per anrop'
);

do $$ begin
  perform public.delete_player_data('00000000-0000-0000-0000-000000000105');
end $$;
select is(
  public.las_valfordelning(array['S1.start']) ? 'S1.start',
  false,
  'när en spelare raderar sina uppgifter försvinner också hennes val ur fördelningen'
);

set local role authenticated;
select throws_ok(
  $$ select * from game_private.valstatistik $$,
  '42501', null, 'en inloggad spelare kan inte läsa raderna'
);
select throws_ok(
  $$ select public.spara_val('00000000-0000-0000-0000-000000000101', 'S1.x', 'y') $$,
  '42501', null, 'en spelare kan inte skriva val direkt'
);
select throws_ok(
  $$ select public.las_valfordelning(array['S1.start']) $$,
  '42501', null, 'en spelare kan bara läsa fördelningen via spelservern'
);
reset role;

select * from finish();
rollback;
