# Konto, profil och administration

## Vad som finns

- **Gäst** som förut: ett anonymt konto i Supabase, skapat första gången spelet öppnas.
- **Spara profilen med e-post** (Ex libris → Konto). Gästkontot blir permanent med samma id, så omgången följer med.
  Bekräftas med en sexsiffrig kod från mejlet eller med länken i mejlet.
- **Logga in** på ett befintligt konto från en annan enhet. Gästomgången i den webbläsaren ersätts av kontots.
- **Profil:** visningsnamn (frivilligt) och testgrupp. En deltagare går med i en grupp via en inbjudningslänk
  (`…/ledarskapsspelet/?grupp=KOD`) eller genom att skriva koden i Ex libris.
- **Samtycke** till att vyer, klick och tider sparas. Frågan visas en gång som en ruta överst. Utan samtycke sparas
  bara spelhändelserna (som förut). Tas samtycket tillbaka raderas spåret direkt.
- **Administration** på `#admin` för konton i `public.admin_user`.

## Inställningar i Supabase-projektet

Följande ligger inte i repot och görs en gång i Supabase-instrumentpanelen:

1. *Authentication → Sign In / Providers → Email*: på. *Confirm email* kan vara på.
2. *Authentication → URL Configuration*: Site URL `https://slarvidsson23.github.io/ledarskapsspelet/` och samma
   adress med `**` under Redirect URLs.
3. *Authentication → Emails → Templates*: lägg till koden i mallarna **Magic Link** och **Change Email Address**, till
   exempel `<p>Din kod: <strong>{{ .Token }}</strong></p>`, och skriv mallarna på svenska. Länken fungerar bara i
   samma webbläsare som bad om den; koden fungerar överallt.
4. *Authentication → Emails → SMTP Settings*: Supabase inbyggda e-post skickar bara ett fåtal mejl i timmen. Med fler
   än en handfull testpersoner behövs en egen SMTP-tjänst (till exempel en med servrar i EU).
5. Lägg till administratörer i SQL-editorn:

   ```sql
   insert into public.admin_user (user_id, note)
   select id, 'Namn' from auth.users where email = 'namn@exempel.se';
   ```

## Vad som sparas

| Vad | Var | Vem ser det |
| --- | --- | --- |
| Spelhändelser (val, ledtrådar, omval, fritexter) med tid | `playthrough_event` | Spelaren; administratören (fritexter bara med samtycke) |
| Profil: namn, grupp, samtycke | `profil` | Spelaren; administratören |
| E-post | `auth.users` | Administratören |
| Spår: vyer, scener, öppnade underlag och kort, klick (knappens namn), fel, skärmklass, tema | `game_private.spar` | Bara administratören, bara med samtycke |
| Anteckningar om avvikelser | `game_private.avvikelse_notering` | Administratören |

Klick sparas som knappens eller länkens namn (till exempel `knapp:Skicka`), aldrig som text spelaren skrivit.
Skärmen sparas som mobil, surfplatta eller dator.

## Analysen

All analys görs i spelservern (`supabase/functions/_shared/analys.ts`) genom att spela om händelseloggarna med samma
motor som spelet. Därför vet analysen vilken scen varje val gjordes i, vad det bedömdes som och hur lång tid det tog.

- **Tid i scenen:** tiden från att spelaren kom in i scenen till valet, utan pauser över 20 minuter.
- **Besök:** händelser med mer än 20 minuter emellan räknas som olika besök.
- **Stannat:** en omgång som inte är klar, inte varit aktiv på tre dygn och står kvar i en scen.
- **Bedömarnas överensstämmelse** räknas för alla grupper, utan att knytas till spelare.

Avvikelserna kommer från fasta regler med ett minsta underlag, så att en enda spelare inte ger en flagga för helheten.
Reglerna och deras gränser visas under *Så bedöms det* i administrationen. Avvikelser i samma scen eller om samma
kriterium slås ihop till ett utvecklingssteg, ordnat efter allvar och hur många som berörs. När en avvikelse markeras
som åtgärdad eller ignorerad försvinner den ur stegen.

Gränserna är satta för en pilot med tiotals deltagare och behöver kalibreras när det finns mer data.

## Blind bedömning

En administratör ser vem som spelade och hur motorn bedömde. Därför kan samma konto inte vara både bedömare och
administratör: `is_admin` är falskt för den som finns i `public.rater`, och administrationen visar då ingenting.
