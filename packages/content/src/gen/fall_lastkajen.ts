// Genererad från packages/content/fall/lastkajen.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_lastkajen: FallFil = {
  info: {
    id: "D1",
    title: "Lastkajen",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag:
      "Du leder plockgruppen på ett lager. Transportavdelningen klagar på sena avgångar, och din grupp har nyss fått en bonus för sin plocktakt.",
  },
  quest: undefined,
  facts: {
    d1_skarv:
      "Var tredje försenad avgång de senaste sex veckorna började med att pallar från plock stod på fel port eller saknade sista etiketten. Plock blev snabbare samma veckor.",
    d1_lisen:
      "Lisen säger att transport har bett om en sak i två år: att få veta klockan 15 vilka pallar som inte hinner bli klara, så att de kan planera om bilarna.",
    dok_d1_vecka:
      "Underlag: Veckorapporten, vecka 38 | Plock: 412 rader i timmen, nytt rekord. Bonus utfaller. ¶ Transport: 14 försenade avgångar, mot 5 i våras. ¶ Kommentar från transport: ”Pallar på fel port igen.” ¶ Kontakt mellan avdelningarna: chefsmötet varannan måndag.",
  },
  characters: {
    torbjorn: {
      id: "torbjorn",
      name: "Torbjörn Ekman",
      role: "lagerchef",
      mandate: "Din chef. Satte bonusen för plocktakt i våras.",
    },
    lisen: {
      id: "lisen",
      name: "Lisen Dahl",
      role: "transportledare",
      mandate:
        "Planerar avgångarna från lastkajen. Sitter i transportavdelningens hus på andra sidan gården.",
    },
  },
  start: false,
  offer: {
    id: "o-D1",
    scene: "D1.start",
    kind: "ovning",
    skill: "F15",
    crits: ["X1", "X2", "X3"],
    label: "Steg D, övning: Lastkajen",
  },
  scenes: [
    {
      id: "D1.start",
      case: "D1",
      title: "Rekordveckan",
      mode: "ovning",
      setClock: 379620,
      freshCase: true,
      cards: ["kalla_samordna"],
      hint: "Var börjar de försenade avgångarna?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_d1_vecka" }],
      body: () => [
        {
          text: "Det är tårta i fikarummet. Någon har skrivit 412 med grädde, och siffran har börjat rinna åt höger. Torbjörn håller ett kort tal om att plock aldrig har varit snabbare.",
        },
        {
          text: "Genom fönstret syns lastkajen. Två pallar står vid port fyra med transportens lapp på: ”Fel port. Igen.” Det har stått där sedan lunch.",
        },
        { text: "Torbjörn klappar dig på axeln på väg ut." },
        { who: "torbjorn", text: "”Transport gnäller. Det gör de alltid. Fortsätt så här.”" },
      ],
      choices: [
        {
          id: "takt",
          label:
            "Fortsätt med det som ger resultat: håll uppe plocktakten och be gruppen vara noga med portarna",
          detail: "Gruppen är stolt, och bonusen är förtjänt. En påminnelse om portarna kostar ingenting.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "ej",
                why: "Du optimerar den egna gruppens siffra. Rapporten visar att transportens förseningar ökade samma veckor som plock blev snabbare, och det säger något om skarven mellan er.",
              },
            ],
            next: "D1.kontakt",
            log: "Du höll uppe takten och påminde om portarna.",
          }),
        },
        {
          id: "transport",
          label: "Säg till Torbjörn att transport borde ta upp sina problem på chefsmötet",
          detail: "Det är den formella vägen, och den finns. Nästa chefsmöte är om tio dagar.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "delvis",
                why: "Du ser att det finns ett problem mellan avdelningarna, men lägger det hos transport. Att det kan börja hos er står inte med.",
              },
            ],
            next: "D1.kontakt",
            log: "Du sa att transport borde ta upp det på chefsmötet.",
          }),
        },
        {
          id: "monster",
          label: "Gå igenom sex veckors förseningar mot era egna plocklistor: var börjar de?",
          detail:
            "En eftermiddag som du inte får betalt för i bonusen. Om du hittar något gör det tårtan mindre söt.",
          minutes: 180,
          resolve: () => ({
            minutes: 180,
            effects: [
              { t: "learn", who: ["du"], fact: "d1_skarv" },
              { t: "set", k: "skarv", v: true },
            ],
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "visat",
                why: "Du såg hur er snabbare plock hänger ihop med transportens förseningar: var tredje började vid er. Det syns bara när båda gruppernas siffror läggs bredvid varandra.",
              },
            ],
            next: "D1.kontakt",
            log: "Du jämförde förseningarna med plocklistorna.",
          }),
        },
      ],
    },
    {
      id: "D1.kontakt",
      case: "D1",
      title: "Andra sidan gården",
      mode: "ovning",
      setClock: 383580,
      hint: "Vem på transport vet vad de behöver från er?",
      body: (c) => [
        ...(c.is("skarv")
          ? [
              {
                kind: "tanke" as const,
                text: "Var tredje försening började med en pall från plock. Ingen på plock har pratat med någon på transport på ett år.",
              },
            ]
          : []),
        {
          text: "Transportavdelningen ligger i ett eget hus på andra sidan gården. Du har varit där en gång, på en julfest. Det är Lisen som planerar avgångarna; du vet hur hon ser ut, men ni har aldrig pratat.",
        },
      ],
      choices: [
        {
          id: "torbjorn",
          label: "Be Torbjörn ta det med transportchefen på chefsmötet",
          detail:
            "Det är den väg som finns, och cheferna har mandatet. Det tar tio dagar, och ingen av dem planerar bilarna.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "delvis",
                why: "Vägen finns och är rimlig, men den går förbi den som har informationen. Det Lisen vet kommer fram i andra hand, om alls.",
              },
            ],
            next: "D1.overlamning",
            log: "Du bad Torbjörn ta det på chefsmötet.",
          }),
        },
        {
          id: "egen",
          label: "Ta upp det med din egen grupp och be dem hitta en lösning",
          detail: "Det är er sak, och gruppen kan sina listor. Ni vet inte vad transport behöver.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "ej",
                why: "Du stannar i den egna kretsen. Det som behövs för att laga skarven finns hos transport, och ingen frågar dem.",
              },
            ],
            next: "D1.overlamning",
            log: "Du bad din egen grupp hitta en lösning.",
          }),
        },
        {
          id: "lisen",
          label: "Gå över gården till Lisen och fråga vad transport behöver från plock",
          detail:
            "En halvtimme, och du kommer till ett hus där ni har ett rykte. Hon kan börja med att räkna upp allt plock har gjort fel.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "learn", who: ["du"], fact: "d1_lisen" },
              { t: "set", k: "lisen", v: true },
            ],
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "visat",
                why: "Du byggde en kontakt där den saknades, till den som har informationen och planerar det din grupp påverkar.",
              },
            ],
            next: "D1.overlamning",
            log: "Du gick till Lisen och frågade vad transport behöver.",
          }),
        },
      ],
    },
    {
      id: "D1.overlamning",
      case: "D1",
      title: "Klockan tre",
      mode: "ovning",
      setClock: 386760,
      hint: "Hur vet ni att den andra sidan tagit emot det?",
      body: (c) => [
        ...(c.is("lisen")
          ? [
              {
                text: "Lisen sa en sak, efter att ha räknat upp allt annat: att få veta klockan tre vilka pallar som inte hinner bli klara. Hon har bett om det i två år. Ingen på plock visste.",
              },
            ]
          : []),
        ...(!c.is("lisen")
          ? [
              {
                text: "Transport har satt upp en ny lapp vid port fyra: ”Säg till i tid!!” Ingen vet vad i tid betyder.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "mejl",
          label: "Skicka ett mejl till transport varje eftermiddag med de pallar som är sena",
          detail:
            "Fem minuter om dagen, och allt blir skriftligt. Det går till en gemensam brevlåda som flera läser, eller ingen.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "ej",
                why: "Mejlet lämnar över utan att ni vet om det togs emot. Den som planerar bilarna kan ha gått för dagen.",
              },
            ],
            next: "D1.slut",
            log: "Du började mejla sena pallar till transport.",
          }),
        },
        {
          id: "fil",
          label:
            "Lägg upp en gemensam fil för sena pallar. Klockan 15.00 varje dag markerar Lisen eller hennes ersättare raderna som lästa, och plock ringer om ingen har markerat.",
          detail:
            "Alltid aktuell, och ingen behöver vänta på ett samtal. Kvittensen finns i filen, och telefonen är reserven.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "set", k: "kvittens", v: true },
              { t: "set", k: "d1_fil", v: true },
            ],
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "visat",
                why: "Överlämningen har vad, vem och när, och en kvittens i filen. Uteblir den ringer plock. Båda sidor vet att den tagits emot, och en ersättare finns.",
              },
            ],
            next: "D1.slut",
            log: "Du lade upp en gemensam fil med en tid och en kvittens.",
          }),
        },
        {
          id: "tre",
          label:
            "Klockan 15.00 varje dag ringer plocks lagledare Lisen eller hennes ersättare och läser upp sena pallar. Lisen säger ”uppfattat”, och det skrivs i loggen.",
          detail:
            "Fem minuter om dagen för två personer, och plocks lagledare får ett samtal som ingen bett om. Det låter byråkratiskt.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "kvittens", v: true }],
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "visat",
                why: "Överlämningen har vad, vem, när och en kvittens. Båda sidor vet att den tagits emot, och en ersättare finns.",
              },
            ],
            next: "D1.slut",
            log: "Du ordnade ett samtal klockan tre med kvittens.",
          }),
        },
      ],
    },
    {
      id: "D1.slut",
      case: "D1",
      title: "Sex veckor senare",
      mode: "ovning",
      setClock: 450180,
      cards: ["kalla_samordna"],
      body: (c) => [
        ...(c.is("kvittens") && c.is("lisen")
          ? [
              {
                text: "Plock gör 396 rader i timmen, och bonusen utfaller inte. Transport har fyra försenade avgångar på sex veckor. Lisen har skickat en låda kanelbullar över gården, med en lapp: ”15.00. Uppfattat.”",
              },
            ]
          : []),
        ...(c.is("kvittens") && !c.is("lisen") && !c.is("d1_fil")
          ? [
              {
                text: "Samtalet klockan tre görs varje dag. Lisen säger ”uppfattat”, men frågar en dag varför ni aldrig sagt vad som är klart.",
              },
            ]
          : []),
        ...(c.is("kvittens") && !c.is("lisen") && c.is("d1_fil")
          ? [
              {
                text: "Filen fylls i varje dag, och Lisen markerar raderna klockan tre. En dag skriver hon en kommentar: varför står det aldrig vad som är klart?",
              },
            ]
          : []),
        ...(!c.is("kvittens")
          ? [
              {
                text: "Plock slår ett nytt rekord, 421 rader i timmen. Transport har sexton försenade avgångar. På chefsmötet blir det en lång punkt.",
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
