# Ledarskapslyftet

Sajten heter Ledarskapslyftet. Repot heter fortfarande ledarskapsspelet, så adressen på GitHub Pages är oförändrad.

Ett adaptivt berättelsespel för utbildningsspåret **Vardagsledarskap: att leda utan att vara chef**. Första kapitlet,
*Leveransen på fredag*, är piloten som ska bevisa hela kedjan: berättelse med minne och fördröjda följder,
bedömning mot kriterier, anpassning till nästa steg och ett internt intyg.

Underlaget finns i projektets designdokument: Projektplan-ledarskapsspelet, Arbetsbok-ledarskapsspelet,
Berättelsemotor-vardagsledarskap, Forskningsregister-vardagsledarskap och Ledarskap i olika lägen. Där koden och
dokumenten skiljer sig är dokumenten källan, och skillnaden ska rapporteras.

## Vad piloten prövar

| Färdighet | Kriterier | Var |
| --- | --- | --- |
| F1 Föra en invändning vidare (nivå 3 och 8) | K1 Mandat · K2 Tid och osäkerhet · K3 Exponering | Torsdagen i kapitlet, P1 (prov), P2 (riktad övning) |
| F2 Följa upp och reparera förtroende (nivå 11) | R1 Ansvar · R2 Lyssna · R3 Hålla | Fredag och måndag i kapitlet, P3 (likvärdig uppgift och prov) |

- **Konstruerade svar.** Viktiga val är meddelanden som spelaren sätter ihop av delar: läge, källa, begäran och löfte.
  Kombinationen avgör följden och bedömningen. Alternativens ordning bestäms av en hash, inte av författaren, så att
  det bästa svaret inte avslöjar sig genom att stå först.
- **Bedömningen gäller valet, inte utfallet.** Varje observation sparar vad spelaren visste när valet gjordes. Samma
  handling kan bedömas olika: att nämna Samira är fel innan fyndet är kontrollerat och rätt efteråt.
- **Tre lägen per kriterium** (visat, delvis visat, ännu ej visat) och **otillräckligt underlag** när vägen inte gav
  tillfälle. Då erbjuds en likvärdig uppgift.
- **Pilotregel att kalibrera:** ett kriterium räknas som visat när det visats självständigt i två fall, varav ett prov.
  Inom ett fall räknas det svagaste valet.
- **Karaktärsminne och löften.** Vem som hört vad, löften med tidsgränser som förfaller av sig själva och en fördröjd
  följd: Samiras andra signal kommer tidigt eller sent beroende på hur den första hanterades.
- **Övning och prov.** I övningen finns ledtrådar och omval, och båda registreras som stöd. I proven ligger valen fast.
- **Två bedömare.** Varje bedömt val blir underlag för två mänskliga bedömare som inte ser vem som spelade, hur motorn
  bedömde eller vad den andra tyckte. Överensstämmelsen visas när båda har bedömt (`#bedom` i appen).

## Struktur

```
apps/web                 Webbklienten (React, Vite). Fungerar helt lokalt utan Supabase.
packages/engine          Spelmotorn: rena funktioner utan databas, nätverk eller klocka
packages/content         Kapitlet, provfallen, sidouppdragen, fördjupningskorten, medaljerna och diplomen
packages/content/fall    Fall i skrivformatet för författare (se fall/README.md). pnpm fall översätter dem.
packages/ramverk         Grundramverket: kompetensmodellen (16 nivåer), evidensgraderingen, berättelsebibeln,
                         arenor, kategorier och regler för diplom, medaljer och kunskapslagret
supabase/migrations      Databasschemat med RLS
supabase/functions       Spelservern (Edge Functions, Deno): play, rate, konto, admin, health
supabase/tests/database  pgTAP-tester för synlighet, händelseloggen och den blinda bedömningen
scripts/smoke            Röktest mot en riktig Supabase
scripts/db-local         Migrationer och pgTAP mot en vanlig Postgres utan Docker
```

### Tre axlar

Varje fall har en **förmåga** (färdighet och kriterier), en **arena** (näringsliv, offentlig sektor, förening,
idrott, familj, nära relationer, självledarskap) och en **mognad** (steg A–D: nyfiken, mogen,
förtroendeingivande, stringent). Färdigheter blir godkända som förut. Ett **diplom** gäller en kategori på ett
steg och kräver dessutom flera arenor med intyg. Familj, nära relationer och självledarskap är övningsarenor.
**Medaljer** belönar vad spelaren gjorde, aldrig utfallet, och räknas inte mot diplom. **Sidouppdrag** erbjuds
vid knutpunkten när en relation är ansträngd (reparera) eller stabil (buffra).

Alla fall går att **göra om** hur många gånger som helst (regler pilot-3). Det senaste försöket i ett fall
räknas, ett prov räknas som prov bara första gången (utom i ett nytt bedömningstillfälle när alla prov för en
färdighet är spelade, så att ett intyg alltid går att nå), och den som går bakåt fångas upp med en övning i ett nytt
sammanhang. Profilen visar en utvecklingsmatris per färdighet. Idéer och planerade faser finns i
`docs/utvecklingsplan.md`.

## Kom igång

Kräver Node 22 och pnpm 10.

```sh
pnpm install
pnpm dev            # http://localhost:5173, lokalt läge
```

Mot Supabase: `cp apps/web/.env.example apps/web/.env.local` och fyll i URL och den publika nyckeln. Med Supabase CLI
och Docker kan hela backenden köras lokalt:

```sh
supabase start
supabase test db
supabase functions serve
pnpm smoke          # med miljön från supabase status -o env
```

