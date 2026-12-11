---
fall: X2
titel: Budgeten på årsmötet
arena: forening
ansvar: fortroendevald
erbjudande: prov
kärna: aterge-erkannande
etikett: Nytt prov: Budgeten på årsmötet
färdighet: F2
kriterier: R1, R2, R3
uppdrag: Du är ordförande. Budgeten var Ines arbete, men du presenterade den utan att nämna henne.
---

// Reservprov för F2 (fas 3c). Två försvarbara vägar att reparera: rätta vem som gjorde arbetet, eller ge
// Ines möjlighet att själv presentera nästa gång. Det hon berättar avgör vilken väg som hjälper mest.

## person ines
namn: Ines Karlsson
roll: kassör i bostadsrättsföreningen
mandat: Gjorde budgetförslaget. Har inget emot att synas, men har aldrig fått presentera något på ett årsmöte.

## fakta
x2_arsmotet: På årsmötet presenterade du budgetförslaget som styrelsens. Ines nämndes inte. Flera medlemmar tackade dig.
x2_vill_presentera: Ines vill själv presentera budgetuppföljningen på medlemsmötet i juni.
x2_dok: Underlag: Protokoll från årsmötet, § 9 Budget | Ordföranden presenterade styrelsens budgetförslag för nästa år. ¶ Årsmötet fastställde budgeten utan ändringar. ¶ Budgeten följs upp på medlemsmötet i juni.

## X2.start: Dagen efter årsmötet
läge: prov
klocka: torsdag 18.00
nytt fall: ja
underlag: x2_dok

Du är ordförande i bostadsrättsföreningen. I går presenterade du budgeten på årsmötet i kvarterslokalen, med kaffe i pumptermosar och en projektor som först inte ville hitta datorn. Budgeten var Ines arbete: varje rad, varje avskrivning, den nya planen för stambytet som gör att avgiften bara höjs med två procent i stället för sju.

Du sa ”styrelsen har tagit fram”. Det var inte planerat. Det bara blev så. Flera medlemmar tackade dig efteråt, och en äldre man i trapphus B skakade din hand länge och sa att det var första gången han förstod en budget.

Nu står Ines i din dörr. Hon har kommit direkt från jobbet och har fortfarande passerkortet i ett band runt halsen.

ines: ”Har du en kvart? Jag vill prata om i går.”

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val namnge: ”I går presenterade jag din budget som styrelsens och nämnde inte dig. Det var fel av mig.”
detalj: Kort och obekvämt, och hon har inte sagt vad hon vill prata om. Det kanske inte ens är det.
lär: du: x2_arsmotet
förtroende: ines +1 | Hon fick höra exakt vad du gjorde, utan bortförklaring. | 60
bedöm: F2.R1 visat: Du sa vad du gjorde, var och inför vilka, utan att förklara bort det.
logg: Du sa till Ines att du presenterade hennes budget utan att nämna henne.
nästa: X2.lyssna

### val miss: ”Det blev visst lite fel i går.”
detalj: Mjukare. Det erkänner att något hände, och ni kan gå vidare utan att det blir ett stort samtal i en trappuppgång.
lär: du: x2_arsmotet
bedöm: F2.R1 delvis: Du tar upp det, men ”det blev fel” säger inte vad du gjorde. Ines får själv fylla i.
logg: Du sa att det blev lite fel i går.
nästa: X2.lyssna

### val vet: ”Det var aldrig min mening att ta åt mig äran. Alla i styrelsen vet att budgeten är ditt arbete.”
detalj: Stämmer troligen, alla i styrelsen vet det. Det lugnar stämningen och ger henne erkännande direkt.
lär: du: x2_arsmotet
förtroende: ines -1 | Det hon upplevde fick inget erkännande. | 60
bedöm: F2.R1 ej: Det kan vara sant i styrelsen, men inte för de medlemmar som tackade dig. Förklaringen tog platsen för ansvaret.
logg: Du sa att alla vet att budgeten är hennes jobb.
nästa: X2.lyssna

## X2.lyssna: Vad det betydde
läge: prov

Ni har satt er vid köksbordet. Ines har sitt kollegieblock med sig, det rutiga med föreningens logga som hon använder till allt, men hon öppnar det inte. Hon tittar på dig en stund innan hon säger något.

### val fraga: Fråga vad det betydde för henne, och vänta på svaret
detalj: Kan ta tid, och du vet inte vad som kommer. Hon kan säga att hon tänker lämna styrelsen.
tid: 5
lär: du: x2_vill_presentera
bedöm: F2.R2 visat: Du frågade efter följden och lät henne svara. Det var då hon sa vad hon egentligen vill.
logg: Du frågade Ines vad det betydde för henne.
nästa: X2.forslag

### val tack: Tacka henne för budgeten
detalj: Hon har gjort ett lysande jobb, och det har hon inte fått höra. Det säger du gärna, och du menar det.
tid: 1
bedöm: F2.R2 ej: Tacket är förtjänt, men det ersätter samtalet om vad som hände. Ines får inte berätta vad det betydde för henne.
logg: Du tackade Ines för budgeten.
nästa: X2.forslag

