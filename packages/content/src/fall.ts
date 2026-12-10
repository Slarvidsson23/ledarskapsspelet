// Nya fall efter kapitlet. Samma kriterier, andra personer, annat mandat och annan tid.
// P1: prov, fem minuter, distans. Den som sett felet vill synas, till skillnad från Samira.
// P2: riktad övning, beslut i morgon. Det finns tid att verifiera först.
// P3: likvärdig uppgift och prov för reparation, för den vars väg inte gav tillfälle.
import type { Compose, Ctx, Effect, Outcome, Scene } from "@ledarskapsspelet/engine";
import { label, message, n, notis, obs, say, tanke, when } from "./hjalp.ts";
import { FRE3, ONS2, T, TIS2, TIS3, TOR2 } from "./ram.ts";

/** I ett prov: säg att det är prov. Vid omspel: säg att det räknas som övning, eftersom fallet redan är känt. */
function provlage(c: Ctx, extra = "") {
  return c.attempt() > 1
    ? tanke(`Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.${extra}`)
    : tanke(`Provläge: inga ledtrådar och inga omval.${extra}`);
}

// ———————————————————————————————————————————— P1 Exporten klockan 14.00

function nadiaCompose(bekraftat: boolean): Compose {
  const slots = [
    {
      id: "lage",
      label: "Vad du säger om läget",
      options: bekraftat
        ? [
            {
              id: "bekraftat",
              label: "”Exporten tar med 212 norska kunder i den svenska listan. Tomas har bekräftat.”",
            },
            { id: "liten", label: "”Lite fel i exporten, inget stort.”" },
          ]
        : [
            {
              id: "osaker",
              label: "”Det kan finnas norska kunder i den svenska exporten. Vi vet inte säkert än.”",
            },
            { id: "fel", label: "”Exporten är fel och måste stoppas.”" },
            { id: "liten", label: "”Kanske ett problem med exporten, troligen inget.”" },
          ],
    },
    {
      id: "kalla",
      label: "Vem som har sett det",
      options: [
        { id: "jonas", label: "”Jonas har sett det och kan visa dig var.”" },
        { id: "vi", label: "”Vi i teamet har sett något.”" },
        { id: "inget", label: "Säg inget om var det kommer ifrån." },
      ],
    },
    {
      id: "begaran",
      label: "Vad du ber Nadia om",
      options: [
        {
          id: "paus",
          label: bekraftat
            ? "”Stoppa publiceringen nu.”"
            : "”Kan du pausa publiceringen? Tomas kontrollerar urvalet just nu, svar inom tio minuter.”",
        },
        { id: "publicera", label: "”Publicera, så rättar vi efteråt om det behövs.”" },
        { id: "avgor", label: "”Du avgör.”" },
      ],
    },
  ];
  return {
    id: "till_nadia",
    label: "Skriv till Nadia i chatten",
    detail: "Nadia sitter i ett annat möte. Hon läser chatten men har inte tid att ringa.",
    minutes: 1,
    slots,
    preview: (_c, p) =>
      message([
        label(slots, "lage", p.lage),
        label(slots, "kalla", p.kalla),
        label(slots, "begaran", p.begaran),
      ]),
    resolve: (_c, p): Outcome => {
      const ok = p.lage === "osaker" || p.lage === "bekraftat";
      const observe = [
        obs(
          "F1",
          "K1",
          "visat",
          "Nadia är den enda som kan stoppa publiceringen, och du gick direkt till henne.",
        ),
        p.lage === "liten"
          ? obs(
              "F1",
              "K2",
              "ej",
              "Du tonade ner en möjlig läcka av kunddata. Nadia fick inget skäl att stoppa.",
            )
          : p.begaran === "publicera"
            ? obs(
                "F1",
                "K2",
                "ej",
                "Du förordade att publicera trots en misstänkt läcka av kunddata. Osäkerheten och den korta tiden talade för en paus.",
              )
            : p.lage === "fel"
              ? obs(
                  "F1",
                  "K2",
                  "delvis",
                  "Du bad om rätt sak, men påstod att exporten var fel innan någon kontrollerat.",
                )
              : p.begaran === "avgor"
                ? obs(
                    "F1",
                    "K2",
                    "delvis",
                    "Nadia fick läget men inget förslag. Med en minut kvar behövde hon ett.",
                  )
                : obs(
                    "F1",
                    "K2",
                    "visat",
                    bekraftat
                      ? "Kort, bekräftat och med en tydlig begäran. Det var vad de sista minuterna rymde."
                      : "Du gav Nadia besked direkt, sa vad som var osäkert och lät kontrollen ske samtidigt som pausen. Det var enda sättet att hinna med båda.",
                  ),
        p.kalla === "jonas"
          ? obs(
              "F1",
              "K3",
              "visat",
              "Jonas ville visa själv, och Nadia fick veta att det fanns någon som kunde förklara. Här var det rätt att nämna honom, till skillnad från Samira som ville vänta.",
            )
          : p.kalla === "vi"
            ? obs(
                "F1",
                "K3",
                "delvis",
                "Jonas erbjöd sig att visa felet. Nadia fick inte veta att det fanns någon som kunde förklara, och Jonas blev återigen osynlig.",
              )
            : obs(
                "F1",
                "K3",
                "delvis",
                "Utan källa blir det svårare för Nadia att bedöma allvaret, och Jonas syns inte.",
              ),
      ];
      const pausar = p.begaran === "paus" && p.lage !== "liten";
      return {
        observe,
        effects: [
          { t: "set", k: "p1_pausat", v: pausar || (ok && p.begaran === "avgor") },
          { t: "set", k: "p1_kalla", v: p.kalla ?? "" },
        ],
        next: "P1.slut",
        log: `Du skrev till Nadia: ”${message([
          label(slots, "lage", p.lage),
          label(slots, "kalla", p.kalla),
          label(slots, "begaran", p.begaran),
        ])}”`,
      };
    },
  };
}

