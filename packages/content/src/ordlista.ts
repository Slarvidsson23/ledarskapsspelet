// Begrepp som förklaras när spelaren håller muspekaren över dem eller tabbar till dem.
export const ordlista: Record<string, string> = {
  övning:
    "Ledtrådar och omval finns. Det du gör registreras, men stöd gör att det inte räknas som självständigt.",
  prov: "Ett nytt fall utan ledtrådar och omval. Räknas som prov första gången du spelar det, och i ett nytt bedömningstillfälle när alla prov är spelade.",
  försök: "Varje gång du spelar ett fall. Det senaste försöket är det som räknas för fallet.",
  arena:
    "Var ett fall utspelar sig: näringsliv, offentlig sektor, förening, idrott, familj, nära relationer eller självledarskap.",
  diplom: "Gäller en kategori på ett steg. Kräver godkända färdigheter i flera arenor som kan ge intyg.",
  medalj:
    "Visar något du gjort, till exempel läst en källa eller tagit ett sidouppdrag. Aldrig hur det gick.",
  sidouppdrag: "Ett frivilligt fall om en relation: att reparera när den tagit skada, eller bygga i förväg.",
  perspektiv: "En scen ur en annan persons ögon. Visar följder av dina val och bedöms inte.",
  vändning:
    "En tydlig förändring i en relation: förtroendet ändrades mycket på en gång eller bytte riktning.",
  mandat: "Att identifiera vem som kan ändra beslutet, och ge andra en tydlig roll.",
  "tid och osäkerhet":
    "Att välja en tidpunkt som lämnar handlingsutrymme, och säga vad som är känt och vad som behöver kollas.",
  exponering: "Att dela det som behövs och med skäl välja hur den som väckt frågan involveras.",
  ansvar: "Att namnge den egna handlingen konkret, utan att förklara bort den.",
  lyssna: "Att ge den andra möjlighet att beskriva vad handlingen ledde till.",
  hålla: "Att föreslå en uppföljning som går att genomföra, och sedan hålla den.",
  stöd: "Svårighet: tydligare signaler och mer tid, eftersom du ännu sällan visat kriterierna självständigt.",
  utmaning: "Svårighet: mer tvetydighet och mindre tid, eftersom du oftast visat kriterierna självständigt.",
  "delat problem":
    "Ett problem som ingen äger ensam. Det går inte att lösa åt de andra, bara att se till att allas delar kommer fram.",
  "med stöd": "Du använde en ledtråd eller gjorde om valet. Det räknas inte som självständigt visat.",
  underlag:
    "Det bedömningen bygger på: de val där du hade tillfälle att visa något. Saknas underlag säger det inget om din förmåga.",
};

/**
 * Varje kriterium som en vardaglig fråga. Visas bredvid kriteriets namn i resultat och återblick, så att
 * begrepp som exponering inte behöver slås upp.
 */
export const vardagsfraga: Record<string, string> = {
  "F1.K1": "Gick du till den som kan ändra beslutet?",
  "F1.K2": "Sa du det i tid, och skilde du på det kända och det okända?",
  "F1.K3": "Hur involverade du den som sa ifrån?",
  "F2.R1": "Sa du vad du själv gjorde, utan bortförklaring?",
  "F2.R2": "Fick den andra berätta vad det ledde till?",
  "F2.R3": "Föreslog du något som gick att hålla, och höll du det?",
  "F3.U1": "Tog du reda på om det hänt förut?",
  "F3.U2": "Var de som ska använda rutinen med och formade den?",
  "F3.U3": "Går rutinen att följa en vanlig dag, också på kvällen?",
  "F4.H1": "Tittade ni igen efter en tid?",
  "F4.H2": "Tog du reda på varför det gled?",
  "F4.H3": "Finns det någon på plats som äger det nu?",
};
