// Kapitlets ram: klocka, personer, fakta, färdigheter och evidenskort.
// Källnumren hänvisar till Forskningsregister-vardagsledarskap (hundralistan).
import type { Character, Skill } from "@ledarskapsspelet/engine";

const DAGAR = ["måndag", "tisdag", "onsdag", "torsdag", "fredag", "lördag", "söndag"];

/** Minuter från en måndag 00.00. */
export function T(dag: number, h: number, m = 0): number {
  return dag * 1440 + h * 60 + m;
}

export const TOR = 3;
export const FRE = 4;
export const MAN2 = 7;
export const TIS2 = 8;
export const ONS2 = 9;
export const TOR2 = 10;
export const TIS3 = 15;
export const FRE3 = 18;

export function clockLabel(min: number): string {
  const dag = DAGAR[Math.floor(min / 1440) % 7] ?? "";
  const h = Math.floor((min % 1440) / 60);
  const m = min % 60;
  return `${dag} ${String(h).padStart(2, "0")}.${String(m).padStart(2, "0")}`;
}

export const characters: Record<string, Character> = {
  du: {
    id: "du",
    name: "Du",
    role: "samordnare för leveransen",
    mandate: "Du kan be om kontroller, boka tid och föra frågor vidare. Du kan inte godkänna utskicket.",
  },
  samira: {
    id: "samira",
    name: "Samira Haddad",
    role: "ekonom, ny sedan fyra månader",
    mandate:
      "Har sett avvikelserna. Noggrann och torr. Kan inte stoppa utskicket och vill inte verka besvärlig.",
  },
  lin: {
    id: "lin",
    name: "Lin Berg",
    role: "verksamhetschef",
    mandate:
      "Godkänner utskicket och kan pausa det. Under tryck från kunden. Vill ha korta besked: vad ni vet och inte vet.",
  },
  erik: {
    id: "erik",
    name: "Erik Lundqvist",
    role: "senioranalytiker, tolv år i gruppen",
    mandate:
      "Ende med åtkomst till källtabellerna. Byggde datamigreringen i somras. Stort förtroende i gruppen, inget beslutsmandat.",
  },
  nadia: {
    id: "nadia",
    name: "Nadia Ek",
    role: "produktägare",
    mandate: "Kan stoppa publiceringen. Sitter i ett annat möte med kameran av.",
  },
  tomas: {
    id: "tomas",
    name: "Tomas Wik",
    role: "utvecklare",
    mandate: "Kan kontrollera urvalet på några minuter. Har inget publiceringsmandat.",
  },
  jonas: {
    id: "jonas",
    name: "Jonas Lind",
    role: "konsult i teamet",
    mandate: "Har sett felet. Blir ofta överkörd på möten och vill gärna visa själv.",
  },
  ylva: {
    id: "ylva",
    name: "Ylva Norén",
    role: "enhetschef",
    mandate: "Beslutar om det nya schemat i morgon klockan 08.00.",
  },
  marcus: {
    id: "marcus",
    name: "Marcus Ali",
    role: "schemaläggare",
    mandate: "Byggde den nya schemarutinen och kan kontrollera den i systemet.",
  },
  aisha: {
    id: "aisha",
    name: "Aisha Berglund",
    role: "undersköterska på nattpasset",
    mandate: "Har upptäckt luckan. Vill helst säga det själv, men är nervös inför Ylva.",
  },
  karim: {
    id: "karim",
    name: "Karim Nasser",
    role: "analytiker",
    mandate: "Gjorde det mesta av analysen du presenterade. Har sökt en tjänst som senioranalytiker.",
  },
  petra: {
    id: "petra",
    name: "Petra Sjöberg",
    role: "kollega i planeringsgruppen",
    mandate: "Bad dig ta med hennes fråga till planeringsmötet.",
  },
};