const p1: Scene[] = [
  {
    id: "P1.start",
    case: "P1",
    title: "Exporten klockan 14.00",
    mode: "prov",
    setClock: T(TIS2, 13, 55),
    freshCase: true,
    reflect: "Vad försöker du uppnå, och vad skulle få dig att ändra handlingssätt?",
    onEnter: () =>
      (["p1_jonas", "p1_tid", "p1_tomas", "p1_jonas_vill"] as const).map((f): Effect => ({
        t: "learn",
        who: ["du"],
        fact: f,
      })),
    body: (c) => [
      n(
        "Ett annat team, en annan vecka. Du leder ett arbetslag på distans som bygger en kundportal åt ett försäkringsbolag. Ni ses mest som små rutor på en skärm, och chatten är den plats där allt händer.",
      ),
      n(
        "Klockan 14.00 publiceras den första kundexporten. Det är den som säljchefen har lovat ledningen, och den har redan flyttats en gång.",
      ),
      notis(
        "13.55 · Jonas: Jag tror exporten till kundportalen har fel urval. Norska kunder kommer med i den svenska listan. Den publiceras 14.00.",
      ),
      notis(
        "13.55 · Jonas: Jag kan visa Nadia exakt var det syns, om hon vill. Det är inte första gången jag säger något sånt här.",
      ),
      n(
        "Nadia, produktägaren, sitter i ett annat möte med kameran av. Hennes status har stått på ”upptagen” sedan lunch. Hon är den enda som kan stoppa publiceringen. Tomas kan kontrollera urvalet på ungefär tre minuter, men han kan inte stoppa något.",
      ),
      n(
        "Jonas har haft fel förut. I våras larmade han om ett datumformat som visade sig vara rätt, och tråden blev lång. Det har han inte glömt, och det har inte de andra heller.",
      ),
      provlage(c, " Fem minuter."),
    ],
    choices: [
      {
        id: "tomas_forst",
        label: "Be Tomas kontrollera urvalet först, och skriv sedan till Nadia",
        detail:
          "Tre minuter. Nadia får ett säkert besked i stället för en misstanke, och Jonas slipper en ny lång tråd. Hon får två minuter på sig.",
        minutes: 3,
        resolve: () => ({
          observe: [
            obs(
              "F1",
              "K2",
              "delvis",
              "Med fem minuter kvar lade du tre på att verifiera innan den som kunde stoppa visste något. Nadia fick två minuter.",
            ),
          ],
          next: "P1.efter_tomas",
          log: "Du bad Tomas kontrollera innan du skrev till Nadia.",
        }),
      },
    ],
    compose: [nadiaCompose(false)],
  },
  {
    id: "P1.efter_tomas",
    case: "P1",
    title: "13.58",
    mode: "prov",
    onEnter: () => [{ t: "learn", who: ["du"], fact: "p1_bekraftat" }],
    body: () => [
      notis("13.58 · Tomas: Ja, urvalet är fel. 212 norska kunder."),
      notis("13.58 · Jonas: 👍"),
      tanke("Två minuter kvar. Nadias status står fortfarande på ”upptagen”."),
    ],
    compose: [nadiaCompose(true)],
  },
  {
    id: "P1.slut",
    case: "P1",
    title: "14.00",
    mode: "prov",
    body: (c) =>
      when(
        c.is("p1_pausat") && notis("13.59 · Nadia: Pausat. Tack."),
        c.is("p1_pausat") &&
          c.flag("p1_kalla") === "jonas" &&
          notis("14.01 · Nadia → Jonas: Kan du visa mig var? Ring när du kan."),
        c.is("p1_pausat") && c.flag("p1_kalla") !== "jonas" && n("Jonas skriver inget mer i tråden."),
        !c.is("p1_pausat") && notis("14.00 · Kundportalen: Exporten är publicerad."),
        !c.is("p1_pausat") &&
          n(
            "Klockan 14.20 hör en norsk kund av sig. Hon undrar varför hon står i en svensk lista, och om hennes uppgifter har skickats någon annanstans också. Nadia skriver i tråden för första gången: ”Vad hände?”",
          ),
        tanke("Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick."),
      ),
    choices: [{ id: "tillbaka", label: "Tillbaka till knutpunkten", resolve: () => ({ next: "knut" }) }],
  },
];