## Kontroller

```sh
pnpm check          # format, lint, typer, tester och bygge
```

Innehållstesterna går igenom **alla** vägar och alla meddelandekombinationer på torsdagen, fredag och måndag
strukturellt från varje typ av torsdag, och tusentals slumpade hela omgångar med fast frö. De kontrollerar att det
inte finns återvändsgränder, att varje scen nås, att F1 har underlag på varje väg, att F2 alltid har underlag eller en
likvärdig uppgift och att ingen blir godkänd av kapitlet ensamt. Provfallen från berättelsemotorns dokument finns som
tester.

Utan Docker: `PGHOST=… PGPORT=… PGUSER=postgres PGTAP_SQL=/väg/pgtap.sql scripts/db-local/test.sh`.

## Driftsättning

Webbklienten läggs ut på https://slarvidsson23.github.io/ledarskapsspelet/ av arbetsflödet *Webbappen på GitHub
Pages*. Supabase driftsätts av *Driftsätt till Supabase* när CI har gått igenom för `main`.

1. **Pages:** Settings → Pages → Source: GitHub Actions.
2. **Supabase-projekt** i Frankfurt (eu-central-1). Slå på *Authentication → Sign In / Providers → Anonymous sign-ins*
   och *Email*. Inloggning med e-post kräver dessutom några inställningar, se [docs/konto-och-admin.md](docs/konto-och-admin.md):
   adressen till sajten under *URL Configuration*, `{{ .Token }}` i mejlmallarna och helst en egen SMTP-tjänst.
3. **Hemligheter** i miljön `production` (Settings → Environments):

   | Hemlighet | Var den finns |
   | --- | --- |
   | `SUPABASE_ACCESS_TOKEN` | Supabase → Account → Access Tokens |
   | `SUPABASE_DB_PASSWORD` | Databaslösenordet som valdes när projektet skapades |
   | `SUPABASE_PROJECT_ID` | Projektets ref, delen före `.supabase.co` |

4. **Variabler** för webbklienten (Settings → Secrets and variables → Actions → Variables): `SUPABASE_URL` och
   `SUPABASE_PUBLISHABLE_KEY` (`sb_publishable_…`). Utan dem byggs appen i lokalt läge.

Publicera aldrig den hemliga nyckeln (`sb_secret_…`) eller service-nyckeln i klienten, i repot eller i en chatt.

### Bedömare

Bedömaren öppnar `…/ledarskapsspelet/#bedom`, ser sitt id och ger det till den som administrerar piloten, som kör i
SQL-editorn:

```sql
insert into public.rater (user_id, note) values ('<id>', 'Namn');
```

### Administratörer

Administrationen finns på `…/ledarskapsspelet/#admin`: användning, resultat, tider och klick på total-, grupp- och
personnivå, avvikelser med förslag och utvecklingssteg. Administratören loggar in med e-post i Ex libris och läggs
till i SQL-editorn. Den som är bedömare kan inte samtidigt vara administratör, så att bedömningen förblir blind.

```sql
insert into public.admin_user (user_id, note) select id, 'Namn' from auth.users where email = 'namn@exempel.se';
```

Reglerna för avvikelserna står i `supabase/functions/_shared/analys.ts` och visas under *Så bedöms det*.

## Integritet

Deltagarna spelar som gäst med anonym inloggning, eller sparar profilen med e-post. Gästkontot blir då permanent med
samma id, så omgången följer med. Vyer, klick och tider sparas bara med samtycke, och den som tar tillbaka samtycket
får spåret raderat. Fritexter visas i administrationen bara för dem som samtyckt. Val och frivilliga fritextsvar sparas i EU. Bedömarna ser aldrig vem som
spelade. *Radera mina uppgifter* i profilen tar bort omgångar, händelser, profil, spår, röster i gruppläget och bedömarunderlag om spelarens val. Piloten
är gjord för utbildning och utveckling. Användning för urval eller personalbeslut kräver en egen prövning av
bedömningens lämplighet.

## Gruppläget och egna grupper

I gruppläget (`#grupp`) spelar en grupp samma fall samtidigt. Ledaren skapar ett pass och visar koden på en skärm;
deltagarna går med i mobilen med ett alias och röstar. Funktionen `klassrum` spelar gruppens väg i motorn,
räknar poängen för en röst ur bedömningen av alternativet och skickar bedömningen först när ledaren visar den.
Ingen ser vem som röstade på vad, fördelningen visas från tre röster, och lag jämförs med snittpoäng per röst.
Det som lyfts fram för enskilda är lyftet efter samtalet, bara med alias och bara för den som valt det. Passen
går ut efter åtta timmar.

Standardupplägget är tyst röst, samtal och tyst röst igen: bedömningen av alternativen visas först efter andra
röstningen. Den som byter alternativ kan skriva varför; skälen visas utan alias och från tre röster. Ett lag med
färre än tre röster visar inget snitt. Passager med ett enda val läses tillsammans utan röstning, fallets
slutscen röstas inte om, och passet slutar med en sammanfattning av gruppens väg och en fråga att ta med.

Egna grupper skapas av spelarna i profilen och delas med en kod. De har samma topplista och gruppmål som
testgrupperna, ett flöde med klara fall, medaljer och diplom för dem som valt att synas, och *Så valde gruppen* i
återblicken (från fem val per scen).

## Innehållsversion

`CONTENT_VERSION` i `packages/content/src/index.ts` höjs när en scen, ett villkor eller en bedömning ändras. En pågående
omgång hör till versionen den startades med, så att en provbedömning går att återge. Servern spelar inte en omgång
mot en annan version.