/** Fakta som kan bli kända. Texten visas i återblicken under ”Det här visste du”. */
export const facts: Record<string, string> = {
  avvikelser: "Samira har sett två avvikelser i oktober som kan ändra rapportens slutsats.",
  // Underlag: dokument spelaren har framför sig. Visas under ”Underlag” på högra sidan.
  dok_rapport:
    "Underlag: Rapporten till Hallbergs, utkast | Sammanfattning: transportkostnaderna minskade med åtta procent jämfört med förra kvartalet. ¶ September: 1 240 leveranser, 15 300 enheter, 31,20 kr per enhet. ¶ Oktober: 1 255 leveranser, 29 800 enheter, 16,40 kr per enhet. ¶ Godkänns av Lin Berg i dag 15.00. Skickas till kunden direkt efter godkännandet.",
  dok_dagen:
    "Underlag: Torsdagens hållpunkter | 14.45 Avstämning vid whiteboarden, fem minuter: Lin, Erik, Samira och du. ¶ 15.00 Lin godkänner rapporten till Hallbergs. ¶ Kunden har frågat efter rapporten två gånger den här veckan.",
  dok_flikar:
    "Underlag: Samiras två flikar | Rader i transportdatan per terminal, september och oktober: ¶ Norr 4 120 och 8 240. ¶ Syd 3 905 och 7 810. ¶ Väst 2 980 och 5 960. ¶ Öst 3 310 och 3 352. ¶ Antalet leveranser är nästan detsamma båda månaderna. Kostnaden per enhet går inte att förklara utan källtabellerna.",
  samira_vill_kolla: "Samira vill kontrollera underlaget innan hennes namn kommer upp.",
  lin_15: "Lin godkänner utskicket klockan 15.00.",
  erik_kalldata: "Erik har åtkomst till källdatan men kan inte stoppa utskicket.",
  samira_onskan: "Samira vill att frågan förs vidare, men utan hennes namn tills den är kontrollerad.",
  fel_delvis: "Oktober ser dubbelräknad ut på tre terminaler. Om det ändrar slutsatsen är oklart.",
  fel_bekraftat: "Oktobervolymerna är dubbelräknade efter migreringen. Åtta procent håller inte.",
  migrering_erik: "Felet kommer från migreringen som Erik byggde.",
  samira_namngiven: "Samira pekades ut inför gruppen innan hon hunnit kontrollera.",
  samira_namn_lin: "Lin vet att det var Samira som såg felet.",
  lin_pausat: "Lin har pausat godkännandet.",
  rapport_skickad: "Rapporten gick till Hallbergs med felet.",
  signal2: "Samira har sett samma mönster i underlaget till Nordfrakt.",
  "lofte:besked_lin": "Du har lovat Lin besked.",
  "brutet:besked_lin": "Ditt besked till Lin kom inte i tid.",
  "lofte:stam_av_samira": "Du har lovat att stämma av med Samira på måndag.",
  "lofte:prata_samira": "Du har sagt till Samira att du vill prata i morgon.",
  "lofte:status_lin": "Du har lovat Lin ett läge före tio, klart eller inte.",
  p1_jonas: "Jonas misstänker att exporten tar med norska kunder i den svenska listan.",
  p1_tid: "Publiceringen sker 14.00. Nadia kan stoppa den.",
  p1_tomas: "Tomas kan kontrollera urvalet på ungefär tre minuter.",
  p1_jonas_vill: "Jonas kan visa exakt var felet syns och vill gärna göra det.",
  p1_bekraftat: "Tomas har bekräftat att urvalet är fel.",
  p2_lucka: "Aisha tror att den nya schemarutinen lämnar natten mot lördag utan nattsjuksköterska.",
  p2_tid: "Ylva beslutar om schemat i morgon 08.00.",
  p2_marcus: "Marcus kan kontrollera rutinen i systemet.",
  p2_aisha_vill: "Aisha vill säga det själv men är nervös inför Ylva.",
  p2_bekraftat: "Marcus har bekräftat luckan: en regel för helgpass slår ut natten mot lördag.",
  p4_presentation: "Du presenterade Karims analys för ledningsgruppen utan att säga att den var hans.",
  p4_vill_presentera:
    "Karim vill själv presentera uppföljningen nästa månad, så att ledningsgruppen ser vad han kan.",
  p3_glomt: "Du glömde ta med Petras fråga till planeringsmötet. Beslutet togs utan hennes perspektiv.",
};