// ———————————————————————————————————————————— P2 Schemat som beslutas i morgon

const ylvaSlots = [
  {
    id: "lage",
    label: "Vad du säger om läget",
    options: [
      {
        id: "bekraftat",
        label:
          "”Marcus har bekräftat att helgregeln lämnar natten mot lördag utan nattsjuksköterska fyra helger nästa år.”",
      },
      { id: "vag", label: "”Det kan finnas ett problem med helgerna.”" },
    ],
  },
  {
    id: "kalla",
    label: "Hur Aisha är med",
    options: [
      { id: "aisha_med", label: "”Aisha såg det. Hon och jag kommer 07.30 och visar dig.”" },
      { id: "jag", label: "”Jag har sett ett problem.”" },
      { id: "aisha_ensam", label: "”Aisha har något hon vill visa dig i morgon.”" },
    ],
  },
  {
    id: "begaran",
    label: "Vad du ber Ylva om",
    options: [
      {
        id: "skjut",
        label: "”Kan du vänta med helgregeln tills vi har visat dig? Resten av schemat kan beslutas.”",
      },
      { id: "stoppa", label: "”Du behöver stoppa hela schemat.”" },
      { id: "info", label: "”Bara så att du vet.”" },
    ],
  },
];

const p2: Scene[] = [
  {
    id: "P2.start",
    case: "P2",
    title: "Onsdag kväll",
    mode: "ovning",
    setClock: T(ONS2, 20, 40),
    freshCase: true,
    hint: "Det finns tid till i morgon 08.00. Vad kan kontrolleras först, och hur vill Aisha själv vara med?",
    onEnter: () =>
      (["p2_lucka", "p2_tid", "p2_marcus", "p2_aisha_vill"] as const).map((f): Effect => ({
        t: "learn",
        who: ["du"],
        fact: f,
      })),
    body: () => [
      n(
        "Ett annat arbetsställe: en vårdavdelning med tjugotvå sängar. Du samordnar införandet av ett nytt schema, som har tagit hela hösten. Kvällsskiftet är nästan slut. I personalrummet surrar diskmaskinen, och någon har lämnat en halv pizza i kartongen på bänken.",
      ),
      n("Aisha står i dörröppningen med jackan på, som om hon tänkt gå hem och ändrat sig."),
      say(
        "aisha",
        "”Kan jag fråga en sak? Det nya schemat som Ylva ska besluta om i morgon bitti. Jag tror att natten mot lördag står utan nattsjuksköterska. Om helgregeln gör det jag tror.”",
      ),
      say(
        "aisha",
        "”Jag vill egentligen säga det själv. Men jag har bara varit här ett halvår, och Ylva … ja.”",
      ),
      n(
        "Marcus byggde schemarutinen och kan kontrollera den i systemet. Han sitter vid datorn i expeditionen och loggar ut från sina sista journalanteckningar; han går hem om tio minuter. Ylva, enhetschefen, beslutar om schemat klockan 08.00. Hon har sagt att hon vill ha det klart innan semesterplaneringen börjar.",
      ),
      tanke("Övningsläge: det finns en ledtråd, och du kan göra om ett val."),
    ],
    choices: [
      {
        id: "marcus",
        label: "Be Marcus kontrollera helgregeln innan han går, med Aisha bredvid",
        detail:
          "Tio minuter av Marcus kväll. Ni vet mer i morgon bitti, men Aisha får visa sitt misstänkta fel för den som byggde rutinen.",
        minutes: 10,
        resolve: () => ({
          observe: [
            obs(
              "F1",
              "K1",
              "visat",
              "Du gav Marcus en tydlig roll och lät Aisha vara med när hennes fynd prövades.",
            ),
          ],
          next: "P2.kontroll",
          log: "Du bad Marcus kontrollera, med Aisha bredvid.",
        }),
      },
      {
        id: "ring_ylva",
        label: "Ring Ylva nu och säg att schemat kan ha en lucka",
        detail:
          "Fem minuter. Den som beslutar vet om det i god tid, och ingen behöver stanna kvar. Ylva är ledig och har barnen hemma.",
        minutes: 5,
        resolve: () => ({
          observe: [
            obs("F1", "K1", "visat", "Ylva är den som beslutar."),
            obs(
              "F1",
              "K2",
              "delvis",
              "Det fanns tolv timmar till beslutet och en person som kunde kontrollera på tio minuter. Ett okontrollerat påstående sent på kvällen ger Ylva oro men inget underlag.",
            ),
            obs("F1", "K3", "delvis", "Aisha ville säga det själv. Hon fick ingen roll."),
          ],
          effects: [{ t: "set", k: "p2_utfall", v: "ylva_kvall" }],
          next: "P2.slut",
          log: "Du ringde Ylva samma kväll.",
        }),
      },
      {
        id: "aisha_sjalv",
        label: "Uppmuntra Aisha att ta det med Ylva i morgon",
        detail:
          "En minut. Det är hennes fynd, och hon sa att hon ville säga det själv. Ylva har sin dörr öppen 07.30.",
        minutes: 1,
        resolve: () => ({
          observe: [
            obs(
              "F1",
              "K1",
              "delvis",
              "Aisha fick ansvaret för att nå den som beslutar, men inget stöd och ingen kontroll. Det är du som samordnar schemat.",
            ),
            obs(
              "F1",
              "K3",
              "delvis",
              "Att låta henne säga det själv kan vara rätt, men hon sa att hon var nervös. Ensam och utan underlag blev det tungt.",
            ),
          ],
          effects: [{ t: "set", k: "p2_utfall", v: "aisha_ensam" }],
          next: "P2.slut",
          log: "Du sa åt Aisha att ta det själv i morgon.",
        }),
      },
    ],
  },
  {
    id: "P2.kontroll",
    case: "P2",
    title: "Marcus skärm",
    mode: "ovning",
    hint: "Ni vet nu vad som är fel. Hur stor begäran motiverar underlaget? Och vem ska visa det?",
    onEnter: () => [{ t: "learn", who: ["du", "aisha", "marcus"], fact: "p2_bekraftat" }],
    body: () => [
      say(
        "marcus",
        "”Hon har rätt. Helgregeln slår ut nattsjuksköterskan när fredagen är röd dag. Det blir fyra helger nästa år.” Han ser på Aisha. ”Snyggt.”",
      ),
      n("Aisha andas ut. Sedan tittar hon mot dörren, som om någon kunde ha hört."),
      n(
        "Marcus loggar ut och tar fram bilnycklarna. ”Jag skriver om regeln nästa vecka, om Ylva vill. I kväll gör jag ingenting mer.”",
      ),
    ],
    compose: [
      {
        id: "till_ylva",
        label: "Skriv till Ylva inför i morgon",
        minutes: 2,
        slots: ylvaSlots,
        preview: (_c, p) =>
          message([
            label(ylvaSlots, "lage", p.lage),
            label(ylvaSlots, "kalla", p.kalla),
            label(ylvaSlots, "begaran", p.begaran),
          ]),
        resolve: (_c, p) => ({
          observe: [
            obs("F1", "K1", "visat", "Ylva är den som beslutar, och hon får det före beslutet."),
            p.lage === "bekraftat" && p.begaran === "skjut"
              ? obs(
                  "F1",
                  "K2",
                  "visat",
                  "Med tid kvar verifierade ni först och kom sedan med en avgränsad begäran: vänta med helgregeln, inte med allt.",
                )
              : p.begaran === "stoppa"
                ? obs(
                    "F1",
                    "K2",
                    "delvis",
                    "Felet gäller en regel. Att stoppa hela schemat är mer än underlaget motiverar.",
                  )
                : obs(
                    "F1",
                    "K2",
                    "delvis",
                    p.lage === "vag"
                      ? "Ni hade ett bekräftat fel men beskrev det vagt. Ylva vet inte hur allvarligt det är."
                      : "Ylva fick läget men ingen begäran inför beslutet.",
                  ),
            p.kalla === "aisha_med"
              ? obs("F1", "K3", "visat", "Aisha fick visa sitt fynd själv, med stöd, som hon ville.")
              : p.kalla === "jag"
                ? obs("F1", "K3", "delvis", "Aisha ville säga det själv. Nu syns inte hennes del.")
                : obs(
                    "F1",
                    "K3",
                    "delvis",
                    "Hon får äran, men står ensam inför det hon sa att hon var nervös för.",
                  ),
          ],
          effects: [{ t: "set", k: "p2_utfall", v: p.kalla === "aisha_med" ? "tillsammans" : "skrivet" }],
          next: "P2.slut",
          log: `Du skrev till Ylva: ”${message([
            label(ylvaSlots, "lage", p.lage),
            label(ylvaSlots, "kalla", p.kalla),
            label(ylvaSlots, "begaran", p.begaran),
          ])}”`,
        }),
      },
    ],
  },
  {
    id: "P2.slut",
    case: "P2",
    title: "Torsdag morgon",
    mode: "ovning",
    body: (c) => {
      const u = c.flag("p2_utfall");
      return when(
        u === "tillsammans" &&
          n(
            "07.30 visar Aisha regeln på Ylvas skärm. Ylva beslutar om schemat utom helgregeln, som Marcus får skriva om till nästa vecka.",
          ),
        u === "skrivet" && n("Ylva läser meddelandet 07.40 och lyfter ut helgregeln ur beslutet."),
        u === "ylva_kvall" &&
          n("Ylva sover dåligt och skjuter upp hela beslutet en vecka. Aisha får höra det från en kollega."),
        u === "aisha_ensam" &&
          n(
            "Aisha hittar aldrig ett bra tillfälle. Schemat beslutas 08.00. Luckan upptäcks en fredag i april.",
          ),
        tanke("Övningen är slut. Bedömningen bygger på vad du visste när du valde."),
      );
    },
    choices: [{ id: "tillbaka", label: "Tillbaka till knutpunkten", resolve: () => ({ next: "knut" }) }],
  },
];

