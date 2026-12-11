// Genererad från packages/content/fall/nivagrupperna.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_nivagrupperna: FallFil = {
  info: {
    id: "I1",
    title: "Nivågrupperna",
    arena: "idrott",
    ansvar: "samordnare",
    uppdrag: "Du är lagledare, ideellt. Henrik äger listorna. De går ut till föräldrarna söndag klockan 18.",
  },
  quest: undefined,
  facts: {
    i1_lofte_mira:
      "Du lovade Mira i torsdags att ringa i fredags om Alva får vara med i cupen. Du ringde inte.",
    i1_listorna:
      "Nivågrupperna bygger på testdagen den 2 november. Alva, Elias och Noor var sjuka då och hamnade i grupp 3.",
    i1_utskick: "Henrik skickar listorna till alla föräldrar i morgon, söndag klockan 18.00.",
    i1_vet_inte: "Ni vet inte om fler barn saknade resultat från testdagen.",
    i1_jonna_orolig: "Jonna vill inte att det ska se ut som att hon sågar Henrik, som var hennes tränare.",
    i1_jonna_vill: "Jonna vill att ni säger att ni såg det tillsammans.",
    i1_alva_hort: "Alva har hört av en kompis att hon hamnat i ”sämsta gruppen”.",
    i1_mira_chef: "Mira har bokat ledigt för cupen och måste ge sin chef besked i dag.",
    i1_dok:
      "Underlag: Kvarnbacka IF, roller i laget | Huvudtränare (Henrik): träningsupplägg, nivågrupper och laguttagning. ¶ Lagledare (du): kontakten med föräldrarna, kallelser och anmälningar till cuper. ¶ Ungdomsledare (Jonna): stationer och uppvärmning. ¶ Föräldramöte: måndag 19.00 i klubbstugan.",
  },
  characters: {
    jonna: {
      id: "jonna",
      name: "Jonna Ek",
      role: "assisterande tränare, 19 år",
      mandate:
        "Har spelat i klubben sedan hon var sju. Henrik var hennes tränare i sex år. Inget mandat över listorna.",
    },
    henrik: {
      id: "henrik",
      name: "Henrik Ahlgren",
      role: "sportansvarig i styrelsen",
      mandate:
        "Gjorde nivågrupperna och skickar ut dem till föräldrarna. Kan ändra listorna och flytta utskicket.",
    },
    mira: {
      id: "mira",
      name: "Mira Saleh",
      role: "förälder till Alva i laget",
      mandate:
        "Väntar på besked om cupen nästa helg. Har inget med listorna att göra, men Alva står på en av dem.",
    },
    alva: {
      id: "alva",
      name: "Alva Saleh",
      role: "spelare i laget, 12 år",
      mandate: "Miras dotter. Brukar vara först på plan.",
    },
  },
  start: false,
  offer: {
    id: "o-I1",
    scene: "I1.morgon",
    kind: "kapitel",
    skill: "",
    crits: [],
    label: "Nytt kapitel: Nivågrupperna",
    why: "Ett nytt sammanhang. Du är lagledare i en idrottsförening och ska genomföra ett beslut som någon annan har fattat. Diplomen kräver att förmågan visas i mer än en arena.",
  },
  scenes: [
    {
      id: "I1.morgon",
      case: "I1",
      title: "Lördag morgon",
      mode: "ovning",
      setClock: 7660,
      freshCase: true,
      reflect: "Hur märks det i resten av dagen att morgonen började så här?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "i1_dok" }],
      body: () => [
        {
          text: "Du har sovit fyra timmar. Den yngsta hade feber i natt och somnade till slut i din säng, på tvären, med fötterna mot din rygg. Kaffet tog slut i går, och du hittar bara ett paket koffeinfritt längst in i skafferiet, med ett bäst före-datum från i våras.",
        },
        { text: "Telefonen ligger på köksbänken med skärmen uppåt. Den har plingat sedan sju." },
        {
          kind: "notis" as const,
          text: "Mira, 07.21: ”Hej! Du skulle höra av dig i går om Alva får vara med i cupen nästa helg?”",
        },
        { kind: "tanke" as const, text: "Du lovade att ringa i fredags. Det gjorde du inte." },
        {
          kind: "notis" as const,
          text: "Jonna, 07.32: ”Har du sett listorna Henrik skickade till oss tränare? Alva, Elias och Noor ligger i grupp 3. De var ju sjuka på testdagen. Ska vi säga något?”",
        },
        {
          text: "Träningen börjar 10.00. Du är lagledare för flickor och pojkar födda 2014 i Kvarnbacka IF, på ideell basis, sedan tre år. Det började med att någon behövde köra till en bortamatch, och nu är det du som har nyckeln till bollförrådet.",
        },
      ],
      choices: [
        {
          id: "bada",
          label: "Svara båda kort: Mira att ni pratar på träningen, Jonna att ni tar det efteråt",
          detail:
            "Fem minuter innan du ens har druckit kaffe. Båda vet att du har sett det, och då förväntar de sig att du har en plan.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "set", k: "i1_svarat_mira", v: true },
              { t: "set", k: "i1_svarat_jonna", v: true },
              { t: "learn", who: ["du"], fact: "i1_lofte_mira" },
              { t: "learn", who: ["du"], fact: "i1_listorna" },
            ],
            next: "I1.traning",
            log: "Du svarade Mira och Jonna att ni pratar på träningen.",
          }),
        },
        {
          id: "jonna",
          label: "Svara bara Jonna: ”Bra sett. Vi tar det efter träningen.”",
          detail:
            "Jonna får svar direkt och vet att hon inte är ensam med det. Mira träffar du ju om tre timmar ändå.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "set", k: "i1_svarat_jonna", v: true },
              { t: "learn", who: ["du"], fact: "i1_lofte_mira" },
              { t: "learn", who: ["du"], fact: "i1_listorna" },
            ],
            next: "I1.traning",
            log: "Du svarade Jonna men inte Mira.",
          }),
        },
        {
          id: "vanta",
          label: "Lägg undan telefonen tills du är mer vaken",
          detail:
            "Du svarar bättre om en timme, när barnet har ätit och du har tänkt klart. Det mesta som skrivs klockan sju kan vänta.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "i1_lofte_mira" },
              { t: "learn", who: ["du"], fact: "i1_listorna" },
            ],
            next: "I1.traning",
            log: "Du lade undan telefonen.",
          }),
        },
      ],
    },
    {
      id: "I1.traning",
      case: "I1",
      title: "Träningen",
      mode: "ovning",
      setClock: 7815,
      reflect: "Vad såg du hos Alva, och vad fick dig att göra som du gjorde?",
      body: (c) => [
        {
          text: "Femton barn på konstgräset. Det är fem grader och blåsigt, och flera har glömt mössa. Gummigranulatet fastnar i strumpor och skor och kommer att hamna i alla tvättmaskiner i kväll.",
        },
        {
          text: "Alva kom tio minuter sent. Hon sitter på bollen vid sidlinjen medan de andra värmer upp, med huvan uppe och händerna i ärmarna.",
        },
        {
          text: "Mira står vid staketet med armarna i kors. Hon har en termos med sig men dricker inte ur den.",
        },
        ...(!c.is("i1_svarat_jonna")
          ? [{ text: "Jonna tittar på dig flera gånger. Hon har inte fått något svar." }]
          : []),
        { kind: "tanke" as const, text: "Alva brukar vara först på plan." },
      ],
      choices: [
        {
          id: "fraga",
          label: "Gå fram till Alva i pausen, när ingen annan är nära, och fråga hur hon har det",
          detail:
            "Hon kan vilja vara ifred, och de andra ser att du går dit. Femton barn står utan uppsikt i två minuter.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "i1_alva_hort" },
              { t: "set", k: "i1_alva_fragad", v: true },
            ],
            next: "I1.alva",
            log: "Du frågade Alva i pausen hur hon har det.",
          }),
        },
        {
          id: "lat",
          label: "Låt henne vara. Hon är nog bara trött i dag.",
          detail:
            "Hon slipper uppmärksamheten, och tolvåringar har dåliga dagar. Det kan gå över om hon får vara ifred en stund.",
          resolve: () => ({ next: "I1.mira", log: "Du lät Alva vara." }),
        },
        {
          id: "skarp",
          label: "Ropa att alla ska vara med på uppvärmningen nu, Alva också",
          detail:
            "Träningen kommer igång, och ingen får särbehandling. Ibland är det skönt att bara bli ropad på som alla andra.",
          resolve: () => ({
            effects: [
              { t: "set", k: "i1_alva_skarp", v: true },
              {
                t: "log",
                text: "Alva reser sig utan att titta upp och springer sist i ledet resten av passet.",
              },
            ],
            next: "I1.mira",
            log: "Du ropade att Alva skulle vara med på uppvärmningen.",
          }),
        },
      ],
    },
    {
      id: "I1.alva",
      case: "I1",
      title: "Vid sidlinjen",
      mode: "ovning",
      body: () => [
        {
          text: "Ni står vid målet, där vinden tar orden. Alva drar en tå genom granulatet så att det bildas en liten fåra. Hon tittar ner i den.",
        },
        { who: "alva", text: "”Ebba sa att jag är i sämsta gruppen. Att det står så på en lista.”" },
        { kind: "tanke" as const, text: "Listorna har inte ens skickats ut än. Någon har redan sett dem." },
      ],
      choices: [
        {
          id: "tack",
          label: "Säg att du är glad att hon sa det, och att du ska ta reda på hur det ligger till",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            next: "I1.mira",
            log: "Du tackade Alva och sa att du ska ta reda på det.",
          }),
        },
      ],
    },
    {
      id: "I1.mira",
      case: "I1",
      title: "Efter träningen",
      mode: "ovning",
      setClock: 7890,
      cards: ["kalla_reparation"],
      hint: "Vad gjorde du, och vad gjorde du inte? Börja där.",
      body: (c) => [
        {
          text: "Barnen plockar ihop konerna, utom de två som alltid ska ta den sista bollen till tvåmålsspel. Föräldrar står i små grupper vid grinden och pratar om något annat. Mira kommer fram med termosen fortfarande oöppnad.",
        },
        ...(c.is("i1_svarat_mira")
          ? [{ who: "mira", text: "”Tack för att du svarade i morse i alla fall.”" }]
          : []),
        ...(!c.is("i1_svarat_mira") ? [{ who: "mira", text: "”Jag skrev till dig i morse.”" }] : []),
      ],
      choices: [
        {
          id: "namnge",
          label:
            "”Jag lovade att ringa dig i fredags om cupen, och det gjorde jag inte. Det var fel av mig.”",
          detail:
            "Rakt, och det blir större än det var. Andra föräldrar står och plockar koner två meter bort.",
          resolve: () => ({
            effects: [
              { t: "trust", who: "mira", d: 1 },
              { t: "set", k: "i1_namngav", v: true },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "visat",
                why: "Du sa vad du lovat och att du inte höll det, utan att lägga till varför. Mira behövde inte själv påpeka det.",
              },
            ],
            next: "I1.mira2",
            log: "Du sa att du lovat att ringa och inte gjorde det.",
          }),
        },
        {
          id: "forlat",
          label: "”Förlåt om du fick vänta.”",
          detail: "En ursäkt, utan att göra det större än det är. Det var ett telefonsamtal, inte ett svek.",
          resolve: () => ({
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "delvis",
                why: "Ursäkten är vänlig men handlar om att Mira väntade, inte om att du lovade något och inte höll det.",
              },
            ],
            next: "I1.mira2",
            log: "Du bad om ursäkt för att Mira fick vänta.",
          }),
        },
        {
          id: "vecka",
          label:
            "”Det har varit en galen vecka, och jag hann helt enkelt inte. Det är inte så jag vill ha det.”",
          detail: "Sant. Mira har också barn och vet hur en vecka kan bli.",
          resolve: () => ({
            effects: [{ t: "trust", who: "mira", d: -1 }],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "ej",
                why: "Det kan vara sant, men förklaringen kom i stället för ansvaret. Mira fick höra varför, inte att du såg vad du gjort.",
              },
            ],
            next: "I1.mira2",
            log: "Du sa att veckan varit galen och att du inte hann.",
          }),
        },
      ],
    },
    {
      id: "I1.mira2",
      case: "I1",
      title: "Vad väntan ställde till med",
      mode: "ovning",
      body: (c) => [
        ...(c.is("i1_namngav")
          ? [{ text: "Mira nickar. Hon släpper armarna, för första gången sedan träningen började." }]
          : []),
        ...(!c.is("i1_namngav") ? [{ text: "Mira väntar på vad du ska säga sedan." }] : []),
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga vad det har ställt till med att hon inte fick besked, och vänta på svaret",
          detail:
            "Det kan ta en stund, och hon är fortfarande arg. Det kan också bli en lista över allt klubben gjort fel i år.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "i1_mira_chef" },
              { t: "trust", who: "mira", d: 1 },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "visat",
                why: "Du frågade efter följden innan du gick till lösningen. Det var då du fick veta att hon måste ge sin chef besked i dag.",
              },
            ],
            next: "I1.mira3",
            log: "Du frågade vad det ställt till med.",
          }),
        },
        {
          id: "svar",
          label: "Gå direkt till svaret: Alva får vara med i cupen",
          detail:
            "Hon får det hon kom för, på en gång, och ni slipper stå och älta en fredag som har passerat.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "delvis",
                why: "Beskedet var det Mira behövde, men hon fick inte berätta vad väntan har kostat. Därför vet du inte vad mer som brådskar för henne.",
              },
            ],
            next: "I1.mira3",
            log: "Du sa direkt att Alva får vara med.",
          }),
        },
        {
          id: "nar",
          label: "Fråga när hon behöver beskedet senast, och säg att du ordnar det",
          detail: "Praktiskt. Du tar ansvar för nästa steg och ger henne något att planera efter.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "learn", who: ["du"], fact: "i1_mira_chef" }],
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "delvis",
                why: "Du frågade efter det praktiska och fick veta tidsgränsen. Men inte vad väntan har kostat henne, och det var det hon behövde få säga.",
              },
            ],
            next: "I1.mira3",
            log: "Du frågade när Mira behöver beskedet.",
          }),
        },
      ],
    },
    {
      id: "I1.mira3",
      case: "I1",
      title: "Vad som händer nu",
      mode: "ovning",
      cards: ["kalla_konkreta_planer"],
      body: (c) => [
        ...(c.knows("du", "i1_mira_chef")
          ? [
              {
                who: "mira",
                text: "”Jag måste säga till min chef i dag om jag tar ledigt fredag eftermiddag. Så jag behöver veta när de spelar.”",
              },
            ]
          : []),
        ...(!c.knows("du", "i1_mira_chef")
          ? [{ who: "mira", text: "”Okej, bra. Vet du när de spelar?”" }]
          : []),
        { kind: "tanke" as const, text: "Spelschemat ligger i en mejl du inte har öppnat än." },
      ],
      choices: [
        {
          id: "ikvall",
          label: "Lova att skicka tider och samlingsplats senast i kväll klockan 20",
          detail:
            "Konkret, och det är ett nytt löfte en lördag när du redan har missat ett. Kvällen är full av ett febrigt barn.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "i1_lofte_ikvall", v: true }],
            next: "I1.jonna",
            log: "Du lovade Mira tider och samlingsplats senast klockan 20 i kväll.",
          }),
        },
        {
          id: "mandag_vet",
          label: "Säg att alla får tiderna på föräldramötet på måndag",
          detail:
            "Alla får samma information samtidigt, ingen får särbehandling, och du slipper ett extra mejl.",
          when: (c) => c.knows("du", "i1_mira_chef"),
          resolve: () => ({
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "ej",
                why: "Du visste att Mira måste ge sin chef besked i dag. En tid på måndag går inte att hålla så att den hjälper henne.",
              },
            ],
            next: "I1.jonna",
            log: "Du sa att tiderna kommer på föräldramötet på måndag.",
          }),
        },
        {
          id: "mandag",
          label: "Säg att alla får tiderna på föräldramötet på måndag",
          detail:
            "Alla får samma information samtidigt, ingen får särbehandling, och du slipper ett extra mejl.",
          when: (c) => !c.knows("du", "i1_mira_chef"),
          resolve: () => ({
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "delvis",
                why: "Måndag är en tid som går att hålla, och du kände inte till att Mira behövde besked i dag. Men du frågade inte heller vad hon behövde.",
              },
            ],
            next: "I1.jonna",
            log: "Du sa att tiderna kommer på föräldramötet på måndag.",
          }),
        },
        {
          id: "snart_vet",
          label: "Säg att du skickar tiderna så fort du hunnit läsa spelschemat",
          detail: "Ärligt: du har inte öppnat mejlet, och du lovar inte något du inte vet att du kan hålla.",
          minutes: 1,
          when: (c) => c.knows("du", "i1_mira_chef"),
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "ej",
                why: "Mira sa att hon måste ge sin chef besked i dag. ”Så fort jag hunnit” säger inte om det blir i dag, så hon kan inte planera efter det.",
              },
            ],
            next: "I1.jonna",
            log: "Du sa att du skickar tiderna så fort du hunnit läsa schemat.",
          }),
        },
        {
          id: "snart",
          label: "Säg att du skickar tiderna så fort du hunnit läsa spelschemat",
          detail: "Ärligt: du har inte öppnat mejlet, och du lovar inte något du inte vet att du kan hålla.",
          minutes: 1,
          when: (c) => !c.knows("du", "i1_mira_chef"),
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "delvis",
                why: "Du lovar att återkomma, men utan en tid. Mira vet inte när hon kan räkna med svaret, och du frågade inte när hon behöver det.",
              },
            ],
            next: "I1.jonna",
            log: "Du sa att du skickar tiderna så fort du hunnit läsa schemat.",
          }),
        },
      ],
    },
    {
      id: "I1.jonna",
      case: "I1",
      title: "Jonna och listorna",
      mode: "ovning",
      setClock: 7920,
      cards: ["kalla_trygghet"],
      hint: "Vem kan ändra listorna, och när är det för sent?",
      body: (c) => [
        {
          text: "Ni sätter er i klubbstugan. Det luktar kaffe som stått på värmeplattan sedan i morse och blöta skor från omklädningsrummet. På väggen hänger ett lagfoto från 2009 där Henrik står längst till vänster, med samma mustasch som i dag.",
        },
        { text: "Jonna har listorna i telefonen. Hon zoomar in med två fingrar och vänder skärmen mot dig." },
        {
          who: "jonna",
          text: "”Alva, Elias och Noor var sjuka den andra november. De fick inget resultat, så de hamnade längst ner.”",
        },
        ...(c.is("i1_alva_fragad")
          ? [{ kind: "tanke" as const, text: "Och Alva har redan hört om det." }]
          : []),
        {
          kind: "notis" as const,
          text: "Henrik i tränarnas chatt: ”Listorna går ut till föräldrarna i morgon kl 18. Hör av er om något är oklart.”",
        },
        ...(c.is("i1_jonna_fragad")
          ? [
              {
                who: "jonna",
                text: "”Säg gärna att vi såg det tillsammans. Men inte att det var jag som hittade det. Henrik var min tränare i sex år.”",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "fraga_jonna",
          label: "Fråga Jonna hur hon vill att det här förs fram",
          detail:
            "Tre minuter, och Henrik skickar listorna om tjugofyra timmar. Hon är nitton och kanske inte vill behöva ta ställning.",
          minutes: 3,
          when: (c) => !c.is("i1_jonna_fragad"),
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "set", k: "i1_jonna_fragad", v: true },
              { t: "learn", who: ["du"], fact: "i1_jonna_orolig" },
              { t: "learn", who: ["du"], fact: "i1_jonna_vill" },
            ],
            next: "I1.jonna",
            log: "Du frågade Jonna hur hon vill att det förs fram.",
          }),
        },
        {
          id: "ring",
          label: "Ring Henrik i eftermiddag, före utskicket",
          detail:
            "Ett samtal på lördagseftermiddagen, om listor han gjort själv. Han har lagt hela höstens kvällar på testerna.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "i1_utskick" },
              { t: "learn", who: ["du"], fact: "i1_vet_inte" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Henrik gjorde listorna och kan både ändra dem och flytta utskicket. Du gick till den som kan agera, i stället för till dem som bara kan ha åsikter.",
              },
            ],
            next: "I1.samtal",
            log: "Du bestämde dig för att ringa Henrik i eftermiddag.",
          }),
        },
        {
          id: "chatt",
          label: "Skriv i tränarnas chatt, där Henrik också är med",
          detail:
            "Snabbt och öppet, utan att någon pratar bakom Henriks rygg. Alla tränare ser det, också de som har barn i grupp 3.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "set", k: "i1_namn", v: "chatt" },
              { t: "log", text: "Två andra tränare svarar med tummen upp. Henrik svarar inte." },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Henrik läser chatten och kan ändra listorna.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det kommer fram före utskicket, men i en tråd med alla tränare blir det en kommentar, inte en fråga om att vänta tills det är kollat.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Jonnas iakttagelse blir synlig för alla tränare, i en tråd där Henrik kan känna sig ifrågasatt inför sina kollegor. Det var precis det Jonna var rädd för.",
              },
            ],
            next: "I1.kvall",
            log: "Du skrev om listorna i tränarnas chatt.",
          }),
        },
        {
          id: "mote",
          label: "Ta upp det på föräldramötet på måndag, när alla är där",
          detail:
            "Alla föräldrar är där och kan ställa frågor direkt, och du hinner kolla fler listor först. Ingen behöver störas en lördag.",
          resolve: () => ({
            effects: [{ t: "set", k: "i1_namn", v: "mote" }],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Henrik är med på föräldramötet, men där kan han inte ändra något utan att alla redan har sett listorna.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Listorna går ut i morgon klockan 18. På måndag har Alva, Elias och Noor redan läst att de är i grupp 3.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Inför alla föräldrar blir Jonnas iakttagelse en offentlig kritik av Henrik.",
              },
            ],
            next: "I1.kvall",
            log: "Du bestämde dig för att ta upp det på föräldramötet.",
          }),
        },
      ],
    },
    {
      id: "I1.samtal",
      case: "I1",
      title: "Samtalet med Henrik",
      mode: "ovning",
      setClock: 8040,
      hint: "Vad vet ni, och vad vet ni inte? Vad behöver Henrik för att kunna vänta?",
      body: () => [
        {
          text: "Henrik svarar på första signalen. I bakgrunden hörs en tv och någon som jublar; det är fotboll, en engelsk match.",
        },
        { who: "henrik", text: "”Hej! Gäller det cupen?”" },
      ],
      choices: [
        {
          id: "tillsammans",
          label:
            "”Tre barn var sjuka på testdagen och hamnade i grupp 3. Vi vet inte om fler saknar resultat. Kan utskicket vänta tills vi kollat? Jonna och jag såg det tillsammans.”",
          detail:
            "Saklig. Jonna står bredvid i det du säger, och Henrik vet att det är två som har sett det.",
          when: (c) => c.is("i1_jonna_fragad"),
          resolve: () => ({
            effects: [{ t: "set", k: "i1_namn", v: "tillsammans" }],
            observe: [
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Du sa vad ni vet, vad ni inte vet och vad du ber om, ett dygn före utskicket. Henrik kan vänta utan att något hunnit gå fel.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Du förde fram det som Jonna själv bett om: att ni såg det tillsammans. Henrik får veta tillräckligt för att agera, och Jonna står inte ensam.",
              },
            ],
            next: "I1.henrik",
            log: "Du berättade för Henrik, sa vad ni inte vet och bad honom vänta. Du sa att du och Jonna såg det tillsammans.",
          }),
        },
        {
          id: "tillsammans_ofragad",
          label:
            "”Tre barn var sjuka på testdagen och hamnade i grupp 3. Vi vet inte om fler saknar resultat. Kan utskicket vänta tills vi kollat? Jonna och jag såg det tillsammans.”",
          detail:
            "Saklig. Jonna står bredvid i det du säger, och Henrik vet att det är två som har sett det.",
          when: (c) => !c.is("i1_jonna_fragad"),
          resolve: () => ({
            effects: [{ t: "set", k: "i1_namn", v: "tillsammans" }],
            observe: [
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Du sa vad ni vet, vad ni inte vet och vad du ber om, ett dygn före utskicket.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Att säga ”tillsammans” skyddar Jonna en del, men du frågade inte hur hon ville ha det. Hon hade kanske hellre inte blivit nämnd alls.",
              },
            ],
            next: "I1.henrik",
            log: "Du berättade för Henrik, sa vad ni inte vet och bad honom vänta. Du sa att du och Jonna såg det tillsammans.",
          }),
        },
        {
          id: "utan_namn",
          label:
            "”Tre barn var sjuka på testdagen och hamnade i grupp 3. Vi vet inte om fler saknar resultat. Kan utskicket vänta tills vi kollat?”",
          detail:
            "Saklig. Henrik får sakfrågan och behöver inte fundera på vem som har gått igenom hans listor.",
          resolve: () => ({
            effects: [{ t: "set", k: "i1_namn", v: "inget" }],
            observe: [
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Du sa vad ni vet, vad ni inte vet och vad du ber om, ett dygn före utskicket.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Du nämnde inte vem som såg det. Henrik får allt han behöver för att agera, och ingen behöver stå till svars inför sin gamla tränare.",
              },
            ],
            next: "I1.henrik",
            log: "Du berättade för Henrik, sa vad ni inte vet och bad honom vänta, utan att säga vem som såg det.",
          }),
        },
        {
          id: "jonna_hittade",
          label: "”Jonna har hittat ett fel i dina listor. Tre barn var sjuka på testdagen.”",
          detail:
            "Rakt och ärligt. Jonna får äran för det hon såg, och Henrik vet vem han kan fråga om detaljerna.",
          resolve: () => ({
            effects: [{ t: "set", k: "i1_namn", v: "pekat" }],
            observe: [
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Henrik får veta det före utskicket, men du säger inte vad ni är osäkra på eller vad du vill att han gör.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Jonna står nu ensam som den som hittat fel hos sin gamla tränare.",
              },
            ],
            next: "I1.henrik",
            log: "Du sa till Henrik att Jonna hittat ett fel i hans listor.",
          }),
        },
        {
          id: "vagt",
          label: "”Listorna kanske inte stämmer helt. Kan du kolla dem någon gång?”",
          detail:
            "Mjukt. Henrik slipper känna sig ifrågasatt en lördag, och han är den som kan listorna bäst.",
          resolve: () => ({
            effects: [{ t: "set", k: "i1_namn", v: "vagt" }],
            observe: [
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "”Någon gång” räcker inte när listorna går ut i morgon klockan 18. Henrik vet inte vad som är fel eller hur bråttom det är.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Jonna nämns inte, men det hon såg kommer inte heller fram. Den som väcker en fråga ska skyddas, inte tystas.",
              },
            ],
            next: "I1.henrik",
            log: "Du bad Henrik kolla listorna någon gång.",
          }),
        },
      ],
    },
    {
      id: "I1.henrik",
      case: "I1",
      title: "Ett beslut som inte är ditt",
      mode: "ovning",
      cards: ["malkonflikt_lojal"],
      reflect: "Hur genomför du ett beslut som du inte är säker på, och vad säger du till dem som frågar?",
      body: (c) => [
        ...(c.flag("i1_namn") === "vagt"
          ? [{ who: "henrik", text: "”Jag har kollat dem två gånger. De går ut i morgon.”" }]
          : []),
        ...(!(c.flag("i1_namn") === "vagt")
          ? [
              {
                who: "henrik",
                text: "”Sjuka barn ska inte ligga fel. Jag skjuter utskicket till tisdag och kollar alla som saknar resultat.”",
              },
            ]
          : []),
        {
          who: "henrik",
          text: "”En sak till. Styrelsen har beslutat om nivågrupperna. Kan jag räkna med att du står bakom det på föräldramötet på måndag?”",
        },
        {
          kind: "tanke" as const,
          text: "Du är inte säker på att nivågrupper är rätt för tolvåringar. Men det är inte du som har fattat beslutet, och du var inte med när det fattades.",
        },
      ],
      choices: [
        {
          id: "bakom",
          label:
            "”Ja. Jag har frågor om upplägget, men jag tar dem med dig. På mötet förklarar jag beslutet som det är.”",
          detail:
            "Du står för beslutet utåt och tar dina frågor med Henrik. Föräldrarna kommer att tro att du tycker att det är bra.",
          resolve: () => ({
            effects: [{ t: "set", k: "i1_beslut", v: "bakom" }],
            next: "I1.kvall",
            log: "Du lovade att förklara beslutet på mötet och ta dina frågor med Henrik.",
          }),
        },
        {
          id: "arlig",
          label: "”Jag förklarar beslutet, men om någon frågar säger jag att jag själv har frågor om det.”",
          detail:
            "Ärligt mot föräldrarna, som litar på dig. Henrik kan uppleva det som att du går emot honom.",
          resolve: () => ({
            effects: [{ t: "set", k: "i1_beslut", v: "arlig" }],
            next: "I1.kvall",
            log: "Du sa att du förklarar beslutet men inte döljer att du har frågor.",
          }),
        },
        {
          id: "styrelsen",
          label:
            "”Det är bättre att någon från styrelsen förklarar det. Jag kan inte stå för något jag inte var med om att besluta.”",
          detail:
            "Det är styrelsens beslut, och föräldrarna förtjänar att höra det från dem som tog det. Du slipper låtsas.",
          resolve: () => ({
            effects: [{ t: "set", k: "i1_beslut", v: "styrelsen" }],
            next: "I1.kvall",
            log: "Du bad att någon från styrelsen förklarar beslutet.",
          }),
        },
      ],
    },
    {
      id: "I1.kvall",
      case: "I1",
      title: "Lördag kväll",
      mode: "ovning",
      setClock: 8380,
      body: (c) => [
        {
          text: "Barnen ska sova. Den yngsta har feber igen, inte lika hög, och vill ha vatten med sugrör. Det är halv åtta. Du har fortfarande inte öppnat mejlet med spelschemat.",
        },
        ...(c.is("i1_lofte_ikvall")
          ? [{ kind: "tanke" as const, text: "Du lovade Mira tider före klockan 20." }]
          : []),
        ...(!c.is("i1_lofte_ikvall")
          ? [{ kind: "tanke" as const, text: "Det finns ingenting du måste göra i kväll." }]
          : []),
      ],
      choices: [
        {
          id: "skicka",
          label: "Öppna mejlet och skicka tider och samlingsplats till Mira nu",
          detail: "Tio minuter, och du sitter vid datorn medan barnet ropar på dig från sovrummet.",
          minutes: 10,
          when: (c) => c.is("i1_lofte_ikvall"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "trust", who: "mira", d: 1 },
              { t: "set", k: "i1_holl", v: true },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll en konkret tid en kväll när du var trött och hade annat att göra. Andra gången du lovar Mira något har det betydelse.",
              },
            ],
            next: "I1.jonna_kvall",
            log: "Du skickade tiderna till Mira 19.50.",
          }),
        },
        {
          id: "imorgon",
          label: "Skicka det i morgon bitti i stället, när du har läst schemat ordentligt",
          detail:
            "Du är trött, och ett mejl om tider och samlingsplats ska vara rätt. Det blir bättre i morgon.",
          when: (c) => c.is("i1_lofte_ikvall"),
          resolve: () => ({
            effects: [{ t: "trust", who: "mira", d: -1 }],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "ej",
                why: "Det var andra gången på en vecka du lovade Mira besked vid en viss tid. Att skjuta upp nu gör två brutna löften av ett.",
              },
            ],
            next: "I1.jonna_kvall",
            log: "Du väntade med tiderna till söndag morgon.",
          }),
        },
        {
          id: "vila",
          label: "Gå och lägg dig",
          detail: "Det har varit en lång dag.",
          when: (c) => !c.is("i1_lofte_ikvall"),
          resolve: () => ({ next: "I1.jonna_kvall", log: "Du gick och lade dig." }),
        },
      ],
    },
    {
      id: "I1.jonna_kvall",
      case: "I1",
      title: "Söndag kväll, hos Jonna",
      mode: "ovning",
      setClock: 9725,
      perspective: "jonna",
      body: (c) => [
        {
          text: "Jonna sitter vid köksbordet i sin studentlägenhet med datorn. Hon skriver en uppsats till måndag om något med statistik, och det är det sista hon vill göra. En kopp te har kallnat bredvid tangentbordet.",
        },
        ...(c.flag("i1_namn") === "tillsammans"
          ? [
              {
                kind: "notis" as const,
                text: "Henrik till Jonna, 17.58: ”Bra att ni såg det där med testdagen. Vill du hjälpa mig gå igenom resultaten på tisdag?”",
              },
            ]
          : []),
        ...(c.flag("i1_namn") === "tillsammans"
          ? [
              {
                kind: "tanke" as const,
                text: "Jonna läser meddelandet två gånger. Hon svarar ”Absolut!” och lägger till en tumme.",
              },
            ]
          : []),
        ...(c.flag("i1_namn") === "inget"
          ? [
              {
                kind: "notis" as const,
                text: "Henrik i tränarnas chatt, 17.55: ”Utskicket av listorna flyttas till tisdag. Vi kollar några resultat först.”",
              },
            ]
          : []),
        ...(c.flag("i1_namn") === "inget"
          ? [
              {
                text: "Jonna släpper telefonen, som hon har hållit i under hela samtalet. Sedan undrar hon om någon någonsin kommer att veta att det var hon som såg det.",
              },
            ]
          : []),
        ...(c.flag("i1_namn") === "pekat"
          ? [
              {
                kind: "notis" as const,
                text: "Henrik till Jonna, 17.40: ”Hörde att du tyckte att mina listor var fel. Du kunde ha sagt det till mig direkt.”",
              },
            ]
          : []),
        ...(c.flag("i1_namn") === "pekat"
          ? [
              {
                kind: "tanke" as const,
                text: "Jonna skriver ett svar och raderar det. Sedan ett till. Hon skickar inget.",
              },
            ]
          : []),
        ...(c.flag("i1_namn") === "vagt"
          ? [{ kind: "notis" as const, text: "Föräldragruppen, 18.00: Listorna har skickats ut." }]
          : []),
        ...(c.flag("i1_namn") === "vagt"
          ? [{ kind: "tanke" as const, text: "Jonna ser Alvas namn under grupp 3. Hon stänger datorn." }]
          : []),
        ...(c.flag("i1_namn") === "chatt"
          ? [
              {
                kind: "tanke" as const,
                text: "Jonnas telefon har plingat hela eftermiddagen. Två tränare har skrivit till henne privat och frågat om det var hon som hittade felet. Henrik har inte skrivit något alls.",
              },
            ]
          : []),
        ...(c.flag("i1_namn") === "mote"
          ? [{ kind: "notis" as const, text: "Föräldragruppen, 18.00: Listorna har skickats ut." }]
          : []),
        ...(c.flag("i1_namn") === "mote"
          ? [
              {
                kind: "tanke" as const,
                text: "Jonna ser Alvas namn under grupp 3. I morgon ska du ta upp det på mötet. Hon vet inte om hon vill vara där.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "vidare",
          label: "Tillbaka till dig själv",
          resolve: () => ({ next: "I1.mote" }),
        },
      ],
    },
    {
      id: "I1.mote",
      case: "I1",
      title: "Föräldramötet",
      mode: "ovning",
      setClock: 11190,
      pausable: true,
      body: (c) => [
        {
          text: "Trettio föräldrar i klubbstugan. Det luktar kaffe och blöta jackor, och någon har bakat kladdkaka som står på ett papper vid dörren. Stolarna räcker inte; några står längs väggen under lagfotona. Henrik förklarar nivågrupperna med en powerpoint som är lite för liten för att läsas från bakre raden.",
        },
        ...(c.flag("i1_beslut") === "bakom"
          ? [
              {
                text: "Efteråt frågar en pappa dig vad du själv tycker. Du säger att du har frågor som du tar med Henrik, och att barnen ska få pröva ett halvår. Han nickar.",
              },
            ]
          : []),
        ...(c.flag("i1_beslut") === "arlig"
          ? [
              {
                text: "Efteråt frågar en pappa dig vad du själv tycker. Du säger att du har frågor om det. Tre föräldrar ställer sig runt dig, och snart handlar samtalet om hur man kan stoppa beslutet.",
              },
            ]
          : []),
        ...(c.flag("i1_beslut") === "styrelsen"
          ? [
              {
                text: "Henrik förklarar beslutet själv. När en mamma frågar vad lagets ledare tycker, tittar alla på dig.",
              },
            ]
          : []),
        ...(c.is("i1_holl") ? [{ text: "Mira sitter längst bak. Hon nickar åt dig när ni möts." }] : []),
        ...(c.visited("I1.kvall") && !c.is("i1_holl") && c.is("i1_lofte_ikvall")
          ? [{ text: "Mira sitter längst bak och tittar inte åt ditt håll." }]
          : []),
      ],
      choices: [
        {
          id: "slut",
          label: "Mötet är slut",
          resolve: () => ({ next: "I1.slut" }),
        },
      ],
    },
    {
      id: "I1.slut",
      case: "I1",
      title: "Efteråt",
      mode: "ovning",
      body: () => [
        { text: "Kapitlet Nivågrupperna är slut." },
        {
          kind: "tanke" as const,
          text: "Bedömningen gäller vad du valde och vad du visste. Hur Henrik, Mira och Jonna reagerade är följder, inte betyg.",
        },
        {
          kind: "tanke" as const,
          text: "Att genomföra ett beslut du inte fattat bedöms inte än. Där fanns tre rimliga vägar, och var och en hade ett pris.",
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
