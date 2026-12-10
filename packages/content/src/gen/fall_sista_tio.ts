// Genererad från packages/content/fall/sista-tio.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_sista_tio: FallFil = {
  info: {
    id: "B1",
    title: "De sista tio minuterna",
    arena: "idrott",
    ansvar: "informell",
    uppdrag:
      "Du spelar i ett handbollslag i division fem. Laget har förlorat tre matcher i rad, och efter mötet i omklädningsrummet äger ingen nästa steg.",
  },
  quest: undefined,
  facts: {
    b1_statistik:
      "I de tre förlorade matcherna släppte laget in 14 mål de sista tio minuterna, mot 6 under resten av andra halvlek. Samma sju spelare har spelat hela matcherna.",
    dok_matcher:
      "Underlag: Lagets matchprotokoll, tre senaste | Mot Väster: 24–27, ledde 21–19 efter 50 minuter. ¶ Mot Söderhallen 2: 22–26, ledde 20–20 efter 50 minuter. ¶ Mot Sjöstaden: 25–28, ledde 22–21 efter 50 minuter. ¶ Byten: inga i andra halvlek i någon av matcherna.",
  },
  characters: {
    jorgen: {
      id: "jorgen",
      name: "Jörgen Ahl",
      role: "tränare",
      mandate:
        "Har tränat laget i sex säsonger. Lägger upp träningarna och tar ut laget. Säger lite efter förluster.",
    },
    tilde: {
      id: "tilde",
      name: "Tilde Berg",
      role: "målvakt och lagkapten",
      mandate: "Håller i lagets chatt och i kassan.",
    },
  },
  start: false,
  offer: {
    id: "o-B1",
    scene: "B1.start",
    kind: "ovning",
    skill: "F8",
    crits: ["T1", "T2", "T3"],
    label: "Steg B, övning: De sista tio minuterna",
  },
  scenes: [
    {
      id: "B1.start",
      case: "B1",
      title: "Söndag, omklädningsrummet",
      mode: "ovning",
      setClock: 422980,
      freshCase: true,
      cards: ["kalla_initiativ"],
      hint: "Var i matcherna förlorar ni? Vad säger protokollen, och vad säger känslan?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_matcher" }],
      body: () => [
        {
          text: "Det luktar liniment och blöta skor. Någon har sparkat en vattenflaska under bänken, och den rullar fram och tillbaka varje gång dörren slår.",
        },
        {
          text: "Mötet har pågått i tjugo minuter. Alla har sagt något. Försvaret är för långsamt, säger någon. Anfallet är förutsägbart, säger någon annan. Det är tröttheten, säger en tredje. Jörgen står vid tavlan med pennan i handen och har inte skrivit något.",
        },
        { text: "Tilde knyter upp sina målvaktsskor långsamt, som om hon inte vill gå hem än." },
        {
          who: "tilde",
          text: "”Så vad gör vi?” Hon tittar inte på någon särskild. ”Vi har pratat så här efter varje match.”",
        },
        {
          text: "Det blir tyst. Du har tänkt på ett nytt anfallsspel i två veckor, med en kryssning på högerkanten som ni aldrig provat. Det skulle vara roligt att träna.",
        },
      ],
      choices: [
        {
          id: "anfall",
          label: "Föreslå att ni lär er ett nytt anfallsspel, kryssningen du har tänkt på",
          detail:
            "Du vet hur det ska gå till och har ritat det. Det är roligt, och laget behöver något nytt att samlas kring. Det svarar på att anfallet är förutsägbart.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "forslag", v: "anfall" }],
            observe: [
              {
                skill: "F8",
                crit: "T3",
                level: "ej",
                why: "Det är ett initiativ du själv tycker är roligt. Protokollen säger att ni tappar matcherna de sista tio minuterna, inte att anfallet stannar.",
              },
            ],
            next: "B1.omfang",
            log: "Du föreslog ett nytt anfallsspel.",
          }),
        },
        {
          id: "middag",
          label: "Föreslå en lagmiddag, så att ni kommer närmare varandra efter förlusterna",
          detail:
            "Billigt, uppskattat och lätt att säga ja till. Stämningen är låg, det märks. Om det är stämningen som förlorar matcherna vet ingen.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "forslag", v: "middag" }],
            observe: [
              {
                skill: "F8",
                crit: "T3",
                level: "delvis",
                why: "Stämningen är låg, och en middag kan göra nytta. Men den svarar på en förklaring ingen kontrollerat, medan protokollen pekar på något annat.",
              },
            ],
            next: "B1.omfang",
            log: "Du föreslog en lagmiddag.",
          }),
        },
        {
          id: "slutet",
          label:
            "Säg att ni har ledningen efter femtio minuter i alla tre matcherna, och föreslå att ni tar tag i slutet: byten och ork",
          detail:
            "Du har läst protokollen, och det är tråkigare än ett nytt anfallsspel. Det låter som kritik av Jörgen, som aldrig byter.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "set", k: "forslag", v: "slutet" },
              { t: "learn", who: ["du"], fact: "b1_statistik" },
            ],
            observe: [
              {
                skill: "F8",
                crit: "T3",
                level: "visat",
                why: "Protokollen visar var matcherna går förlorade: de sista tio minuterna, med samma sju spelare hela vägen. Initiativet svarar mot det, inte mot det som vore roligast att träna.",
              },
            ],
            next: "B1.omfang",
            log: "Du pekade på slutet av matcherna och föreslog att ni tar tag i byten och ork.",
          }),
        },
      ],
    },
    {
      id: "B1.omfang",
      case: "B1",
      title: "Vad föreslår du",
      mode: "ovning",
      setClock: 422985,
      hint: "Hur stort är förslaget? Vem gör vad, och när vet ni om det fungerade?",
      body: (c) => [
        ...(c.flag("forslag") === "slutet"
          ? [{ text: "Jörgen tittar upp från tavlan. Han säger inget, men han skriver ”50–60” i hörnet." }]
          : []),
        ...(c.flag("forslag") === "anfall"
          ? [{ text: "Några nickar. Jörgen ritar en pil på tavlan och suddar ut den igen." }]
          : []),
        ...(c.flag("forslag") === "middag"
          ? [{ text: "Tilde säger att hon kan kolla vilka som kan på fredag. Jörgen säger ingenting." }]
          : []),
        {
          text: "Någon säger att det är en bra idé. Någon annan säger att det är vad de har sagt hela tiden. Det är nu det brukar ta slut: alla håller med, och sedan händer ingenting förrän nästa förlust.",
        },
      ],
      choices: [
        {
          id: "borde",
          label: "”Vi borde verkligen ta tag i det här på träningarna framöver.”",
          detail: "Alla håller med, och ingen behöver lova något i kväll. Det är så det brukar låta.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F8",
                crit: "T1",
                level: "ej",
                why: "”Vi borde” har ingen omfattning, ingen tid och ingen som gör det. Det är just så det har låtit efter varje match.",
              },
            ],
            next: "B1.forma",
            log: "Du sa att ni borde ta tag i det på träningarna.",
          }),
        },
        {
          id: "allt",
          label: "”Vi gör om hela träningsupplägget resten av säsongen, med mer kondition och nya spel.”",
          detail:
            "Det visar att du menar allvar, och det tar sig an flera problem på en gång. Det är femton träningar, och Jörgen har lagt upp dem.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F8",
                crit: "T1",
                level: "delvis",
                why: "Förslaget är konkret i riktningen men för stort för att pröva. Ingen kan säga om det hjälpte, och det tar över något som är Jörgens.",
              },
            ],
            next: "B1.forma",
            log: "Du föreslog att ni gör om hela träningsupplägget.",
          }),
        },
        {
          id: "prova",
          label:
            "”Två träningar framåt: tjugo minuter i slutet av passet där vi spelar trötta och byter var femte minut. Jag håller i det första. Vi tittar på det efter matchen mot Nacka.”",
          detail:
            "Du lovar att hålla i ett pass, och det är något du kan misslyckas med inför alla. Det tar tjugo minuter från det som Jörgen hade planerat.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "avgransat", v: true }],
            observe: [
              {
                skill: "F8",
                crit: "T1",
                level: "visat",
                why: "Ett nästa steg med omfattning, tid och någon som gör det, och en punkt då ni vet om det hjälpte. Det går att pröva utan att någon behöver tro på det i förväg.",
              },
            ],
            next: "B1.forma",
            log: "Du föreslog två träningar med trött spel och byten, och att du håller i det första.",
          }),
        },
      ],
    },
    {
      id: "B1.forma",
      case: "B1",
      title: "Hur det blir bestämt",
      mode: "ovning",
      setClock: 414490,
      hint: "Kan laget och Jörgen säga ja, nej eller ändra?",
      body: () => [
        {
          text: "Ingen bestämde något i omklädningsrummet. Dörren slog igen bakom den sista, och flaskan rullade ut i korridoren.",
        },
        {
          text: "Kvällen efter sitter du med lagets chatt öppen. Tilde har skrivit ”Bra möte!” med tre flexande armar. Ingen har svarat.",
        },
      ],
      choices: [
        {
          id: "kor",
          label: "Skriv i chatten: ”Från tisdag kör vi det vi pratade om. Jag har lagt upp passet.”",
          detail:
            "Det blir av, och ingen behöver ta ställning till något. Jörgen läser det samtidigt som alla andra.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F8",
                crit: "T2",
                level: "ej",
                why: "Du genomförde innan laget eller Jörgen kunnat säga ja, nej eller ändra. Det är tränarens pass du tar tjugo minuter från.",
              },
            ],
            next: "B1.slut",
            log: "Du skrev i chatten att ni kör från tisdag.",
          }),
        },
        {
          id: "fraga_alla",
          label: "Skriv i chatten: ”Vad tycker ni att vi ska göra efter mötet i går?”",
          detail:
            "Alla får säga sitt, och ingen kan säga att du tog över. Det är samma fråga som Tilde ställde i går.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F8",
                crit: "T2",
                level: "delvis",
                why: "Frågan är öppen för alla, men den föreslår ingenting. Ingen vet vad de ska säga ja eller nej till, och det blir samma samtal som i omklädningsrummet.",
              },
            ],
            next: "B1.slut",
            log: "Du frågade i chatten vad ni ska göra.",
          }),
        },
        {
          id: "jorgen",
          label:
            "Skriv förslaget till Jörgen först, och sedan i chatten: ”Förslag från i går: … Jörgen har sagt att det går. Säg till om ni vill ändra något före tisdag.”",
          detail:
            "Tio minuter, och Jörgen kan säga nej. Om han ändrar förslaget är det inte riktigt ditt längre.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "forankrat", v: true }],
            observe: [
              {
                skill: "F8",
                crit: "T2",
                level: "visat",
                why: "Tränaren, som lägger upp träningarna, fick säga ja, nej eller ändra, och laget fick en tydlig sak att ta ställning till med en tid. Det går att påverka, och det är ändå klart vad som föreslås.",
              },
            ],
            next: "B1.slut",
            log: "Du skickade förslaget till Jörgen och sedan till laget.",
          }),
        },
      ],
    },
    {
      id: "B1.slut",
      case: "B1",
      title: "Matchen mot Nacka",
      mode: "ovning",
      setClock: 441540,
      cards: ["kalla_initiativ"],
      body: (c) => [
        ...(c.is("forankrat") && c.flag("forslag") === "slutet"
          ? [
              {
                text: "Efter femtio minuter står det 21–21. Jörgen byter in två nya spelare, för första gången den här säsongen. Ni vinner med ett mål. I omklädningsrummet skriver någon ”50–60” på tavlan och ringar in det.",
              },
            ]
          : []),
        ...(!c.is("forankrat")
          ? [
              {
                text: "Ni leder efter femtio minuter. Sedan händer det som brukar hända. Tilde slår handen i stolpen efter det sista målet.",
              },
            ]
          : []),
        ...(c.is("forankrat") && !(c.flag("forslag") === "slutet")
          ? [
              {
                text: "Ni har tränat det ni bestämde. Efter femtio minuter leder ni, och sedan händer det som brukar hända. Jörgen tittar på klockan och säger ingenting.",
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