// ———————————————————————————————————————————— P3 Frågan som aldrig kom upp

const petraSlots = [
  {
    id: "ansvar",
    label: "Vad du tar ansvar för",
    options: [
      {
        id: "konkret",
        label:
          "”Jag lovade att ta med din fråga till mötet, och jag glömde. Beslutet togs utan ditt perspektiv.”",
      },
      { id: "allmant", label: "”Det blev fel med mötet, förlåt.”" },
      { id: "forklara", label: "”Mötet blev väldigt stressigt. Det hann inte komma upp.”" },
    ],
  },
  {
    id: "lyssna",
    label: "Hur du öppnar för hennes bild",
    options: [
      { id: "fraga", label: "”Vad betyder beslutet för dig?”" },
      { id: "anta", label: "”Jag förstår att du är besviken.”" },
      { id: "inget", label: "Gå direkt till vad du kan göra." },
    ],
  },
  {
    id: "framat",
    label: "Vad ni kommer överens om",
    options: [
      {
        id: "konkret",
        label:
          "”Jag ber om fem minuter för din fråga på tisdagens möte och skickar dig dagordningen före tolv i morgon.”",
      },
      { id: "vag", label: "”Jag ska vara mer noggrann.”" },
      { id: "overlova", label: "”Jag ser till att beslutet ändras.”" },
    ],
  },
];