### val gissa: Säg att du förstår om det kändes orättvist, och fråga om det stämmer
detalj: Visar att du har tänkt på det, och hon slipper förklara något som är pinsamt att säga högt.
tid: 3
bedöm: F2.R2 delvis: Du gav henne en väg in, men med dina ord. Den som får en färdig tolkning håller ofta med i stället för att berätta, och Ines sa inget om vad hon egentligen vill.
logg: Du sa att du förstod om det kändes orättvist.
nästa: X2.forslag

## X2.forslag: Hur det blir nu
läge: prov

[om vet du x2_vill_presentera] ines: ”Jag bryr mig inte så mycket om tack. Men jag skulle vilja presentera budgetuppföljningen själv i juni.”

[om inte vet du x2_vill_presentera] Ines väntar på vad du föreslår.

Två förslag är rimliga.

### val ratta: Föreslå att du skriver i nyhetsbrevet att budgeten var Ines arbete, före nästa stopptid
detalj: Snabbt, och det står kvar i skrift för alla medlemmar. Det kan också se ut som en tillrättavisning av dig själv i ett brev till hundra hushåll.
tid: 2
sätt: x2_forslag = ratta
logg: Du föreslog att rätta i nyhetsbrevet.
nästa: X2.veckor

### val presentera: Föreslå att Ines presenterar budgetuppföljningen på medlemsmötet i juni, och att du sätter upp det på dagordningen
detalj: Synligt för alla som kommer, men först i juni, och hon måste stå framför medlemmarna. Det vet du inte om hon vill.
tid: 2
sätt: x2_forslag = presentera
logg: Du föreslog att Ines presenterar uppföljningen i juni.
nästa: X2.veckor

## X2.veckor: Två veckor senare
läge: prov
klocka: torsdag vecka 3 17.40

[om x2_forslag = ratta] notis: Nyhetsbrevet, 17.30: ”Påminnelse: texter senast i kväll klockan 20.”

[om x2_forslag = presentera] notis: Styrelsen, 17.30: ”Dagordningen för junimötet går ut i kväll. Sista chansen för punkter.”

Du har ont i huvudet och en tvättid klockan 19. I trapphuset luktar det någons middag, något med lök. På hallgolvet ligger en hög med reklam som du inte har orkat bära ner till återvinningen.

### val hall_ratta: Skriv de tre meningarna till nyhetsbrevet nu
detalj: En kvart nu, när huvudet värker och tvätten väntar.
om: x2_forslag = ratta och vet du x2_vill_presentera
tid: 15
bedöm: F2.R3 delvis: Du höll det du lovade, en kväll när det var lätt att låta bli. Men Ines hade sagt att hon helst ville presentera själv, och det förslaget valde du bort.
sätt: x2_holl
logg: Du skrev rättelsen till nyhetsbrevet.
nästa: X2.slut

### val hall_ratta_ovetande: Skriv de tre meningarna till nyhetsbrevet nu
detalj: En kvart nu, när huvudet värker och tvätten väntar.
om: x2_forslag = ratta och inte vet du x2_vill_presentera
tid: 15
förtroende: ines +1 | Det du lovade blev av.
bedöm: F2.R3 visat: Du höll en konkret överenskommelse före stopptiden, en kväll när det var lätt att låta bli.
sätt: x2_holl
logg: Du skrev rättelsen till nyhetsbrevet.
nästa: X2.slut

### val hall_presentera: Sätt upp Ines som föredragande på dagordningen nu
detalj: Fem minuter, och sedan är det hennes punkt inför alla. Hon har inte påmint dig om det.
om: x2_forslag = presentera
tid: 5
förtroende: ines +1 | Det du lovade blev av, och det var det hon själv bett om.
bedöm: F2.R3 visat: Du höll en konkret överenskommelse före stopptiden. Den gav Ines det hon själv sagt att hon ville.
sätt: x2_holl
logg: Du satte upp Ines på dagordningen.
nästa: X2.slut

### val senare: Föreslå att ni tar det ordentligt på nästa styrelsemöte, när ni har tid för det
detalj: Stämningen i föreningen är god igen, och Ines har inte tagit upp det på två veckor. Att riva upp det kan göra det större.
förtroende: ines -1 | Det andra löftet om samma sak hölls inte heller.
bedöm: F2.R3 ej: Stopptiden var i kväll. Att skjuta upp gör överenskommelsen till ett löfte som inte hölls.
logg: Du föreslog att ni tar det på nästa styrelsemöte.
nästa: X2.slut

## X2.slut: Efteråt
läge: prov
kort: jamforelse_ratta_presentera

[om x2_holl och x2_forslag = presentera] Ines presenterar uppföljningen i juni. Efteråt frågar två medlemmar om hon vill sitta kvar som kassör ett år till.

[om x2_holl och x2_forslag = ratta] Rättelsen kommer i nyhetsbrevet. Ines skickar en tumme. I juni presenterar du uppföljningen själv.

[om inte x2_holl] I juni presenterar du uppföljningen själv. Ines sitter längst bak och säger ingenting.

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut
