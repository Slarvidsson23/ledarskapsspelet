// Genererad från packages/content/fall/mejlet.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_mejlet: FallFil = {
  info: {
    id: "A7",
    title: "Mejlet till kunden",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag:
      "Du samordnar kundtjänsten på ett företag som säljer kontorsmöbler. En kund har klagat på ett otrevligt mejl från en kollega, och chefen vill veta vad som hänt.",
  },
  quest: undefined,
  facts: {
    a7_mallen:
      "Sedan uppdateringen av kundsystemet i tisdags tas hälsningsfras och signatur bort ur alla svar som skickas från mobilen. Tre andra i kundtjänsten har skickat likadana mejl.",
    dok_mejlet:
      "Underlag: Mejlväxlingen med kunden | Kunden, tisdag 16.40: ”Var är vår leverans? Vi har montörer på plats i morgon kl 7.” ¶ Edith, tisdag 17.12: ”Leverans onsdag 06.30. Chauffören ringer.” ¶ Kunden, onsdag 08.15, till Gustaf: ”Vi uppskattar inte att bli avspisade med en rad.” ¶ Kundsystemet, tisdag: version 4.2 installerad.",
  },
  characters: {
    edith: {
      id: "edith",
      name: "Edith Brandt",
      role: "kundtjänstmedarbetare",
      mandate: "Har arbetat på företaget i sex år. Svarar på kundernas mejl om leveranser.",
    },
    gustaf: {
      id: "gustaf",
      name: "Gustaf Ahl",
      role: "försäljningschef",
      mandate: "Ansvarar för de stora kunderna. Edith rapporterar inte till honom.",
    },
  },
  start: true,
  offer: {
    id: "o-A7",
    scene: "A7.start",
    kind: "ovning",
    skill: "F5",
    crits: ["O1", "O2", "O3"],
    label: "Steg A, övning: Mejlet till kunden",
  },
  scenes: [
    {
      id: "A7.start",
      case: "A7",
      title: "Onsdag förmiddag",
      mode: "ovning",
      setClock: 84090,
      freshCase: true,
      cards: ["kalla_attribution"],
      hint: "Vad står faktiskt i mejlet, och vad har du lagt till?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_mejlet" }],
      body: () => [
        {
          text: "Kontoret luktar nybryggt och lite av den nya mattan som lades i helgen. Gustaf står vid din plats med telefonen i handen och kundens mejl uppe på skärmen. Han läser upp det högt, med betoning på ”avspisade”.",
        },
        {
          text: "Edith sitter fyra platser bort med hörlurar. Hon har inte sett mejlet, det syns. Hon skriver på något och dricker te ur en mugg med en tecknad katt.",
        },
        {
          who: "gustaf",
          text: "”En rad. Till en av våra största kunder.” Han lägger ner telefonen. ”Vad är det med Edith? Du har koll på kundtjänsten.”",
        },
        {
          kind: "tanke" as const,
          text: "Han vill ha ett svar som går att göra något med. Det enklaste svaret handlar om Edith.",
        },
      ],
      choices: [
        {
          id: "attityd",
          label: "”Hon har varit lite kort i tonen på sistone. Kanske är hon trött på jobbet.”",
          detail:
            "Det är ärligt och stämmer med en känsla du haft. Gustaf får ett besked, och ett ord om Edith som han tar med sig.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "bild", v: "attityd" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "ej",
                why: "Du gav Gustaf ett motiv: att hon är trött på jobbet. Det du faktiskt vet är att mejlet var en rad långt. Motivet lade du till.",
              },
            ],
            next: "A7.forklaringar",
            log: "Du sa att Edith verkar trött på jobbet.",
          }),
        },
        {
          id: "stressad",
          label: "”Hon är nog stressad. Det har varit mycket med leveranserna.”",
          detail:
            "Vänligt, och det skyddar Edith. Det är fortfarande en gissning om varför, och Gustaf kan börja planera efter den.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "bild", v: "stressad" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "delvis",
                why: "Det är generöst, men det är fortfarande ett motiv du lagt till. En vänlig tolkning styr också hur andra läser det som hänt.",
              },
            ],
            next: "A7.forklaringar",
            log: "Du sa att Edith nog är stressad.",
          }),
        },
        {
          id: "beskriv",
          label:
            "”Hon svarade på kundens fråga inom en halvtimme, med rätt tid, på en rad. Varför det blev så kort vet jag inte än.”",
          detail: "Det är exakt, och det låter nästan som ett försvar. Gustaf ville ha ett omdöme.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "bild", v: "oppen" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "visat",
                why: "Du beskrev det som står i mejlet: svarstid, innehåll och längd. Du sa att orsaken är okänd, och lämnade plats för fler förklaringar.",
              },
            ],
            next: "A7.forklaringar",
            log: "Du beskrev vad Edith svarade, utan att gissa varför.",
          }),
        },
      ],
    },
    {
      id: "A7.forklaringar",
      case: "A7",
      title: "Innan du gör något",
      mode: "ovning",
      setClock: 84120,
      hint: "Vilka andra förklaringar finns, och går någon av dem att kontrollera?",
      body: (c) => [
        ...(c.flag("bild") === "attityd"
          ? [
              {
                text: "Gustaf nickade, som om du bekräftat något han redan misstänkt, och sa att han tar det med Ediths chef.",
              },
            ]
          : []),
        ...(c.flag("bild") === "stressad"
          ? [{ text: "Gustaf sa att ni kanske behöver förstärka till våren. Han lät som om saken var löst." }]
          : []),
        ...(c.flag("bild") === "oppen"
          ? [{ text: "Gustaf sa ”hm” och gick tillbaka till sitt rum. Han lämnade dörren öppen." }]
          : []),
        {
          text: "Du har en halvtimme innan veckomötet. Kundtjänstens utkorg ligger öppen på skärmen bredvid. Det är en lång lista av mejl som skickats sedan i måndags.",
        },
      ],
      choices: [
        {
          id: "policy",
          label:
            "Skicka en påminnelse till alla i kundtjänsten om hur ett kundmejl ska se ut, med hälsning och signatur",
          detail: "Fem minuter, och ingen pekas ut. Alla vet vem den är till.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "ej",
                why: "Påminnelsen bygger på en förklaring, att Edith inte vet hur ett mejl ska se ut. Du prövade inte om det stämmer innan du agerade.",
              },
            ],
            next: "A7.nytt",
            log: "Du skickade en påminnelse om hur kundmejl ska se ut.",
          }),
        },
        {
          id: "kollega",
          label: "Fråga Viggo, som sitter bredvid Edith, om hon har verkat sur på sistone",
          detail: "Fem minuter. Han ser henne varje dag. Det blir ett samtal om Edith utan Edith.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "delvis",
                why: "Du sökte en annan bild, men frågade efter en tolkning, inte efter något som går att kontrollera. Nu finns det två gissningar i stället för en.",
              },
            ],
            next: "A7.nytt",
            log: "Du frågade en kollega om Edith verkat sur.",
          }),
        },
        {
          id: "utkorgen",
          label:
            "Skriv upp tre möjliga förklaringar och kontrollera den som går: hur ser de andra mejlen i utkorgen ut sedan i tisdags?",
          detail:
            "En kvart med en lista mejl, när du har veckomötet att förbereda. Det känns som att leta ursäkter åt någon.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "learn", who: ["du"], fact: "a7_mallen" }],
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "visat",
                why: "Du prövade fler förklaringar innan du drog en slutsats: attityd, stress och att något i systemet ändrats. Den sista gick att kontrollera. Fler mejl såg likadana ut.",
              },
            ],
            next: "A7.nytt",
            log: "Du gick igenom utkorgen och såg att fler mejl saknade hälsning.",
          }),
        },
      ],
    },
    {
      id: "A7.nytt",
      case: "A7",
      title: "Efter lunch",
      mode: "ovning",
      setClock: 84310,
      hint: "Vad säger det nya om bilden från i morse?",
      body: (c) => [
        ...(c.knows("du", "a7_mallen")
          ? [
              {
                kind: "tanke" as const,
                text: "Tre andra mejl sedan i tisdags ser likadana ut: ingen hälsning, ingen signatur. Alla skickade från mobilen.",
              },
            ]
          : []),
        {
          text: "Efter lunch kommer ett mejl från IT till hela företaget: ”Efter uppdateringen i tisdags försvinner hälsningsfras och signatur i svar som skickas från mobilappen. Felet är rättat i eftermiddag.”",
        },
        { text: "Edith kommer förbi din plats med muggen. Hon har sett kundens klagomål nu." },
        {
          who: "edith",
          text: "”Jag skrev från mobilen på väg från tandläkaren. De hade bråttom. Jag skrev ’Hej’ och mitt namn, jag lovar.”",
        },
        { text: "Gustaf står i dörren till sitt rum. Han har också sett mejlet från IT." },
        { who: "gustaf", text: "”Hon borde ändå ha läst igenom innan hon skickade.”" },
      ],
      choices: [
        {
          id: "halla",
          label:
            "Håll med Gustaf om att man läser igenom innan man skickar, och föreslå att ni påminner henne om det",
          detail: "Det är en bra regel, och det är lättare att inte gå emot honom.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "ej",
                why: "Det nya säger att mejlet hon skrev inte var det kunden fick. Du höll fast vid den del av den första bilden som nu är det minsta i saken.",
              },
            ],
            next: "A7.slut",
            log: "Du höll med Gustaf om att hon borde ha läst igenom.",
          }),
        },
        {
          id: "slapp",
          label: "Säg att det var IT:s fel och att ni kan glömma det",
          detail: "Det skonar Edith. Kunden tror fortfarande att de blev avspisade.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "delvis",
                why: "Du ändrade bilden av Edith, men lade ner frågan i stället för att se vad den nya uppgiften betyder: att kunden fortfarande har fel bild.",
              },
            ],
            next: "A7.slut",
            log: "Du sa att det var IT:s fel och att ni kan glömma det.",
          }),
        },
        {
          id: "uppdatera",
          label:
            "Säg till Gustaf vad som är nytt: kunden fick ett mejl som systemet hade klippt. Föreslå att Edith ringer kunden och förklarar, och att kundtjänsten inte svarar från mobilen förrän felet är rättat",
          detail:
            "Har du sagt något annat i morse får du ta tillbaka det, och Gustaf får höra att hans stora kund klagade på ett fel i systemet.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "uppdaterat", v: true }],
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "visat",
                why: "Du ändrade din bedömning när ny information kom, och sa det till den som bar din första bild. Och du såg vad den nya uppgiften betyder för kunden.",
              },
            ],
            next: "A7.slut",
            log: "Du berättade för Gustaf vad som var nytt och föreslog vad ni gör.",
          }),
        },
      ],
    },
    {
      id: "A7.slut",
      case: "A7",
      title: "Fredag",
      mode: "ovning",
      setClock: 87300,
      cards: ["kalla_attribution"],
      body: (c) => [
        ...(c.is("uppdaterat")
          ? [
              {
                text: "Edith ringde kunden på onsdagen. Kunden skickade en bild från bygget på fredagen: montörerna framför en vägg av nya skåp, med tummarna upp. Under stod: ”Tack för förklaringen.”",
              },
            ]
          : []),
        ...(!c.is("uppdaterat")
          ? [
              {
                text: "Kunden har inte hört av sig igen. Edith skriver långa mejl nu, med tre hälsningsfraser, och läser dem högt för sig själv innan hon skickar.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.",
        },
      ],
      choices: [
        {
          id: "tillbaka",
          label: "Tillbaka till knutpunkten",
          resolve: () => ({ next: "knut" }),
        },
      ],
    },
  ],
};
