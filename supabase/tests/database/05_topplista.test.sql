-- Poäng och topplistan: bara frivilliga syns, bara med alias, och bara spelservern når läsvägen.
begin;
select plan(20);

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000a1', 'a@exempel.se'),
  ('00000000-0000-0000-0000-0000000000b1', 'b@exempel.se'),
  ('00000000-0000-0000-0000-0000000000e1', 'e@exempel.se');

-- ——— Alias och val att synas

select throws_ok(
  $$ select public.spara_profil('00000000-0000-0000-0000-0000000000a1', '{"topplista":true}') $$,
  'P0001', 'ALIAS_REQUIRED', 'den som vill synas behöver ett alias'
);
select throws_ok(
  $$ select public.spara_profil('00000000-0000-0000-0000-0000000000a1', '{"alias":"<script>"}') $$,
  'P0001', 'INVALID', 'aliaset får bara innehålla bokstäver, siffror, mellanslag och bindestreck'
);
select is(
  public.spara_profil('00000000-0000-0000-0000-0000000000a1', '{"alias":" Älgen ","topplista":true}') ->> 'alias',
  'Älgen',
  'aliaset trimmas och sparas'
);
select throws_ok(
  $$ select public.spara_profil('00000000-0000-0000-0000-0000000000b1', '{"alias":"älgen"}') $$,
  'P0001', 'ALIAS_TAKEN', 'två spelare kan inte ha samma alias, oavsett skiftläge'
);
do $$ begin
  perform public.spara_profil('00000000-0000-0000-0000-0000000000b1', '{"alias":"Räven"}');
  perform public.spara_profil('00000000-0000-0000-0000-0000000000e1', '{"alias":"Uttern","topplista":true}');
end $$;

-- ——— Poängen

select throws_ok(
  $$ select public.spara_poang('00000000-0000-0000-0000-0000000000a1', '{"total":"mycket"}') $$,
  'P0001', 'INVALID', 'poängen måste ha rätt form'
);
do $$ begin
  perform public.spara_poang('00000000-0000-0000-0000-0000000000a1',
    '{"val":20,"engagemang":5,"total":25,"utveckling":0.8,"fall":5,"kurva":[1,2,3]}');
  perform public.spara_poang('00000000-0000-0000-0000-0000000000b1',
    '{"val":40,"engagemang":9,"total":49,"utveckling":1.5,"fall":7}');
  perform public.spara_poang('00000000-0000-0000-0000-0000000000e1',
    '{"val":60,"engagemang":2,"total":62,"utveckling":null,"fall":2}');
end $$;
select is(
  (select poang ? 'kurva' from public.profil where user_id = '00000000-0000-0000-0000-0000000000a1'),
  false,
  'bara de kända fälten sparas'
);

-- ——— Topplistan

select is(
  jsonb_array_length(public.las_topplista('00000000-0000-0000-0000-0000000000a1') -> 'rader'),
  2,
  'den som inte valt att synas finns inte med, fast hon har alias och poäng'
);
select is(
  public.las_topplista('00000000-0000-0000-0000-0000000000a1') #>> '{rader,0,alias}',
  'Älgen',
  'utvecklingen rangordnar: den med för få fall står sist, fast totalen är högst'
);
select is(
  public.las_topplista('00000000-0000-0000-0000-0000000000a1') #>> '{rader,0,du}',
  'true',
  'spelaren ser vilken rad som är hennes'
);
select is(
  (select array_agg(k order by k) from jsonb_object_keys(public.las_topplista('00000000-0000-0000-0000-0000000000a1') #> '{rader,0}') k),
  array['alias', 'du', 'fall', 'plats', 'total', 'utveckling'],
  'en rad innehåller inget id, ingen e-post och ingen grupp'
);
select is(
  (public.las_topplista('00000000-0000-0000-0000-0000000000b1') ->> 'din_plats'),
  null,
  'den som inte syns har ingen plats'
);
do $$ begin
  perform public.spara_profil('00000000-0000-0000-0000-0000000000a1', '{"alias":""}');
end $$;
select is(
  (select topplista from public.profil where user_id = '00000000-0000-0000-0000-0000000000a1'),
  false,
  'utan alias försvinner spelaren från topplistan'
);

-- ——— Per grupp

insert into public.grupp (namn, kod) values ('Pilot höst', 'HOST1'), ('Pilot vinter', 'VINTER1');
do $$ begin
  perform public.spara_profil('00000000-0000-0000-0000-0000000000b1', '{"gruppkod":"HOST1","topplista":true}');
  perform public.spara_profil('00000000-0000-0000-0000-0000000000e1', '{"gruppkod":"VINTER1"}');
end $$;
select is(
  jsonb_array_length(public.las_topplista('00000000-0000-0000-0000-0000000000b1', true) -> 'rader'),
  1,
  'grupplistan visar bara spelare i den egna gruppen'
);
select is(
  public.las_topplista('00000000-0000-0000-0000-0000000000b1', true) ->> 'grupp',
  'Pilot höst',
  'grupplistan säger vilken grupp den gäller'
);
select is(
  jsonb_array_length(public.las_topplista('00000000-0000-0000-0000-0000000000b1') -> 'rader'),
  2,
  'den gemensamma listan visar alla som valt att synas'
);
select is(
  jsonb_array_length(public.las_topplista('00000000-0000-0000-0000-0000000000a1', true) -> 'rader'),
  0,
  'den som inte är med i en grupp får en tom grupplista'
);
select is(
  (select array_agg(k order by k) from jsonb_object_keys(public.las_topplista('00000000-0000-0000-0000-0000000000b1', true) #> '{rader,0}') k),
  array['alias', 'du', 'fall', 'plats', 'total', 'utveckling'],
  'grupplistans rader innehåller inte heller id, e-post eller grupp'
);

-- ——— Behörighet

set local role authenticated;
select throws_ok(
  $$ select public.las_topplista('00000000-0000-0000-0000-0000000000a1') $$,
  '42501', null, 'en inloggad spelare kan inte läsa topplistan direkt, bara via spelservern'
);
select throws_ok(
  $$ select public.spara_poang('00000000-0000-0000-0000-0000000000a1', '{"total":9999,"fall":1,"utveckling":3}') $$,
  '42501', null, 'en spelare kan inte skriva sina egna poäng'
);
reset role;
set local role anon;
select throws_ok(
  $$ select public.las_topplista('00000000-0000-0000-0000-0000000000a1') $$,
  '42501', null, 'en anonym besökare kan inte läsa topplistan'
);
reset role;

select * from finish();
rollback;
