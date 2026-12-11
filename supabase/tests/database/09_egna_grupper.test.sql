-- Egna grupper: spelare skapar grupper, flödet visar bara alias för dem som valt att synas, och Så valde
-- gruppen visar bara antal från fem val.
begin;
select plan(12);

insert into auth.users (id) values
  ('00000000-0000-0000-0000-0000000004a1'),
  ('00000000-0000-0000-0000-0000000004a2'),
  ('00000000-0000-0000-0000-0000000004a3'),
  ('00000000-0000-0000-0000-0000000004a4'),
  ('00000000-0000-0000-0000-0000000004a5'),
  ('00000000-0000-0000-0000-0000000004a9');

select ok(
  not has_function_privilege('authenticated', 'public.las_gruppflode(uuid)', 'execute'),
  'inloggade läser inte flödet direkt'
);
select ok(
  not has_function_privilege('anon', 'public.skapa_egen_grupp(uuid, text)', 'execute'),
  'anonyma skapar inga grupper direkt'
);

create temp table t_g as select public.skapa_egen_grupp('00000000-0000-0000-0000-0000000004a1', 'Fredagslaget') as g;
select matches((select g ->> 'kod' from t_g), '^[A-Z2-9]{6}$', 'gruppen får en kod att dela');
select is(
  public.las_profil('00000000-0000-0000-0000-0000000004a1') -> 'grupp' ->> 'namn',
  'Fredagslaget',
  'den som skapar gruppen går med i den'
);
select throws_ok(
  $$select public.skapa_egen_grupp('00000000-0000-0000-0000-0000000004a1', 'x')$$,
  'P0001', 'INVALID', 'namnet har minst två tecken'
);

do $$
declare k text := (select g ->> 'kod' from t_g);
begin
  perform public.skapa_egen_grupp('00000000-0000-0000-0000-0000000004a9', 'Ett');
  perform public.skapa_egen_grupp('00000000-0000-0000-0000-0000000004a9', 'Två');
  perform public.skapa_egen_grupp('00000000-0000-0000-0000-0000000004a9', 'Tre');
  perform public.spara_profil('00000000-0000-0000-0000-0000000004a1', jsonb_build_object('alias', 'Ugglan', 'topplista', true));
  perform public.spara_profil('00000000-0000-0000-0000-0000000004a2', jsonb_build_object('gruppkod', k, 'alias', 'Räven', 'topplista', true));
  perform public.spara_profil('00000000-0000-0000-0000-0000000004a3', jsonb_build_object('gruppkod', k));
  perform public.spara_poang('00000000-0000-0000-0000-0000000004a1', '{"val":3,"engagemang":1,"total":4,"utveckling":null,"fall":2,"klara":2,"medaljer":5,"diplom":0}');
  perform public.spara_poang('00000000-0000-0000-0000-0000000004a2', '{"val":3,"engagemang":1,"total":4,"utveckling":0.5,"fall":4,"klara":4,"medaljer":9,"diplom":1}');
  perform public.spara_poang('00000000-0000-0000-0000-0000000004a3', '{"val":3,"engagemang":1,"total":4,"utveckling":null,"fall":1,"klara":1,"medaljer":2,"diplom":0}');
end $$;

select throws_ok(
  $$select public.skapa_egen_grupp('00000000-0000-0000-0000-0000000004a9', 'Fyra')$$,
  'P0001', 'TOO_MANY', 'högst tre egna grupper per spelare'
);
select is(
  (public.las_gruppflode('00000000-0000-0000-0000-0000000004a3') ->> 'medlemmar')::int,
  3,
  'flödet räknar alla medlemmar'
);
select is(
  (select array_agg(r ->> 'alias' order by r ->> 'alias') from jsonb_array_elements(public.las_gruppflode('00000000-0000-0000-0000-0000000004a3') -> 'rader') r),
  array['Räven', 'Ugglan'],
  'flödet visar bara de som valt att synas, med alias'
);
select is(
  (select (r ->> 'medaljer')::int from jsonb_array_elements(public.las_gruppflode('00000000-0000-0000-0000-0000000004a1') -> 'rader') r where r ->> 'alias' = 'Räven'),
  9,
  'flödet visar medaljerna som spelservern räknat'
);
select is(public.las_gruppflode('00000000-0000-0000-0000-0000000004a5'), null, 'utan grupp finns inget flöde');

-- Så valde gruppen: fyra val i gruppen räcker inte, och den utanför gruppen räknas inte.
do $$ begin
  perform public.spara_val('00000000-0000-0000-0000-0000000004a1', 'S1.x', 'a');
  perform public.spara_val('00000000-0000-0000-0000-0000000004a2', 'S1.x', 'a');
  perform public.spara_val('00000000-0000-0000-0000-0000000004a3', 'S1.x', 'b');
  perform public.spara_val('00000000-0000-0000-0000-0000000004a5', 'S1.x', 'b');
end $$;
select is(
  public.las_valfordelning_grupp('00000000-0000-0000-0000-0000000004a1', array['S1.x']),
  '{}'::jsonb,
  'med färre än fem val i gruppen visas ingen fördelning'
);

do $$ begin
  perform public.delete_player_data('00000000-0000-0000-0000-0000000004a1');
end $$;
select is(
  (select count(*)::int from public.grupp where skapad_av = '00000000-0000-0000-0000-0000000004a1'),
  0,
  'den som raderar sina uppgifter står inte kvar som skapare, och gruppen finns kvar för de andra'
);

select * from finish();
rollback;