export const skills: Record<string, Skill> = {
  F1: {
    id: "F1",
    label: "Föra en invändning vidare",
    goal: "För en relevant invändning till den som kan agera, i tid för beslutet, och hantera hur den som väckt frågan involveras.",
    requiredCases: 2,
    niva: "N08",
    steg: "C",
    criteria: [
      {
        id: "K1",
        label: "Mandat",
        lookFor: "Identifierar vem som kan ändra beslutet och ger vid behov andra personer en tydlig roll.",
      },
      {
        id: "K2",
        label: "Tid och osäkerhet",
        lookFor:
          "Väljer en tidpunkt som lämnar handlingsutrymme och säger vad som är känt och vad som behöver verifieras.",
      },
      {
        id: "K3",
        label: "Exponering",
        lookFor: "Delar relevant information och väljer med skäl hur den som väckt frågan involveras.",
      },
    ],
  },
  F2: {
    id: "F2",
    label: "Följa upp och reparera förtroende",
    goal: "Tar ansvar för en konkret egen handling, ger den andra möjlighet att beskriva följden och håller en överenskommelse i en senare scen.",
    requiredCases: 2,
    niva: "N11",
    steg: "C",
    criteria: [
      {
        id: "R1",
        label: "Ansvar",
        lookFor: "Namnger den egna handlingen konkret, utan att förklara bort den.",
      },
      {
        id: "R2",
        label: "Lyssna",
        lookFor: "Ger den andra möjlighet att beskriva vad handlingen ledde till.",
      },
      { id: "R3", label: "Hålla", lookFor: "Föreslår en uppföljning som går att genomföra och håller den." },
    ],
  },
  F3: {
    id: "F3",
    label: "Ändra en återkommande rutin",
    goal: "Ser att ett problem återkommer, tar fram en ändring tillsammans med dem som ska använda den och med den som beslutar, och gör den enkel att följa och följa upp.",
    // Steg D i ramverkets diplomregler: tre fall per nivå, varav två prov.
    requiredCases: 3,
    requiredProv: 2,
    niva: "N15",
    steg: "D",
    criteria: [
      {
        id: "U1",
        label: "Mönster",
        lookFor: "Undersöker om problemet återkommer och beskriver mönstret, inte bara det senaste fallet.",
      },
      {
        id: "U2",
        label: "Förankring",
        lookFor: "Tar fram ändringen tillsammans med dem som ska använda den, och med den som kan besluta.",
      },
      {
        id: "U3",
        label: "Hållbarhet",
        lookFor: "Gör ändringen enkel att följa i vardagen och bestämmer hur den följs upp.",
      },
    ],
  },
  F4: {
    id: "F4",
    label: "Få förbättringen att hålla",
    goal: "Följer upp om en ändring används, tar reda på varför den glider innan kraven skärps, och justerar den med dem som använder den och med någon som äger den på plats.",
    // Steg D i ramverkets diplomregler: tre fall per nivå, varav två prov.
    requiredCases: 3,
    requiredProv: 2,
    niva: "N16",
    steg: "D",
    criteria: [
      {
        id: "H1",
        label: "Uppföljning",
        lookFor:
          "Tar reda på om ändringen används, med uppgifter och med dem som använder den, i stället för att anta det.",
      },
      {
        id: "H2",
        label: "Orsak",
        lookFor:
          "Söker varför ändringen glider, till exempel nya personer eller ändrade villkor, innan kraven skärps.",
      },
      {
        id: "H3",
        label: "Ägarskap",
        lookFor:
          "Justerar ändringen med dem som använder den och lämnar ägarskapet till någon som finns där den används, med en bestämd tid för nästa uppföljning.",
      },
    ],
  },
  // Steg A i kompetensramverket (docs/progression.md): grundläggande förmågor som behövs på alla nivåer. Två fall
  // per nivå, varav ett prov. Fallen prövar kända tankefel som också erfarna gör, inte självklarheter.
  F5: {
    id: "F5",
    label: "Se vad som händer",
    goal: "Skiljer det som faktiskt sagts eller gjorts från ett antagande om varför, prövar fler förklaringar och ändrar bilden när nya uppgifter kommer.",
    requiredCases: 2,
    niva: "N01",
    steg: "A",
    criteria: [
      {
        id: "O1",
        label: "Iakttagelse före tolkning",
        lookFor:
          "Beskriver vad som faktiskt sades eller gjordes, utan att lägga till ett motiv, inte heller ett vänligt.",
      },
      {
        id: "O2",
        label: "Fler förklaringar",
        lookFor:
          "Prövar minst en annan rimlig förklaring, och kontrollerar det som går att kontrollera, innan en slutsats dras.",
      },
      {
        id: "O3",
        label: "Uppdaterar bilden",
        lookFor:
          "Ändrar sin bedömning när en ny uppgift kommer, och säger det till den som bar den första bilden.",
      },
    ],
  },
  F6: {
    id: "F6",
    label: "Fråga för att förstå",
    goal: "Frågar den som har den unika uppgiften, med en fråga som öppnar i stället för att bekräfta, och stämmer av svaret.",
    requiredCases: 2,
    niva: "N02",
    steg: "A",
    criteria: [
      {
        id: "J1",
        label: "Öppen fråga",
        lookFor:
          "Ställer en fråga som gör plats för ny information, i stället för att bekräfta en slutsats eller lägga skulden.",
      },
      {
        id: "J2",
        label: "Rätt person",
        lookFor:
          "Frågar den som sannolikt har den unika uppgiften, inte den som är närmast, säkrast eller högst.",
      },
      {
        id: "J3",
        label: "Stämmer av",
        lookFor: "Återger svaret och frågar om det som kan förstås på två sätt, innan hen går vidare.",
      },
    ],
  },
  F7: {
    id: "F7",
    label: "Förstå mandatet",
    goal: "Hittar vem som kan besluta, skiljer det egna handlingsutrymmet från andras beslut och ger dem som har kunskapen eller resursen en roll.",
    requiredCases: 2,
    niva: "N03",
    steg: "A",
    criteria: [
      {
        id: "B1",
        label: "Vem beslutar",
        lookFor:
          "Går till den som kan besluta, direkt eller via en tydlig väg, inte till den som har mest inflytande eller är lättast att nå.",
      },
      {
        id: "B2",
        label: "Eget handlingsutrymme",
        lookFor: "Gör det som ligger i den egna rollen, och tar inte beslut som är någon annans.",
      },
      {
        id: "B3",
        label: "Beroenden",
        lookFor: "Ser vem som har kunskapen eller resursen, och ger var och en en roll som motsvarar det.",
      },
    ],
  },
  // Steg B: att ta ett steg som andra kan ta ställning till. Två fall per nivå i två arenor, varav ett prov.
  F8: {
    id: "F8",
    label: "Ta initiativ",
    goal: "Föreslår ett avgränsat nästa steg som svarar mot det gruppen behöver, och som gruppen kan säga ja, nej eller ändra till.",
    requiredCases: 2,
    niva: "N04",
    steg: "B",
    criteria: [
      {
        id: "T1",
        label: "Avgränsat förslag",
        lookFor:
          "Föreslår ett konkret nästa steg med omfattning, tid och någon som gör det, så att det går att pröva.",
      },
      {
        id: "T2",
        label: "Går att ta ställning till",
        lookFor:
          "Gör det möjligt för den som beslutar och för gruppen att säga ja, nej eller ändra, i stället för att genomföra själv eller fråga så öppet att inget föreslås.",
      },
      {
        id: "T3",
        label: "Svarar mot behovet",
        lookFor:
          "Tar initiativ på det gruppen behöver just nu, som underlaget visar, inte på det hen själv tycker är roligast.",
      },
    ],
  },
  F9: {
    id: "F9",
    label: "Ge återkoppling",
    goal: "Beskriver en handling och dess följd, säger vad som behöver ändras och frågar efter den andras bild, i ett forum som passar.",
    requiredCases: 2,
    niva: "N05",
    steg: "B",
    criteria: [
      {
        id: "E1",
        label: "Konkret handling",
        lookFor: "Beskriver vad personen gjorde, inte vad personen är.",
      },
      {
        id: "E2",
        label: "Följden",
        lookFor: "Säger vad handlingen ledde till, och för vem.",
      },
      {
        id: "E3",
        label: "Ändring och dialog",
        lookFor: "Säger vad som behöver bli annorlunda och frågar efter mottagarens bild av vad som går.",
      },
      {
        id: "E4",
        label: "Forum",
        lookFor:
          "Väljer enskilt eller öppet med skäl, och rättar inte någon inför andra när det inte behövs.",
      },
    ],
  },
  F10: {
    id: "F10",
    label: "Nå en överenskommelse",
    goal: "Ser till att en namngiven person äger nästa steg, att det finns en tid för uppföljning och att alla har uppfattat samma sak.",
    requiredCases: 2,
    niva: "N06",
    steg: "B",
    criteria: [
      {
        id: "V1",
        label: "Ägare",
        lookFor: "Ser till att en namngiven person, som kan göra det, äger nästa steg och får säga nej.",
      },
      {
        id: "V2",
        label: "Tid för uppföljning",
        lookFor: "Bestämmer när, var och av vem det följs upp.",
      },
      {
        id: "V3",
        label: "Samma bild",
        lookFor:
          "Sammanfattar vad som bestämts och frågar om det stämmer, särskilt när något kan förstås på två sätt.",
      },
    ],
  },
  F11: {
    id: "F11",
    label: "Påverka en kollega",
    goal: "Tar reda på kollegans intresse, föreslår något som båda har skäl att stödja och lämnar verkligt utrymme att säga nej.",
    requiredCases: 2,
    niva: "N07",
    steg: "B",
    criteria: [
      {
        id: "P1",
        label: "Kollegans intresse",
        lookFor: "Tar reda på vad kollegan behöver eller oroar sig för innan förslaget.",
      },
      {
        id: "P2",
        label: "Strategi efter läge",
        lookFor:
          "Väljer sakargument, samråd eller stöd från andra utifrån mottagaren och frågan, och går inte över huvudet innan kollegan fått frågan.",
      },
      {
        id: "P3",
        label: "Respekterar ett nej",
        lookFor:
          "Lämnar kollegan verkligt utrymme att avböja, med en tid, och letar då efter ett annat sätt.",
      },
    ],
  },
  // Steg C: omdöme när status, tid och mål drar åt olika håll. Två fall per nivå i två arenor, varav ett prov.
  F12: {
    id: "F12",
    label: "Leda ett gruppbeslut",
    goal: "Får fram det som bara enskilda vet, bjuder in tvivel också från den med lägst status och skiljer diskussion från beslut.",
    requiredCases: 2,
    niva: "N09",
    steg: "C",
    criteria: [
      {
        id: "D1",
        label: "Utspridd information",
        lookFor:
          "Får fram det som bara enskilda vet innan gruppen låser sig, i stället för att låta mötet diskutera det alla redan vet.",
      },
      {
        id: "D2",
        label: "Prövar invändningar",
        lookFor:
          "Bjuder in tvivel och avvikande uppgifter, med en fråga riktad till den med lägst status, och tolkar inte tystnad som medhåll.",
      },
      {
        id: "D3",
        label: "Tydligt beslut",
        lookFor: "Skiljer diskussion från beslut och ser till att alla vet vad som beslutats och av vem.",
      },
    ],
  },
  F13: {
    id: "F13",
    label: "Hantera målkonflikt",
    goal: "Namnger de mål som står mot varandra, tar reda på vem som bär kostnaden för varje val och gör en verklig avvägning.",
    requiredCases: 2,
    niva: "N10",
    steg: "C",
    criteria: [
      {
        id: "M1",
        label: "Synliggör konflikten",
        lookFor:
          "Namnger de mål som står mot varandra, i stället för att låtsas att båda går att nå fullt ut.",
      },
      {
        id: "M2",
        label: "Vem bär kostnaden",
        lookFor:
          "Tar reda på vem som påverkas och vem som bär kostnaden för varje val, också utanför rummet.",
      },
      {
        id: "M3",
        label: "Verklig avvägning",
        lookFor:
          "Väljer med skäl och säger vad som prioriteras bort, till dem som bär det, i stället för att lova allt eller skjuta valet vidare.",
      },
    ],
  },
  F14: {
    id: "F14",
    label: "Sätta gräns och eskalera",
    goal: "Känner igen när mandatet är slut, för frågan vidare på en väg som motsvarar allvaret och erbjuder det som går att göra.",
    requiredCases: 2,
    niva: "N12",
    steg: "C",
    criteria: [
      {
        id: "G1",
        label: "Mandatets gräns",
        lookFor:
          "Känner igen när frågan ligger utanför vad hen eller den som ber får avgöra, oavsett status och goda skäl.",
      },
      {
        id: "G2",
        label: "Proportionerlig väg",
        lookFor:
          "Väljer en väg som motsvarar allvaret, den formella när den finns och räcker, utan att eskalera för högt eller låta bli.",
      },
      {
        id: "G3",
        label: "Gräns med alternativ",
        lookFor: "Säger nej eller sätter en gräns och erbjuder det som går att göra, med vem och när.",
      },
    ],
  },
  // Steg D, samverkan: tre fall per nivå, varav två systerprov där ett faktum avgör vilket val som är bäst.
  F15: {
    id: "F15",
    label: "Samordna över gruppgränser",
    goal: "Ser hur den egna gruppens arbete hänger ihop med en annan grupps, bygger kontakt till den som har kunskapen och skapar en överlämning med kvittens.",
    requiredCases: 3,
    requiredProv: 2,
    niva: "N13",
    steg: "D",
    criteria: [
      {
        id: "X1",
        label: "Beroenden mellan grupper",
        lookFor:
          "Ser hur den egna gruppens arbete hänger ihop med en annan grupps, i stället för att optimera den egna delen och flytta problemet.",
      },
      {
        id: "X2",
        label: "Fungerande överlämning",
        lookFor: "Skapar en överlämning med vad, vem, när och en kvittens från den som tar emot.",
      },
      {
        id: "X3",
        label: "Kontakt där den saknas",
        lookFor:
          "Bygger en kontakt till den i den andra gruppen som har kunskapen, oavsett om det är den formella vägen eller inte.",
      },
    ],
  },
  F16: {
    id: "F16",
    label: "Fördela ledarskapet",
    goal: "Känner igen när någon annan är bättre placerad att leda, lämnar över mandat och stöd, och följer upp utan att ta tillbaka.",
    requiredCases: 3,
    requiredProv: 2,
    niva: "N14",
    steg: "D",
    criteria: [
      {
        id: "Y1",
        label: "Ser vem som är bäst placerad",
        lookFor:
          "Känner igen vem som har kunskapen, mandatet och förtroendet för uppgiften, och låter läget avgöra vem som leder vad.",
      },
      {
        id: "Y2",
        label: "Lämnar över på riktigt",
        lookFor:
          "Ger mandat, resurser och stöd på en bestämd tid, inte bara uppgiften, och säger var gränsen går.",
      },
      {
        id: "Y3",
        label: "Följer upp utan att ta tillbaka",
        lookFor: "Är tillgänglig och står bakom den som leder när det blir svårt, utan att ta över.",
      },
    ],
  },
};