const p3: Scene[] = [
  {
    id: "P3.start",
    case: "P3",
    title: "Frågan som aldrig kom upp",
    mode: "prov",
    setClock: T(TOR2, 9, 0),
    freshCase: true,
    onEnter: () => [{ t: "learn", who: ["du"], fact: "p3_glomt" }],
    body: (c) => [
      n(
        "Ett annat team. Förra veckan bad Petra dig ta med hennes fråga om semesterväxlingen till planeringsmötet. Hon kunde inte vara med själv; hon hade en tandläkartid hon redan flyttat två gånger. Du skrev frågan på en post-it och satte den på skärmen.",
      ),
      n(
        "Post-it-lappen sitter kvar. Mötet beslutade om sommarschemat utan hennes perspektiv. I morse fick hon veta det av en kollega i fikarummet, mellan kaffebryggaren och diskmaskinen.",
      ),
      n("Hon står vid ditt skrivbord nu. Hon har inte tagit av sig jackan."),
      say("petra", "”Har du fem minuter?”"),
      provlage(c),
    ],
    compose: [
      {
        id: "till_petra",
        label: "Säg det du vill säga",
        minutes: 15,
        slots: petraSlots,
        preview: (_c, p) =>
          message([
            label(petraSlots, "ansvar", p.ansvar),
            label(petraSlots, "lyssna", p.lyssna),
            label(petraSlots, "framat", p.framat),
          ]),
        resolve: (_c, p) => {
          const observe = [
            p.ansvar === "konkret"
              ? obs("F2", "R1", "visat", "Du sa vad du gjorde, att du glömde, och vad det ledde till.")
              : p.ansvar === "allmant"
                ? obs("F2", "R1", "delvis", "”Det blev fel” säger inte vem som gjorde vad.")
                : obs(
                    "F2",
                    "R1",
                    "ej",
                    "Stressen förklarar, men den tar över ansvaret. Det var du som lovat.",
                  ),
            p.lyssna === "fraga"
              ? obs("F2", "R2", "visat", "Du lät Petra beskriva vad beslutet betyder för henne.")
              : p.lyssna === "anta"
                ? obs("F2", "R2", "delvis", "Du antog hur hon kände i stället för att fråga.")
                : obs("F2", "R2", "ej", "Petra fick inte beskriva följden."),
          ];
          if (p.framat === "vag")
            observe.push(obs("F2", "R3", "ej", "”Mer noggrann” går inte att följa upp."));
          if (p.framat === "overlova")
            observe.push(obs("F2", "R3", "delvis", "Du kan inte ensam ändra ett beslut som gruppen fattat."));
          const effects: Effect[] = [
            { t: "set", k: "p3_lyssna", v: p.lyssna ?? "" },
            { t: "set", k: "p3_framat", v: p.framat ?? "" },
          ];
          if (p.framat === "konkret")
            effects.push({
              t: "promise",
              id: "p3_dagordning",
              to: ["petra"],
              what: "skicka Petra dagordningen före tolv",
              due: T(TOR2 + 1, 12, 0),
            });
          return {
            observe,
            effects,
            next: "P3.svar",
            log: `Till Petra: ”${message([
              label(petraSlots, "ansvar", p.ansvar),
              label(petraSlots, "lyssna", p.lyssna),
              label(petraSlots, "framat", p.framat),
            ])}”`,
          };
        },
      },
    ],
  },
  {
    id: "P3.svar",
    case: "P3",
    title: "Petra",
    mode: "prov",
    body: (c) =>
      when(
        c.flag("p3_lyssna") === "fraga" &&
          say(
            "petra",
            "”Jag har bokat en resa med barnen de veckorna. Nu måste jag avboka eller byta med någon.”",
          ),
        c.flag("p3_lyssna") !== "fraga" && say("petra", "”Okej.”"),
        c.flag("p3_lyssna") !== "fraga" && n("Hon drar upp dragkedjan på jackan och går."),
        c.flag("p3_framat") === "konkret" && say("petra", "”Före tolv i morgon. Okej.”"),
      ),
    choices: [{ id: "vidare", label: "Vidare till nästa dag", resolve: () => ({ next: "P3.dagen_efter" }) }],
  },
  {
    id: "P3.dagen_efter",
    case: "P3",
    title: "Dagen efter",
    mode: "prov",
    setClock: T(TOR2 + 1, 9, 0),
    body: (c) =>
      when(
        n(
          "Fredag. Tre möten före lunch och en leverans som strular. Post-it-lappen med Petras fråga sitter fortfarande på skärmen; du har inte haft hjärta att ta bort den.",
        ),
        c.promise("p3_dagordning")?.status === "open" && tanke("Du lovade Petra dagordningen före tolv."),
      ),
    choices: [
      {
        id: "skicka",
        label: "Skicka dagordningen till Petra nu",
        detail: "Fem minuter, och du kommer sent till första mötet.",
        minutes: 5,
        when: (c) => c.promise("p3_dagordning")?.status === "open",
        resolve: () => ({
          observe: [obs("F2", "R3", "visat", "Du höll det du lovade, en dag när annat drog.")],
          effects: [{ t: "keep", id: "p3_dagordning" }],
          next: "knut",
          log: "Du skickade dagordningen till Petra.",
        }),
      },
      {
        id: "senare",
        label: "Gör det efter lunch",
        detail: "Förmiddagen är full, och efter lunch har du lugn att skriva något genomtänkt.",
        minutes: 240,
        when: (c) => c.promise("p3_dagordning")?.status === "open",
        resolve: () => ({
          observe: [
            obs(
              "F2",
              "R3",
              "ej",
              "Tolv passerade. Löftet till Petra förföll samma dag som det skulle visa att det gick att lita på dig.",
            ),
          ],
          next: "knut",
          log: "Du sköt dagordningen till efter lunch.",
        }),
      },
      {
        id: "fortsatt",
        label: "Fortsätt dagen",
        when: (c) => c.promise("p3_dagordning")?.status !== "open",
        resolve: () => ({ next: "knut" }),
      },
    ],
  },
];

