// Genererad från packages/content/fall/sommaren-igen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_sommaren_igen_variant_md: FallFil = {
  info: {
    id: "V12",
    title: "Sommaren igen",
    arena: "forening",
    ansvar: "fortroendevald",
    karna: "halla",
    uppdrag: "Du är ledamot i styrelsen. Rutinen för felanmälningar under semestern infördes förra året.",
  },
  quest: undefined,
  facts: {
    v12_glider:
      "Tre felanmälningar i juli blev liggande i mer än tre veckor, efter en sommar där allt åtgärdades inom en vecka.",
    v12_orsak:
      "Ledamoten som hade felanmälningarna förra sommaren flyttade i våras, och ingen tog över. Rutinen stod bara i ett gammalt protokoll.",
    v12_dok:
      "Underlag: Protokoll från styrelsemötet i augusti förra året, § 6 | Styrelsen beslutar att en ledamot har felanmälningarna under fastighetsskötarens semesterveckor. ¶ Felanmälningar ska åtgärdas eller beställas inom en vecka. ¶ Rutinen följs upp efter sommaren.",
  },
  characters: {
    ali: {
      id: "ali",
      name: "Ali Yilmaz",
      role: "ny ledamot i styrelsen",
      mandate: "Invald i våras. Har frågat vad som gäller i sommar, men inte fått något svar.",
    },
  },
  start: false,
  offer: {
    id: "o-V12",
    scene: "V12.start",
    kind: "prov",
    skill: "F4",
    crits: ["H1", "H2", "H3"],
    label: "Nytt prov: Sommaren igen",
    karna: "halla",
  },
  scenes: [
    {
      id: "V12.start",
      case: "V12",
      title: "Augusti",
      mode: "prov",
      setClock: 313620,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v12_dok" }],
      body: (c) => [
        { text: "Ordföranden Gun säger på styrelsemötet att sommaren har varit lugn. Ingen har klagat." },
        {
          text: "Ni sitter i föreningslokalen i källaren, där det alltid är lite för kallt och luktar tvättmedel från tvättstugan bredvid. Någon har tagit med kanelbullar. Ali sitter längst ut och antecknar i ett nytt block.",
        },
        {
          text: "Gun bläddrar vidare i dagordningen. ”Då var det rutinen för semesterveckorna. Den verkar fungera, så den kan vi bocka av. Punkt sju.”",
        },
        ...(c.attempt() > 1
          ? [
              {
                kind: "tanke" as const,
                text: "Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.",
              },
            ]
          : []),
        ...(!(c.attempt() > 1)
          ? [{ kind: "tanke" as const, text: "Provläge: inga ledtrådar och inga omval." }]
          : []),
      ],
      choices: [
        {
          id: "kolla",
          label:
            "Gå igenom sommarens felanmälningar och när de åtgärdades, och fråga två som felanmält hur det gick",
          detail:
            "En timme, och ingen har bett dig om det. Det kan se ut som att du inte litar på det ni byggde.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [{ t: "learn", who: ["du"], fact: "v12_glider" }],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "visat",
                why: "Du tog reda på det med både uppgifter och dem som använder rutinen. Att ingen klagat säger inget om att den används.",
              },
            ],
            next: "V12.orsak",
            log: "Du tog reda på om rutinen används.",
          }),
        },
        {
          id: "anta",
          label: "Hålla med Gun om att det verkar ha fungerat, eftersom ingen har klagat",
          detail: "Ingen tid. Det har fungerat hittills, och ni byggde det tillsammans.",
          resolve: () => ({
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "ej",
                why: "Att ingen klagar är vad man ser både när en rutin fungerar och när ingen längre använder den.",
              },
            ],
            next: "V12.orsak",
            log: "Du antog att rutinen fungerar.",
          }),
        },
        {
          id: "paminn",
          label: "Skriv i nyhetsbrevet att man ska felanmäla som vanligt",
          detail: "Fem minuter, och alla ser att det fortfarande gäller.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "delvis",
                why: "Påminnelsen kan hjälpa, men du vet inte om rutinen används eller varför den inte gör det.",
              },
            ],
            next: "V12.orsak",
            log: "Du skickade en påminnelse.",
          }),
        },
      ],
    },
    {
      id: "V12.orsak",
      case: "V12",
      title: "Varför den glider",
      mode: "prov",
      setClock: 316530,
      body: (c) => [
        {
          text: "Det är onsdag kväll. Du har lånat pärmen med felanmälningar från Gun och sitter vid köksbordet med den uppslagen. Ali har lovat att ringa när han kommit hem från jobbet.",
        },
        ...(c.knows("du", "v12_glider")
          ? [{ kind: "tanke" as const, text: "Tre felanmälningar låg i mer än tre veckor i juli." }]
          : []),
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga Ali, som är ny i styrelsen, vad han visste om sommarens felanmälningar",
          detail: "En kvart, och svaret kan vara att det inte fungerar alls. Då har du ett problem till.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "learn", who: ["du"], fact: "v12_orsak" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "visat",
                why: "Du frågade någon som använder rutinen i dag innan du skärpte något. Det var så du fick veta vad som ändrats.",
              },
            ],
            next: "V12.agarskap",
            log: "Du frågade vad som ändrats.",
          }),
        },
        {
          id: "skarp",
          label: "Föreslå att styrelsen beslutar att felanmälningar alltid ska åtgärdas inom en vecka",
          detail: "Tio minuter. Tydligt, och ingen kan missförstå vad som gäller.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "ej",
                why: "Du skärpte kravet innan du visste varför rutinen inte följs. De som aldrig hört talas om den får ett krav utan förklaring.",
              },
            ],
            next: "V12.agarskap",
            log: "Du skärpte kraven.",
          }),
        },
        {
          id: "kontroll",
          label: "Föreslå att Gun går igenom felanmälningarna varje vecka på sommaren",
          detail: "Kostar Gun en kväll i veckan under semestern. Det blir gjort, av någon som har mandatet.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "delvis",
                why: "Kontrollen kan få fart på rutinen, men du vet inte varför den glider. Om orsaken finns kvar glider den igen.",
              },
            ],
            next: "V12.agarskap",
            log: "Du lade till en kontroll.",
          }),
        },
      ],
    },
    {
      id: "V12.agarskap",
      case: "V12",
      title: "Vem som håller i den",
      mode: "prov",
      setClock: 323700,
      body: (c) => [
        {
          text: "Det är måndag igen, och styrelsen samlas i källaren. Gun har satt rutinen som punkt tre på dagordningen, med en fråga efter: ”Hur gör vi framöver?”",
        },
        ...(c.knows("du", "v12_orsak")
          ? [
              {
                who: "ali",
                text: "”Jag frågade i juni vem som hade felanmälningarna i sommar. Ingen visste. Jag kan ta det nästa år.”",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "lamna",
          label:
            "Skriv in rutinen i styrelsens årshjul, låt Ali äga den nästa sommar och bestäm en genomgång på styrelsemötet i september",
          detail: "Två timmar nu, och den du lämnar över till har inte bett om det.",
          minutes: 120,
          resolve: () => ({
            minutes: 120,
            effects: [{ t: "set", k: "v12_bra", v: true }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "visat",
                why: "Rutinen justerades med dem som använder den, någon på plats äger den, och det finns ett datum för nästa uppföljning.",
              },
            ],
            next: "V12.slut",
            log: "Du lämnade rutinen till någon på plats, med en bestämd uppföljning.",
          }),
        },
        {
          id: "sjalv",
          label: "Lova Gun att du själv tar felanmälningarna varje sommar",
          detail:
            "Kostar dig semesterveckorna varje år. Du vet att det blir gjort, och ingen annan behöver belastas.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Det finns en uppföljning, men rutinen vilar på en person som inte finns där den används.",
              },
            ],
            next: "V12.slut",
            log: "Du lovade att själv följa upp.",
          }),
        },
        {
          id: "stang",
          label:
            "Föreslå att styrelsen lämnar felanmälningar helt till fastighetsskötaren, också på semestern",
          detail: "Ingenting nu, och ni har gjort det ni skulle. Allt behöver inte följas upp för alltid.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "ej",
                why: "Rutinen slutade användas av skäl som går att åtgärda. Att ta bort den tar bort det som fungerade.",
              },
            ],
            next: "V12.slut",
            log: "Du föreslog att rutinen tas bort.",
          }),
        },
      ],
    },
    {
      id: "V12.slut",
      case: "V12",
      title: "Nästa sommar",
      mode: "prov",
      cards: ["kalla_halla", "jamforelse_skarpa_justera"],
      body: (c) => [
        ...(c.is("v12_bra")
          ? [
              {
                text: "Alla felanmälningar under semesterveckorna åtgärdas inom en vecka. Ali har listan, och i juni skickar han själv ut en påminnelse till styrelsen om vem som har vilken vecka.",
              },
            ]
          : []),
        ...(!c.is("v12_bra")
          ? [
              {
                text: "Felanmälningarna blir liggande under semestern igen. I augusti säger Gun att sommaren har varit lugn.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.",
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
