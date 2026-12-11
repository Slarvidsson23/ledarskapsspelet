# Skrivformatet för fall

Här skriver du ett fall som vanlig text. Ingen programmering behövs. Varje fil `namn.fall.md` blir ett fall i
spelet efter att någon kört `pnpm fall`, som skriver om filen till kod i `src/gen`. Ändra aldrig filerna i
`src/gen` för hand. `pnpm check` stoppar om de inte stämmer med texten här.

Titta på `samira-tyst.fall.md` (ett reparationsuppdrag med bedömning) och `erik-kaffe.fall.md` (ett
förebyggande uppdrag utan bedömning) som exempel.

## Filens delar

```
---
fall: SQ1                       fallets id: versaler och siffror
titel: Samira har blivit tyst
arena: naringsliv               naringsliv, offentlig, forening, idrott, familj, relationer, sjalv
ansvar: samordnare              spelarens roll i fallet (valfritt)
typ: delat problem              ett problem som ingen äger ensam (valfritt)
---

## fakta
id_for_fakta: Det spelaren eller en person kan få veta. Visas i ”Det här vet du”.

## person ella
namn: Ella Strand
roll: tränare för P12
mandat: Vad personen kan och inte kan göra.

## SQ1.start: Scenens titel
(uppgifter om scenen, en per rad)

(text, repliker och tankar, med en tom rad mellan varje stycke)

### val prata: Det spelaren gör, som det står på knappen
(vad valet leder till, en per rad)
```

Rader som börjar med `//` är kommentarer och syns inte i spelet.

## Uppgifter om en scen

| Rad | Betyder |
| --- | --- |
| `läge: övning` eller `läge: prov` | Övning har ledtrådar och omval. Prov har inga. Sidouppdrag är alltid övning. |
| `klocka: måndag vecka 2 09.30` | Klockan när spelaren kommer in i scenen. ”vecka 1” kan utelämnas. |
| `nytt fall: ja` | Första scenen i ett fall i en annan vecka. Klockan får gå bakåt. |
| `avgör: …` | Det som avgör bedömningen i valpunkten, i en mening. Visas när samma val bedömts olika i ett annat fall. Skriv det i varianter som har nästan samma val. |
| `kort: kalla_trygghet, myt_7_38_55` | Fördjupningskort (se `src/kort.ts`) som visas i återblicken. |
| `ledtråd: …` | Ledtråden spelaren kan be om i övning. |
| `reflektion: …` | En fråga efter valet. Svaret sparas för bedömarna men poängsätts inte. |
| `slut: ja` | Scenen saknar val. |
| `perspektiv: jonna` | Scenen visas ur en annan persons ögon. Den får inte bedömas. |
| `format: bedöm varje` | Formatet Bedöm varje alternativ: spelaren sätter ett värde 1–5 på varje alternativ. Bedömningen gäller hur väl ordningen stämmer med bedömningen (visat före delvis före ej), och berättelsen går vidare med det högst värderade. Kräver minst tre val, alla bedömda på samma kriterier. Används i prov på steg C och D. |
| `underlag: dok_lista, dok_mejl` | Dokument spelaren har framför sig när scenen börjar (se nedan). |

## Underlag

Ett underlag är ett dokument spelaren kan läsa när hon ska agera: ett mejl, en lista, ett schema, ett protokoll.
Det skrivs som en fakta vars text börjar med `Underlag:`, sedan titeln, ett lodstreck och innehållet. `¶` ger ny
rad.

```
## fakta
dok_lista: Underlag: Listan för avvikelser | 3 okt: siffror dubbla i exporten (Samira) ¶ 17 okt: (tom)
```

Underlaget visas under ”Underlag” på högra sidan, och räknas som något spelaren vet när hon väljer. Det får
inte innehålla något som scenens bedömning förutsätter att spelaren tagit reda på själv.

## Text i en scen