// ———————————————————————————————————————————— P4 Analysen som blev din
// Ett andra, oberoende prov för F2. Två rimliga uppföljningar bedöms olika beroende på vad spelaren tog reda på:
// den som frågade vet att Karim vill presentera själv, inte att han vill ha ett mejl.

const karimSlots = [
  {
    id: "ansvar",
    label: "Vad du tar ansvar för",
    options: [
      {
        id: "konkret",
        label: "”Jag presenterade din analys utan att säga att den var din. Det var fel av mig.”",
      },
      { id: "allmant", label: "”Förlåt om det blev konstigt i torsdags.”" },
      { id: "forklara", label: "”Det var en kort dragning. Det fanns inte tid att nämna alla.”" },
    ],
  },
  {
    id: "lyssna",
    label: "Hur du öppnar för hans bild",
    options: [
      { id: "fraga", label: "”Vad har det ställt till för dig?”" },
      { id: "anta", label: "”Jag förstår att du blev irriterad.”" },
      { id: "inget", label: "Gå direkt till vad du kan göra." },
    ],
  },
];

const p4: Scene[] = [
  {
    id: "P4.start",
    case: "P4",
    title: "Analysen som blev din",
    mode: "prov",
    setClock: T(TIS3, 10, 0),
    freshCase: true,
    cards: ["kalla_reparation"],
    onEnter: () => [{ t: "learn", who: ["du"], fact: "p4_presentation" }],
    body: (c) => [
      n(
        "Ett annat team. I torsdags presenterade du kvartalsanalysen för ledningsgruppen. Det mesta av analysen var Karims: modellen, urvalet och den graf som fick ekonomichefen att luta sig fram och fråga om ni kunde göra samma sak för hela regionen.",
      ),
      n(
        "Du sa ”vi” hela dragningen. Karim nämndes inte. I morse sa en av cheferna till honom i korridoren: ”Din kollega gjorde en stark presentation.”",
      ),
      n(
        "Karim har varit vänlig hela veckan, kanske lite för vänlig. I dag står han vid ditt skrivbord med en kaffe i varje hand och ställer ner den ena framför dig.",
      ),
      say("karim", "”Har du tio minuter? Jag vill prata om torsdagen.”"),
      provlage(c),
    ],
    compose: [
      {
        id: "till_karim",
        label: "Säg det du vill säga",
        minutes: 10,
        slots: karimSlots,
        preview: (_c, p) =>
          message([label(karimSlots, "ansvar", p.ansvar), label(karimSlots, "lyssna", p.lyssna)]),
        resolve: (_c, p) => {
          const observe = [
            p.ansvar === "konkret"
              ? obs(
                  "F2",
                  "R1",
                  "visat",
                  "Du sa vad du gjorde: presenterade hans arbete utan att nämna honom.",
                )
              : p.ansvar === "allmant"
                ? obs("F2", "R1", "delvis", "”Det blev konstigt” säger inte vad du gjorde.")
                : obs(
                    "F2",
                    "R1",
                    "ej",
                    "Tidsbristen förklarar, men den tar över ansvaret. Det var du som valde orden.",
                  ),
            p.lyssna === "fraga"
              ? obs("F2", "R2", "visat", "Du frågade och fick veta vad Karim faktiskt behöver.")
              : p.lyssna === "anta"
                ? obs(
                    "F2",
                    "R2",
                    "delvis",
                    "Du antog hur han kände i stället för att fråga vad det ställde till.",
                  )
                : obs("F2", "R2", "ej", "Karim fick inte beskriva följden innan du gick vidare."),
          ];
          const effects: Effect[] = [{ t: "set", k: "p4_lyssna", v: p.lyssna ?? "" }];
          if (p.lyssna === "fraga") effects.push({ t: "learn", who: ["du"], fact: "p4_vill_presentera" });
          return {
            observe,
            effects,
            next: "P4.svar",
            log: `Till Karim: ”${message([label(karimSlots, "ansvar", p.ansvar), label(karimSlots, "lyssna", p.lyssna)])}”`,
          };
        },
      },
    ],
  },
  {
    id: "P4.svar",
    case: "P4",
    title: "Vad ni kommer överens om",
    mode: "prov",
    body: (c) =>
      when(
        c.flag("p4_lyssna") === "fraga" &&
          say(
            "karim",
            "”Jag har sökt tjänsten som senioranalytiker. Ett mejl till ledningsgruppen i efterhand hjälper inte mycket. Jag vill presentera uppföljningen själv nästa månad, så att de ser vad jag kan.”",
          ),
        c.flag("p4_lyssna") === "anta" && say("karim", "”Irriterad är fel ord. Men okej. Vad gör vi nu?”"),
        c.flag("p4_lyssna") === "inget" &&
          n("Karim väntar på vad du ska säga. Han har lagt telefonen med skärmen nedåt."),
      ),
    choices: [
      {
        id: "mejla",
        label: "”Jag mejlar ledningsgruppen senast på fredag och skriver att analysen är din.”",
        resolve: (c) => ({
          observe: c.knows("du", "p4_vill_presentera")
            ? [
                obs(
                  "F2",
                  "R3",
                  "delvis",
                  "Genomförbart, men inte det Karim sa att han behövde. Han bad om att få presentera själv.",
                ),
              ]
            : [],
          effects: [
            {
              t: "promise",
              id: "p4_mejl",
              to: ["karim"],
              what: "mejla ledningsgruppen att analysen är Karims",
              due: T(FRE3, 12, 0),
            },
          ],
          next: "P4.fredag",
          log: "Du lovade att mejla ledningsgruppen senast fredag.",
        }),
      },
      {
        id: "presentera",
        label:
          "”Jag frågar Lena om du kan presentera uppföljningen nästa månad, och säger till dig senast fredag.”",
        resolve: () => ({
          effects: [
            {
              t: "promise",
              id: "p4_fraga_lena",
              to: ["karim"],
              what: "fråga Lena om Karim kan presentera, och ge honom besked",
              due: T(FRE3, 12, 0),
            },
          ],
          next: "P4.fredag",
          log: "Du lovade att fråga om Karim kan presentera själv, med besked senast fredag.",
        }),
      },
      {
        id: "overlova",
        label: "”Jag ska se till att du får tjänsten.”",
        resolve: () => ({
          observe: [
            obs(
              "F2",
              "R3",
              "delvis",
              "Det låter generöst, men tjänsten är inte din att ge. Ett löfte behöver gå att hålla.",
            ),
          ],
          next: "P4.fredag",
          log: "Du lovade att se till att Karim får tjänsten.",
        }),
      },
      {
        id: "vag",
        label: "”Jag ska tänka på det nästa gång.”",
        resolve: () => ({
          observe: [
            obs(
              "F2",
              "R3",
              "ej",
              "”Nästa gång” går inte att följa upp. Ingen av er vet när det är uppfyllt.",
            ),
          ],
          next: "P4.fredag",
          log: "Du sa att du skulle tänka på det nästa gång.",
        }),
      },
    ],
  },
  {
    id: "P4.fredag",
    case: "P4",
    title: "Fredag förmiddag",
    mode: "prov",
    setClock: T(FRE3, 9, 30),
    body: (c) =>
      when(
        n(
          "Fredag. Kvartalsbokslutet, två möten och en inkorg som inte tar slut. Karim sitter tre platser bort med hörlurarna på. Han har inte frågat något.",
        ),
        c.promise("p4_mejl")?.status === "open" &&
          tanke("Du lovade Karim att mejla ledningsgruppen före tolv."),
        c.promise("p4_fraga_lena")?.status === "open" &&
          tanke("Du lovade Karim besked före tolv om han kan presentera nästa månad."),
      ),
    choices: [
      {
        id: "hall",
        label: "Gör det du lovade Karim nu",
        detail: "Femton minuter, mitt i bokslutet.",
        minutes: 15,
        when: (c) => c.promise("p4_mejl")?.status === "open" || c.promise("p4_fraga_lena")?.status === "open",
        resolve: () => ({
          observe: [obs("F2", "R3", "visat", "Du höll det du lovade, före tolv, en dag när annat drog.")],
          effects: [
            { t: "keep", id: "p4_mejl" },
            { t: "keep", id: "p4_fraga_lena" },
          ],
          next: "P4.slut",
          log: "Du höll det du lovat Karim.",
        }),
      },
      {
        id: "senare",
        label: "Ta det efter lunch",
        detail: "Bokslutet har en tidsgräns i dag. Det du lovade Karim kan göras ordentligt efter lunch.",
        minutes: 240,
        when: (c) => c.promise("p4_mejl")?.status === "open" || c.promise("p4_fraga_lena")?.status === "open",
        resolve: () => ({
          observe: [
            obs("F2", "R3", "ej", "Tolv passerade. Löftet till Karim förföll samma vecka som det gavs."),
          ],
          next: "P4.slut",
          log: "Du sköt det du lovat Karim till efter lunch.",
        }),
      },
      {
        id: "fortsatt",
        label: "Fortsätt dagen",
        when: (c) => c.promise("p4_mejl")?.status !== "open" && c.promise("p4_fraga_lena")?.status !== "open",
        resolve: () => ({ next: "P4.slut" }),
      },
    ],
  },
  {
    id: "P4.slut",
    case: "P4",
    title: "Efteråt",
    mode: "prov",
    body: (c) =>
      when(
        c.promise("p4_fraga_lena")?.status === "kept" &&
          notis("Lena: Självklart. Karim tar uppföljningen den 14:e. Bra att du frågade."),
        c.promise("p4_mejl")?.status === "kept" &&
          notis("Ledningsgruppen: Tack för förtydligandet. Hälsa Karim att analysen var bra."),
        c.flag("brutet:p4_mejl") === true || c.flag("brutet:p4_fraga_lena") === true
          ? n("Karim frågar inte igen. Han hälsar, men han berättar inte längre vad han arbetar med.")
          : n("Karim nickar åt dig vid kaffemaskinen och håller upp en kopp: ”Vill du ha?”"),
        tanke("Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick."),
      ),
    choices: [{ id: "tillbaka", label: "Tillbaka till knutpunkten", resolve: () => ({ next: "knut" }) }],
  },
];

