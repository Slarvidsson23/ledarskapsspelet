// Genererad från packages/content/fall/nattdoserna-igen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_nattdoserna_igen_variant_md: FallFil = {
  info: {
    id: "V11",
    title: "Nattdoserna igen",
    arena: "offentlig",
    ansvar: "informell",
    karna: "halla",
    uppdrag: "Du är ombud för patientsäkerhet. Överlämningen klockan 21.30 infördes för ett halvår sedan.",
  },
  quest: undefined,
  facts: {
    v11_glider: "Tre sena nattdoser den senaste månaden, efter fyra månader med högst en.",
    v11_orsak:
      "Två nya på natten har inte fått höra om överlämningen, och raden för nattdoserna försvann när överlämningsmallen byttes i oktober.",
    v11_dok:
      "Underlag: Rutin för kvällsöverlämning, från april | Kl. 21.30 går kvällens och nattens sjuksköterska igenom nattdoserna rad för rad. ¶ Överlämningsmallen har en rad per patient med nattdos. ¶ Avvikelser för sena doser rapporteras samma natt. ¶ Rutinen följs upp efter sex månader. Ansvarig: ombud för patientsäkerhet.",
  },
  characters: {
    leo: {
      id: "leo",
      name: "Leo Sandberg",
      role: "sjuksköterska, ny på natten",
      mandate:
        "Arbetar natt sedan en månad. Kommer från en annan avdelning där man inte har kvällsöverlämning.",
    },
  },
  start: false,
  offer: {
    id: "o-V11",
    scene: "V11.start",
    kind: "prov",
    skill: "F4",
    crits: ["H1", "H2", "H3"],
    label: "Nytt prov: Nattdoserna igen",
    karna: "halla",
  },
  scenes: [
    {
      id: "V11.start",
      case: "V11",
      title: "Ett halvår senare",
      mode: "prov",
      setClock: 262590,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v11_dok" }],
      body: (c) => [
        {
          text: "Enhetschefen Britt säger på morgonmötet att det har varit lugnt med nattdoserna. Ingen har rapporterat något på länge.",
        },
        {
          text: "Morgonmötet hålls stående vid expeditionen, som alltid. Nattpersonalen har gått hem, och dagpasset håller kaffekoppar och telefoner. Någon har ritat en sol på whiteboarden bredvid dagens beläggning.",
        },
        {
          text: "Britt nickar åt dig. ”Överlämningen 21.30 verkar ha satt sig. Bra jobbat. Vi behöver inte ta upp den på arbetsplatsträffen.”",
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
          label: "Gå igenom avvikelserna för de senaste månaderna, och fråga två på natten om överlämningen",
          detail:
            "En timme, och ingen har bett dig om det. Det kan se ut som att du inte litar på det ni byggde.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [{ t: "learn", who: ["du"], fact: "v11_glider" }],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "visat",
                why: "Du tog reda på det med både uppgifter och dem som använder rutinen. Att ingen klagat säger inget om att den används.",
              },
            ],
            next: "V11.orsak",
            log: "Du tog reda på om rutinen används.",
          }),
        },
        {
          id: "anta",
          label: "Hålla med Britt om att det verkar fungera, eftersom inget rapporterats",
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
            next: "V11.orsak",
            log: "Du antog att rutinen fungerar.",
          }),
        },
        {
          id: "paminn",
          label: "Skicka en påminnelse till alla om överlämningen klockan 21.30",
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
            next: "V11.orsak",
            log: "Du skickade en påminnelse.",
          }),
        },
      ],
    },
    {
      id: "V11.orsak",
      case: "V11",
      title: "Varför den glider",
      mode: "prov",
      setClock: 266260,
      body: (c) => [
        {
          text: "Det är onsdag kväll, tjugo i tio. Kvällsöverlämningen har just slutat, och korridoren är halvmörk. Leo sitter kvar vid datorn på expeditionen med överlämningsmallen uppe.",
        },
        ...(c.knows("du", "v11_glider")
          ? [{ kind: "tanke" as const, text: "Tre sena doser på en månad, efter fyra lugna." }]
          : []),
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga Leo, som är ny, hur han gör med nattdoserna vid överlämningen",
          detail: "En kvart, och svaret kan vara att det inte fungerar alls. Då har du ett problem till.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "learn", who: ["du"], fact: "v11_orsak" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "visat",
                why: "Du frågade någon som använder rutinen i dag innan du skärpte något. Det var så du fick veta vad som ändrats.",
              },
            ],
            next: "V11.agarskap",
            log: "Du frågade vad som ändrats.",
          }),
        },
        {
          id: "skarp",
          label: "Skriv till alla att överlämningen är obligatorisk och att avvikelser följs upp",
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
            next: "V11.agarskap",
            log: "Du skärpte kraven.",
          }),
        },
        {
          id: "kontroll",
          label: "Be Britt kontrollera överlämningsprotokollen varje vecka",
          detail: "Kostar Britt en timme i veckan. Det blir gjort, av någon som har mandatet.",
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
            next: "V11.agarskap",
            log: "Du lade till en kontroll.",
          }),
        },
      ],
    },
    {
      id: "V11.agarskap",
      case: "V11",
      title: "Vem som håller i den",
      mode: "prov",
      setClock: 268680,
      body: (c) => [
        {
          text: "Det är fredag eftermiddag. Britt har bokat en halvtimme med dig i sitt rum för att bestämma hur det blir med överlämningen framöver. Hennes kalender är full resten av dagen.",
        },
        ...(c.knows("du", "v11_orsak")
          ? [
              {
                who: "leo",
                text: "”Raden om nattdoserna finns inte i den nya mallen. Jag visste inte att den skulle vara där.”",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "lamna",
          label:
            "Lägg tillbaka raden i mallen tillsammans med nattpersonalen, gör överlämningen till en punkt i introduktionen och låt Leo äga den, med en genomgång med Britt varje månad",
          detail: "Två timmar nu, och den du lämnar över till har inte bett om det.",
          minutes: 120,
          resolve: () => ({
            minutes: 120,
            effects: [{ t: "set", k: "v11_bra", v: true }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "visat",
                why: "Rutinen justerades med dem som använder den, någon på plats äger den, och det finns ett datum för nästa uppföljning.",
              },
            ],
            next: "V11.slut",
            log: "Du lämnade rutinen till någon på plats, med en bestämd uppföljning.",
          }),
        },
        {
          id: "sjalv",
          label: "Lova Britt att du själv läser alla överlämningsprotokoll varje vecka",
          detail:
            "Kostar dig två timmar i veckan, och du arbetar dag. Du vet att det blir gjort, och ingen annan behöver belastas.",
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
            next: "V11.slut",
            log: "Du lovade att själv följa upp.",
          }),
        },
        {
          id: "stang",
          label: "Föreslå att överlämningen tas bort, eftersom den inte används",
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
            next: "V11.slut",
            log: "Du föreslog att rutinen tas bort.",
          }),
        },
      ],
    },
    {
      id: "V11.slut",
      case: "V11",
      title: "Tre månader senare",
      mode: "prov",
      cards: ["kalla_halla", "jamforelse_skarpa_justera"],
      body: (c) => [
        ...(c.is("v11_bra")
          ? [
              {
                text: "En sen nattdos på tre månader. Raden finns i mallen igen, och Leo visar de nya hur överlämningen går till redan första natten.",
              },
            ]
          : []),
        ...(!c.is("v11_bra")
          ? [
              {
                text: "De sena nattdoserna fortsätter, två eller tre i månaden. På morgonmötena säger ingen något om dem.",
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