- Vanligt stycke: berättartext.
- `samira: ”Repliken.”` är en replik. Använd citattecknen ” ” och personens id.
- `tanke: …` är spelarens egen iakttagelse. `notis: …` är ett meddelande eller en skärm.
- `efterord: …` står utanför berättelsen. Det visas efter det sista skönlitterära stycket, under en gemensam
  rubrik (Provet är slut, Kapitlet är slut, Perspektivet är slut). Skriv där det som sägs om övningen eller
  bedömningen, så att prosan får sluta i sin egen rytm. Skriv inte ”Provet är slut” i prosan.

Redaktionella riktlinjer (från förlagets manusgenomgång december 2026):

- Ge varje scen en vilja och en motvilja. Inför första valet ska läsaren kunna säga vad två personer vill.
- Skriv det observerbara först. Använd `tanke:` för spelarfigurens möjliga feltolkning, ett minne eller något
  läsaren inte kan se själv, inte för att återge vad en replik nyss betydde.
- Ge rösterna egna sätt att undvika det svåra, och låt var och en göra tvärtom en gång när det betyder något.
- Valen är handlingar: ett verb eller en replik, med jämförbar detaljnivå. En sidvändning heter Fortsätt.
- En gemensam scen minns vägen dit: den första repliken eller rörelsen vet hur personen hamnade i rummet.
- ”Som om” används när jämförelsen visar hur en person läser en annan, inte som dekor.
- Berättarrösten säger dator, inte laptop. Rollfigurerna får säga vad de vill.
- `[om villkor] …` gör att stycket bara syns när villkoret gäller.

## Vad ett val gör

| Rad | Betyder |
| --- | --- |
| `tid: 10` | Minuter valet tar. Visas för spelaren. |
| `detalj: …` | Text under knappen: vad valet ger och vad det kostar. Krävs för bedömda val. Se `docs/skrivguide.md`. |
| `om: villkor` | Valet finns bara när villkoret gäller. |
| `dölj: villkor` | Valet visas inte när villkoret gäller, men går att spela om. Använd det i stället för `om:` när ett val som redan funnits ersätts, så att pågående omgångar kan flyttas till den nya versionen. |
| `sätt: pratat` / `sätt: forslag = sjalv` | Sätter en flagga, med eller utan värde. |
| `förtroende: samira +1` | Ändrar förtroendet. Under noll räknas relationen som ansträngd. |
| `förtroende: samira +1 \| Skälet. \| 60, T27` | Samma sak, med skälet till reaktionen och posterna i forskningsregistret som stöder det. Visas i Utveckling. |
| `lär: du, samira: fakta_id` | De uppräknade får veta något. `du` är spelaren. |
| `öka: diagnos 1` | Räknar upp en räknare. |
| `följd: …` | En följd som visas i återblicken. |
| `bedöm: F2.R1 visat: Återkoppling.` | Bedömning: färdighet.kriterium, `visat`, `delvis` eller `ej`, och återkopplingen. |
| `logg: …` | Vad spelaren gjorde, med spelarens ord. Visas i återblicken. |
| `nästa: SQ1.samtal` | Scenen valet leder till. Krävs. Sidouppdrag slutar med `nästa: knut`. |

Återkopplingen i `bedöm:` ska peka på villkoren i just den här scenen: vad spelaren visste, vem som var där och
hur ont om tid det var. Bedömningen gäller valet, aldrig hur det gick sedan.

## Villkor

| Skriv | Betyder |
| --- | --- |
| `pratat` / `inte pratat` | Flaggan är satt / inte satt. |
| `forslag = sjalv` | Flaggan har värdet `sjalv`. |
| `antal >= 2` | En räknare jämförs med ett tal. |
| `förtroende samira < 0` | Förtroendet jämförs med ett tal. |
| `vet samira sq1_foljd` | Personen känner till en fakta. |
| `besökt SQ1.veckan` | Spelaren har varit i scenen. |
| `svårighet stöd` / `svårighet utmaning` | Fallets svårighet, som bestäms när fallet börjar utifrån det spelaren visat. Använd den för att göra signaler tydligare eller ge mindre tid, aldrig för att ändra bedömningen. |