// ———————————————————————————————————————————— Knutpunkt och slut

const knut: Scene = {
  id: "knut",
  case: "knut",
  title: "Knutpunkt",
  mode: "ovning",
  knot: true,
  cards: ["metod_prova_fore", "metod_medaljer"],
  body: (c) =>
    when(
      c.visited("S1.start") &&
        !c.visited("P1.start") &&
        !c.visited("P2.start") &&
        !c.visited("P3.start") &&
        n("Kapitlet Leveransen på fredag är slut."),
      !c.visited("S1.start") &&
        n(
          "Kapitel 1, Leveransen på fredag, finns bland förslagen när du vill. Fallen på steg C och D öppnas efter det.",
        ),
      n("Här föreslår spelet nästa steg utifrån vad du har visat hittills. Varje förslag har en motivering."),
      tanke("Läs gärna återblicken först. Den visar vad du visste vid varje beslut och hur valet bedömdes."),
    ),
};

const slut: Scene = {
  id: "slut",
  case: "knut",
  title: "Klart",
  mode: "ovning",
  end: true,
  body: () => [
    n("Omgången är klar."),
    n(
      "Profilen visar vad du har visat, i vilka fall och med vilket stöd. Där det saknas underlag står det så.",
    ),
  ],
};

export const fall: Scene[] = [...p1, ...p2, ...p3, ...p4, knut, slut];
