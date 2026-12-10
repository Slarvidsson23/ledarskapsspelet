// Genererad från packages/content/fall/telefonen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_telefonen_variant_md: FallFil = {
  info: {
    id: "V36",
    title: "Väntetiderna på mottagningen",
    arena: "offentlig",
    ansvar: "medarbetare",
    karna: "initiativet",
    uppdrag:
      "Du är sjuksköterska på en vårdcentral. Patienterna klagar på väntetider i telefon, och alla på mötet är överens om att något måste göras.",
  },
  quest: undefined,
  facts: {
    v36_behov:
      "Hälften av alla samtal kommer mellan 8.00 och 8.30, och då svarar två sjuksköterskor. Efter tio svarar fyra, och kön är tom.",
    v36_dok:
      "Underlag: Telefonstatistiken, mars | Samtal 08.00–08.30: 48 %. Svarande: 2. ¶ Samtal 10.00–12.00: 12 %. Svarande: 4. ¶ Snittväntetid 08.00–08.30: 41 minuter. ¶ Klagomål: 37 om telefonen.",
  },
  characters: {
    tor: {
      id: "tor",
      name: "Tor Ekblad",
      role: "verksamhetschef",
      mandate: "Beslutar om bemanning och hur telefontiderna läggs.",
    },
  },
  start: false,
  offer: {
    id: "o-V36",
    scene: "V36.start",
    kind: "prov",
    skill: "F8",
    crits: ["T1", "T2", "T3"],
    label: "Steg B, prov: Väntetiderna på mottagningen",
    karna: "initiativet",
  },
  scenes: [
    {
      id: "V36.start",
      case: "V36",
      title: "Arbetsplatsträffen",
      mode: "prov",
      setClock: 136140,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v36_dok" }],
      body: (c) => [
        {
          text: "Arbetsplatsträffen hålls i fikarummet med solen i ögonen. Alla har sagt att telefonen är ett problem. Du har länge velat införa en chattfunktion för patienter; du har läst om det och vet hur det ska fungera.",
        },
        { who: "tor", text: "”Vi är överens. Vad gör vi med telefonen?”" },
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
          id: "roligt",
          label: "Föreslå att ni inför chatt för patienterna",
          detail:
            "Du kan det och har tänkt på det länge. Det svarar på något som är sant, och det är roligt.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F8",
                crit: "T3",
                level: "ej",
                why: "Det är ett initiativ du själv tycker är viktigt. Underlaget visar att det som kostar är något annat, och mindre.",
              },
            ],
            next: "V36.omfang",
            log: "Du föreslog det du helst ville göra.",
          }),
        },
        {
          id: "kansla",
          label: "Föreslå att ni anställer en till sjuksköterska",
          detail: "Det tar sig an något som alla har känt. Om det är det som kostar vet ingen.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F8",
                crit: "T3",
                level: "delvis",
                why: "Det är närmare behovet, men det svarar mot en känsla, inte mot det underlaget visar.",
              },
            ],
            next: "V36.omfang",
            log: "Du föreslog något som svarar på en känsla.",
          }),
        },
        {
          id: "underlag",
          label:
            "Peka på statistiken: hälften ringer före halv nio, när två svarar. Föreslå att fler svarar då",
          detail: "Du har läst underlaget, och det betyder att du inte föreslår det du helst vill.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "v36_behov" },
              { t: "set", k: "v36_ratt", v: true },
            ],
            observe: [
              {
                skill: "F8",
                crit: "T3",
                level: "visat",
                why: "Underlaget visar var det kostar, och initiativet svarar mot det, inte mot det som vore roligast.",
              },
            ],
            next: "V36.omfang",
            log: "Du pekade på det underlaget visar.",
          }),
        },
      ],
    },
    {
      id: "V36.omfang",
      case: "V36",
      title: "Hur konkret",
      mode: "prov",
      setClock: 136180,
      body: () => [{ text: "Tor skriver på whiteboarden. ”Bra. Hur gör vi konkret?”" }],
      choices: [
        {
          id: "borde",
          label: "”Vi borde prioritera telefonen mer.”",
          detail: "Inget löfte som kan brytas, och alla håller med. Det har sagts förut.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F8",
                crit: "T1",
                level: "ej",
                why: "”Vi borde” har ingen omfattning, ingen tid och ingen som gör det.",
              },
            ],
            next: "V36.forma",
            log: "Du sa att ni borde göra något.",
          }),
        },
        {
          id: "stort",
          label: "”Vi gör om hela schemat för hela mottagningen.”",
          detail: "Det visar att du menar allvar. Det är för stort för att någon ska kunna säga ja i dag.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F8",
                crit: "T1",
                level: "delvis",
                why: "Förslaget har en riktning, men det är för stort för att pröva och tar över beslut som inte är era.",
              },
            ],
            next: "V36.forma",
            log: "Du föreslog något stort.",
          }),
        },
        {
          id: "prova",
          label:
            "”I fyra veckor flyttar två av oss sin administrationstid från halv nio till tio och svarar i telefon i stället. Jag är en av dem. Vi tittar på väntetiderna efter fyra veckor.”",
          detail: "Du lovar själv något du kan misslyckas med inför alla.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F8",
                crit: "T1",
                level: "visat",
                why: "Ett nästa steg med omfattning, tid och någon som gör det, och en punkt då ni vet om det hjälpte.",
              },
            ],
            next: "V36.forma",
            log: "Du föreslog ett avgränsat försök.",
          }),
        },
      ],
    },
    {
      id: "V36.forma",
      case: "V36",
      title: "Efter mötet",
      mode: "prov",
      setClock: 136230,
      body: () => [
        { text: "Mötet slutade utan beslut. Du har behörighet att ändra telefonschemat i systemet." },
      ],
      choices: [
        {
          id: "kor",
          label: "Ändra telefonschemat i systemet från måndag",
          detail: "Det blir av, och ingen behöver ta ställning till något.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F8",
                crit: "T2",
                level: "ej",
                why: "Du genomförde innan den som beslutar och gruppen kunnat säga ja, nej eller ändra.",
              },
            ],
            next: "V36.slut",
            log: "Du satte igång själv.",
          }),
        },
        {
          id: "fraga_alla",
          label: "Skriv i personalens chatt: ”Vad vill ni göra med telefonen?”",
          detail: "Alla får säga sitt, och ingen kan säga att du tog över.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F8",
                crit: "T2",
                level: "delvis",
                why: "Frågan är öppen för alla men föreslår ingenting. Ingen vet vad de säger ja eller nej till.",
              },
            ],
            next: "V36.slut",
            log: "Du frågade alla vad de ville.",
          }),
        },
        {
          id: "forankra",
          label:
            "Skicka förslaget till Tor med statistiken, och fråga en kollega om hon är med. Be om svar före fredag",
          detail: "Tio minuter, och svaret kan bli nej eller en ändring som gör förslaget mindre ditt.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "v36_forankrat", v: true }],
            observe: [
              {
                skill: "F8",
                crit: "T2",
                level: "visat",
                why: "Den som beslutar fick ett tydligt förslag hen kan säga ja, nej eller ändra till, och gruppen visste vad som föreslogs och till när.",
              },
            ],
            next: "V36.slut",
            log: "Du skickade förslaget till den som beslutar och sedan till gruppen.",
          }),
        },
      ],
    },
    {
      id: "V36.slut",
      case: "V36",
      title: "Fyra veckor senare",
      mode: "prov",
      setClock: 176460,
      cards: ["kalla_initiativ", "jamforelse_roligt_behov"],
      body: (c) => [
        ...(c.is("v36_forankrat") && c.is("v36_ratt")
          ? [
              {
                text: "Snittväntetiden före halv nio är tolv minuter. Klagomålen om telefonen är fyra på en månad. Tor har satt upp statistiken på väggen.",
              },
            ]
          : []),
        ...(!c.is("v36_forankrat")
          ? [{ text: "Väntetiderna är desamma. Två patienter har klagat hos regionen." }]
          : []),
        ...(c.is("v36_forankrat") && !c.is("v36_ratt")
          ? [{ text: "Ni har prövat det ni bestämde. Väntetiderna är ungefär desamma som förut." }]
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