Flera villkor binds ihop med `och`.

## Kapitel

Ett fall blir ett nytt kapitel som erbjuds vid knutpunkten (tills det spelats) när fallets uppgifter överst
har med:

```
erbjudande: kapitel
etikett: Nytt kapitel: Nivågrupperna
varför: Varför kapitlet erbjuds, som spelaren ser det.
```

## Spår

Ett spår är en serie fall på samma arbetsplats, med samma personer från steg A till D. Varje fall har med
`spår:` och, utom det första, `efter:`:

```
spår: norrsund                  spårets namn, små bokstäver a–z
efter: N3                       fallet öppnas när N3 spelats (gäller också övningar och prov i ett spår)
```

Nästa fall i ett påbörjat spår erbjuds vid knutpunkten oavsett bedömningen, också på steg C och D före
startkapitlet, eftersom det föregående fallet ger samma grund. Det första fallet erbjuds den som valt spårets
verksamhet. En person beskrivs bara i det första fallet där hen finns, med en roll och ett mandat som gäller
hela spåret. Följder mellan fallen skrivs med flaggor och räknare, till exempel `öka: saga_utrymme 1` och
`[om saga_utrymme >= 2]`. Spåret i Norrsund (`norrsund-*.fall.md`) är exemplet: där kan förtroende,
handlingsutrymme och beroende gå åt olika håll.

Alla fall, kapitel och sidouppdrag går att göra om vid knutpunkten. Vid ett omtag glöms allt fallet ändrat
(flaggor, fakta, löften, besökta scener), men förtroendet och det spelaren läst ligger kvar.

## Sidouppdrag

Ett fall blir ett sidouppdrag när fallets uppgifter överst har med:

```
sidouppdrag: reparera           reparera (relationen är ansträngd) eller buffra (bygga i förväg)
gäller: samira
etikett: Samira har blivit tyst
varför: Varför uppdraget erbjuds, som spelaren ser det.
villkor: förtroende samira < 0
slutscen: SQ1.slut              uppdraget räknas som genomfört när spelaren når den
```

Uppdraget erbjuds vid knutpunkten när villkoret gäller. Medaljen ges när spelaren når slutscenen, oavsett hur
det gick.

## Innan du är klar

Kör `pnpm fall` och sedan `pnpm check`. Testerna kontrollerar att varje scen nås, att inget val leder fram till
en återvändsgränd, att repliker har rätt citattecken och att kort och fakta finns. Höj `CONTENT_VERSION` i
`src/index.ts`.

## Variantbanken

En **kärna** (`namn.karna.md`) är ett fall med platshållare, till exempel `{{k_namn}}` eller `{{intro}}`. Den
innehåller allt som ska vara lika i varje variant: valen, villkoren och bedömningen. En **variant**
(`namn.variant.md`) fyller i platshållarna med en egen miljö, egna personer och egna detaljer:

```
---
kärna: skyddad-kalla
fall: V1
titel: Läkemedelslistan
arena: offentlig
etikett: Nytt prov: Läkemedelslistan
---

## värden
id: V1
k_namn: Sara Holm
intro: Du är sjuksköterska på en medicinavdelning. …
```

Ett värde som saknas, eller som inte används i kärnan, stoppar `pnpm fall` med ett felmeddelande. Testerna
kontrollerar att alla varianter av en kärna ger samma bedömning för samma val. När spelaren gör om ett fall
som hör till en kärna erbjuds en ospelad variant i stället för samma fall igen.

## Startprov

Ett fall med `start: ja` överst kan väljas som start i stället för kapitlet. Startprovet räknar rimliga val med
`öka: diagnos 1` och ger inget bedömningsunderlag.
