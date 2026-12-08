# Testprotokoll inför pilot

Det som kan köras automatiskt finns i `apps/web/e2e/pilotkontroll.py`: ny start i en ny identitet, gammal
direktlänk, omladdning mitt i kapitlet och i startprovet, 320 och 390 pixlars bredd, ett helt flöde med bara
tangentbord, fokus efter bakåt och efter att ett meddelande skickats, och axe (WCAG 2.2 AA) i varje vy.
Senaste körning: 2026-12-08, inga fynd efter rättning av kriterietabellen och byggarens nederkant på smal skärm.

Det som kräver människor:

## Skärmläsare (30 minuter per kombination)

Kombinationer: NVDA med Firefox (Windows), VoiceOver med Safari (macOS och iPhone), TalkBack med Chrome
(Android).

1. Starta en ny omgång. Hörs uppdragsraden, scenens rubrik och att det är övning eller prov?
2. Gå till valen med *Gå till valen*. Läses tidskostnaden och följden upp för varje val?
3. Öppna *Skriv till Lin*. Läses gruppernas rubriker och förhandsvisningen upp när den ändras?
4. Skicka. Hamnar fokus på svaret, och läses det upp?
5. Vid knutpunkten: hörs *Rekommenderat nästa steg*, beskedet efter fallet och vad förslaget bidrar med?
6. Hoppa över ett förslag. Hörs *Du hoppade över …* och går det att ångra?
7. Utveckling: välj en ruta i kompetenskartan. Läses nivåns namn upp? Går tabellen under kurvan att läsa?
8. Begrepp med förklaring (till exempel *Exponering*): läses förklaringen upp?

## Riktiga telefoner (20 minuter per telefon)

En liten (cirka 320 punkter bred) och en vanlig (cirka 390). Stående och liggande.

1. Spela första scenen. Syns valen utan att man tappar bort berättelsen?
2. Öppna meddelandebyggaren. Syns förhandsvisningen och *Skicka* medan man väljer? Täcker de för mycket?
3. Fäll ut *Läget*. Går det att läsa personer, fakta och löften?
4. Gå till Utveckling och Profil. Behöver något zoomas eller rullas i sidled?
5. Lås telefonen mitt i ett fall och öppna igen. Är läget kvar?

## Notera

För varje fynd: vad som hände, vad som borde ha hänt, enhet, webbläsare, hjälpmedel och skärmbild.