/** Evidenskort: vad källan stödjer och vad som är manusantagande. Kopplade till kriterier och scener. */
export interface EvidenceCard {
  id: string;
  sources: string;
  register: number[];
  claim: string;
  limits: string;
  design: string;
  crits: string[];
}

export const evidence: EvidenceCard[] = [
  {
    id: "E01",
    sources: "Edmondson (1999); Frazier m.fl. (2017)",
    register: [22],
    claim: "Psykologisk trygghet rör upplevd säkerhet att ta mellanmänskliga risker i en grupp.",
    limits: "Stödjer temat i arbetslivet. Hur en enskild karaktär reagerar är ett fiktivt manusantagande.",
    design: "Det ska gå att föra fram en sakfråga utan att i onödan peka ut den som väckt den.",
    crits: ["F1.K3"],
  },
  {
    id: "E02",
    sources: "French och Raven; Emerson",
    register: [11, 12],
    claim: "Formell befogenhet, sakkunskap och beroenden är olika källor till inflytande.",
    limits: "Begreppsram, inte ett effektpåstående.",
    design: "Lin, Erik och Samira har var sin del: beslut, källdata och upptäckt.",
    crits: ["F1.K1"],
  },
  {
    id: "E03",
    sources: "Morrison (2014)",
    register: [21],
    claim: "Medarbetare väger upplevd nytta mot risk när de överväger att säga ifrån.",
    limits: "Översikt av fältstudier. Sambandet med en senare tystnad i spelet är ett manusantagande.",
    design: "Samiras andra signal kommer tidigt eller sent beroende på hur den första hanterades.",
    crits: ["F1.K3", "F2.R2"],
  },
  {
    id: "E04",
    sources: "Mayer, Davis och Schoorman (1995); Kim m.fl. (2004)",
    register: [51, 60],
    claim:
      "Förtroende bygger på förmåga, välvilja och integritet. Hur ett förtroendebrott besvaras påverkar reparationen.",
    limits: "Experimentella fynd om ursäkt och förnekelse. Överförs här till kollegiala vardagssituationer.",
    design: "Reparationen bedöms på konkret ansvar, lyssnande och en uppföljning som hålls.",
    crits: ["F2.R1", "F2.R2", "F2.R3"],
  },
  {
    id: "E05",
    sources: "Mislevy, Almond och Lukas (2004)",
    register: [100],
    claim:
      "En slutsats om kunnande behöver kopplas till observerbara handlingar i uppgifter som ger det underlaget.",
    limits:
      "Ramverk för provdesign. Godkändregeln (två fall, varav ett prov) är ett pilotförslag att kalibrera.",
    design: "Varje val registrerar vad spelaren visste. Provfallen byter personer, mandat och tid.",
    crits: [
      "F1.K1",
      "F1.K2",
      "F1.K3",
      "F2.R1",
      "F2.R2",
      "F2.R3",
      "F3.U1",
      "F3.U2",
      "F3.U3",
      "F4.H1",
      "F4.H2",
      "F4.H3",
    ],
  },
  {
    id: "E06",
    sources: "Rogers (innovationsspridning); Edmondson (psykologisk trygghet); Argyris och Schön",
    register: [90, 22, 82],
    claim:
      "Nya arbetssätt tas upp lättare när de är enkla, går att pröva och passar hur man redan arbetar. Att säga ifrån blir vanligare när det finns en känd och trygg väg att göra det.",
    limits:
      "Spridningsforskningen har varierande kvalitet, och enkel- och dubbelkretslärande är begrepp snarare än uppmätta effekter. Att delaktighet gör att en rutin följs är ett rimligt antagande i manuset.",
    design:
      "Rutinfallen belönar att undersöka mönstret, att forma ändringen med dem som ska använda den och att göra den enkel och uppföljd. Nästa skift visar följden.",
    crits: ["F3.U1", "F3.U2", "F3.U3"],
  },
  {
    id: "E07",
    sources:
      "Gollwitzer och Sheeran (genomförandeavsikter); Rogers (innovationsspridning); Argyris och Schön",
    register: [75, 90, 82],
    claim:
      "Konkreta planer för när och var något ska göras hålls oftare. Arbetssätt som passar hur folk redan arbetar och som går att justera tas upp lättare.",
    limits:
      "Att förbättringar glider tillbaka när de vilar på en person eller när nya inte introduceras är ett vanligt mönster i förändringsarbete, men registret har ännu ingen post som mäter det. I manuset är det ett antagande.",
    design:
      "Fallen om att få förbättringen att hålla belönar att följa upp med uppgifter och användare, att söka orsaken innan kraven skärps, och att lämna ägarskapet till någon på plats med en bestämd uppföljning.",
    crits: ["F4.H1", "F4.H2", "F4.H3"],
  },
  {
    id: "E08",
    sources: "Kelley (attribution); Morewedge m.fl. (2015); Weick (meningsskapande)",
    register: [37, 34],
    claim:
      "Vi förklarar gärna andras handlingar med egenskaper och motiv och underskattar omständigheterna. Träning med återkoppling kan minska det felet.",
    limits:
      "Attributionsforskningen är till stor del experimentell. Att ett träningsspel minskar felet visades i två experiment med studenter; hur väl det överförs till arbetslivet är oklart.",
    design:
      "Fallen på nivå 1 belönar att beskriva det som hänt, att kontrollera en annan förklaring och att ändra bilden när en ny uppgift kommer. Den vänliga tolkningen bedöms som en tolkning.",
    crits: ["F5.O1", "F5.O2", "F5.O3"],
  },
  {
    id: "E09",
    sources: "Stasser och Titus; Lu, Yuan och McLeod (2012); Clark och Brennan; Wegner",
    register: [31, 41, 45],
    claim:
      "Grupper diskuterar helst det alla redan vet, och unik information kommer sällan fram av sig själv. Förståelse i ett samtal byggs genom att man stämmer av.",
    limits:
      "Forskningen om dold information är mest gjord i laboratorier med tillrättalagda uppgifter. Att en ny och tyst person har den unika uppgiften är ett manusantagande.",
    design:
      "Fallen på nivå 2 belönar att fråga den som har uppgiften, att fråga öppet och att återge ett svar som kan betyda två saker.",
    crits: ["F6.J1", "F6.J2", "F6.J3"],
  },
  {
    id: "E10",
    sources: "French och Raven; Emerson; Katz och Kahn",
    register: [11, 12, 64],
    claim:
      "Formell befogenhet, kunskap och resurser är olika källor till inflytande och ligger ofta hos olika personer. Otydliga roller hänger ihop med sämre arbete och mer stress.",
    limits:
      "Maktbaserna och beroendeteorin är begreppsramar. Rollforskningen bygger på metaanalyser av enkätstudier.",
    design:
      "Fallen på nivå 3 belönar att gå till den som beslutar, att göra det som ligger i den egna rollen och att ge den som har kunskapen eller resursen en roll.",
    crits: ["F7.B1", "F7.B2", "F7.B3"],
  },
  {
    id: "E11",
    sources: "Tornau och Frese (2013); Thomas, Whitman och Viswesvaran (2010); Dutton och Ashford",
    register: [20],
    claim:
      "Personligt initiativ och att ta ansvar hänger i metaanalyser ihop med prestation. Hur en fråga förs fram påverkar om den tas upp.",
    limits:
      "Metaanalyserna bygger mest på korrelationer. Att ett avgränsat förslag tas emot bättre än ett stort är ett rimligt antagande i manuset.",
    design:
      "Fallen på nivå 4 belönar ett avgränsat förslag med tid och ägare, som den som beslutar kan säga ja, nej eller ändra till, och som svarar mot det underlaget visar att gruppen behöver.",
    crits: ["F8.T1", "F8.T2", "F8.T3"],
  },
  {
    id: "E12",
    sources: "Kluger och DeNisi (1996); Goffman; Kelley",
    register: [29, 37],
    claim:
      "Återkoppling förbättrar i genomsnitt prestationen, men försämrar den i drygt en tredjedel av fallen, särskilt när den riktas mot personen i stället för uppgiften.",
    limits:
      "Metaanalysen gäller mest uppgifter i experiment och arbetsliv, inte samtal mellan kollegor. Att ett enskilt forum är bättre är ett antagande om ansikte och status.",
    design:
      "Fallen på nivå 5 belönar att beskriva handlingen och följden, att säga vad som behöver ändras och fråga, och att välja ett enskilt forum först.",
    crits: ["F9.E1", "F9.E2", "F9.E3", "F9.E4"],
  },
  {
    id: "E13",
    sources: "Darley och Latané; Fischer m.fl. (2011); Clark och Brennan; Austin och Searle",
    register: [28, 41, 42],
    claim:
      "När många vet om ett problem tar var och en mindre ansvar för det. Förståelse i ett samtal byggs genom att man stämmer av.",
    limits:
      "Forskningen om ansvarsspridning gäller främst nödsituationer; överföringen till arbetsärenden är ett antagande.",
    design:
      "Fallen på nivå 6 belönar en namngiven ägare, en bestämd uppföljning och att stämma av vad som beslutats när det kan förstås på två sätt.",
    crits: ["F10.V1", "F10.V2", "F10.V3"],
  },
  {
    id: "E14",
    sources: "Lee m.fl. (2017); Rains (2013); Petty och Cacioppo",
    register: [17, 18, 19],
    claim:
      "Rationella argument och samråd hänger ihop med bättre utfall än påtryckning. Tryck och hot mot friheten väcker motstånd.",
    limits:
      "Metaanalyserna bygger på enkäter och experiment med varierande kvalitet. Hur en viss kollega reagerar är ett manusantagande.",
    design:
      "Fallen på nivå 7 belönar att ta reda på kollegans intresse först, att välja samråd framför att gå över huvudet och att lämna verkligt utrymme att säga nej.",
    crits: ["F11.P1", "F11.P2", "F11.P3"],
  },
  {
    id: "E15",
    sources:
      "Stasser och Titus; Lu, Yuan och McLeod (2012); Prentice och Miller; Deutsch och Gerard; Edmondson",
    register: [31, 27, 32, 22],
    claim:
      "Grupper diskuterar det alla redan vet, och tystnad döljer ofta tvivel som många delar. Det är svårare att säga emot när någon med status redan tagit ställning.",
    limits:
      "Forskningen om dold information och pluralistisk ignorans är mest gjord i laboratorier och med studenter. Hur en viss person i ett möte reagerar är ett manusantagande.",
    design:
      "Fallen på nivå 9 belönar att fråga dem som har var sin bit innan gruppen låser sig, att rikta frågan till den med lägst status och att få beslutet sagt av den som fattar det.",
    crits: ["F12.D1", "F12.D2", "F12.D3"],
  },
  {
    id: "E16",
    sources: "Deutsch; Colquitt m.fl.; Simon; Kahneman och Tversky",
    register: [53, 30, 33, 35],
    claim:
      "Beslut fattas med begränsad information och tid, och förluster väger tyngre än vinster. Hur rättvist ett beslut upplevs beror också på om skälen och kostnaderna sägs öppet.",
    limits:
      "Rättviseforskningen bygger mest på enkäter i arbetslivet; prospektteorin på experiment. Att en öppen avvägning tas emot bättre i just de här lägena är ett antagande.",
    design:
      "Fallen på nivå 10 belönar att namnge målen som krockar, att ta reda på vem som bär kostnaden utanför rummet och att säga vad som prioriteras bort.",
    crits: ["F13.M1", "F13.M2", "F13.M3"],
  },
  {
    id: "E17",
    sources: "Katz och Kahn; Hirschman; Dutton och Ashford; Demerouti och Bakker",
    register: [64, 25, 20, 84],
    claim:
      "Tydliga roller hänger ihop med bättre arbete och mindre stress. Att säga ifrån är ett val bland flera, och hur en fråga förs vidare påverkar om den tas emot.",
    limits:
      "Rollforskningen bygger på metaanalyser av enkätstudier. Att den formella vägen ofta räcker och skyddar både den som ber och den som säger nej är ett manusantagande.",
    design:
      "Fallen på nivå 12 belönar att känna igen mandatets gräns trots status och goda skäl, att välja den formella vägen när den räcker och att säga nej med ett alternativ.",
    crits: ["F14.G1", "F14.G2", "F14.G3"],
  },
  {
    id: "E18",
    sources:
      "Thompson; Ancona och Caldwell; Gittell; Granovetter; Burt; Leicht-Deobald m.fl. (2025); Starmer m.fl. (2014)",
    register: [49, 50, 48, 14, 15],
    claim:
      "Team som arbetar över sina gränser presterar bättre, och samordning bygger på relationer mellan grupper. Strukturerade överlämningar minskade fel i en studie på nio sjukhus.",
    limits:
      "Överlämningsstudien gäller vården, och gränsarbetet mäts mest i enkäter. Att en kvittens gör skillnad i en förening eller ett lager är ett antagande.",
    design:
      "Fallen på nivå 13 belönar att se skarven mellan grupperna, att bygga kontakt till den som har kunskapen, formell eller inte, och att lämna över med vad, vem, när och kvittens. Systerproven skiljer sig i vem som har kunskapen.",
    crits: ["F15.X1", "F15.X2", "F15.X3"],
  },
  {
    id: "E19",
    sources: "Pearce och Conger; Wang, Waldman och Zhang (2014); Bandura; Collins, Brown och Newman",
    register: [2, 72, 93],
    claim:
      "Delat ledarskap hänger i metaanalyser ihop med teamets prestation. Tilltro till den egna förmågan växer när man får lyckas med något svårt, med stöd.",
    limits:
      "Metaanalyserna bygger mest på enkäter. Att fördelningen ska bero på tid, insats och mandat är en tolkning i manuset.",
    design:
      "Fallen på nivå 14 belönar att låta läget avgöra vem som leder, att ge mandat och stöd och att stå bakom den som leder när det blir svårt. Systerproven skiljer sig i tid och mandat.",
    crits: ["F16.Y1", "F16.Y2", "F16.Y3"],
  },
];
