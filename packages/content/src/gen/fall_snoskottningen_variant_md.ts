// Genererad från packages/content/fall/snoskottningen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_snoskottningen_variant_md: FallFil = {
  info: {
    id: "V42",
    title: "Halkan vid entrén",
    arena: "offentlig",
    ansvar: "chef",
    karna: "overenskommelsen",
    uppdrag:
      "Du är biträdande rektor. Två elever har halkat vid huvudentrén den här veckan, alla vet om det, och ledningsmötet håller på att ta slut.",
  },
  quest: undefined,
  facts: {
    v42_olika:
      "Rolf menar att Gerda sandar varje morgon själv. Gerda menar att hon beställer sandning av fastighetsavdelningen, som har avtal och ansvar för halkan.",
    v42_dok:
      "Underlag: Tillbudsrapporter, vecka 3 | Måndag: elev halkade vid huvudentrén, skrubbsår. ¶ Torsdag: elev halkade, stukad handled. ¶ Avtal: fastighetsavdelningen ansvarar för snöröjning och sandning före 07.00. ¶ Mötet slutar 15.00. Klockan är 14.54.",
  },
  characters: {
    gerda: {
      id: "gerda",
      name: "Gerda Lundin",
      role: "skolans vaktmästare",
      mandate: "Har kontakten med kommunens fastighetsavdelning. Börjar sex på morgonen.",
    },
    rolf: { id: "rolf", name: "Rolf Karlsson", role: "rektor", mandate: "Beslutar om skolans budget." },
  },
  start: false,
  offer: {
    id: "o-V42",
    scene: "V42.start",
    kind: "prov",
    skill: "F10",
    crits: ["V1", "V2", "V3"],
    label: "Steg B, prov: Halkan vid entrén",
    karna: "overenskommelsen",
  },
  scenes: [
    {
      id: "V42.start",
      case: "V42",
      title: "Övriga frågor",
      mode: "prov",
      setClock: 26814,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v42_dok" }],
      body: (c) => [
        {
          text: "Ledningsgruppen sitter i rektors rum med fönster mot skolgården, där det ligger blank is. Alla har sett eleven med armbågen i ett mitella. Gerda är med på mötet för första gången.",
        },
        { who: "rolf", text: "”Det här måste vi ta tag i. Vi hjälps åt.”" },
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
          id: "alla",
          label: "”Ja, vi hjälps åt. Den som ser is säger till.”",
          detail: "Ingen blir utpekad, och alla kan gå. Det har sagts förut.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "ej",
                why: "När alla tar det tar ingen det. Var och en kan tro att någon annan gör det.",
              },
            ],
            next: "V42.uppfoljning",
            log: "Du avslutade med att ni tar det tillsammans.",
          }),
        },
        {
          id: "fel_agare",
          label: "”Rolf, du är rektor. Kan du ta det?”",
          detail: "En tydlig person. Hen saknar det som behövs för att göra det.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "v42_agare", v: "fel" }],
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "delvis",
                why: "Det finns nu en ägare, men inte den som kan göra det. Nästa steg hänger på någon annan, och det har ingen sagt.",
              },
            ],
            next: "V42.uppfoljning",
            log: "Du gav det till någon som saknar det som behövs.",
          }),
        },
        {
          id: "ratt_agare",
          label:
            "”Gerda, du har kontakten med fastighet. Kan du äga det här till på måndag? Säg om det inte går.”",
          detail: "En minut. Hen har mycket att göra och kan säga nej inför alla.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "v42_agare", v: "ratt" }],
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "visat",
                why: "En namngiven person som kan göra det fick frågan, med en tid och möjlighet att säga nej.",
              },
            ],
            next: "V42.uppfoljning",
            log: "Du bad den som kan göra det att äga det.",
          }),
        },
      ],
    },
    {
      id: "V42.uppfoljning",
      case: "V42",
      title: "Hur ni vet",
      mode: "prov",
      setClock: 26817,
      body: () => [{ text: "Tre minuter kvar. Nästa ledningsmöte är om två veckor." }],
      choices: [
        {
          id: "sen",
          label: "”Vi tar det på nästa ledningsmöte.”",
          detail: "Det står på dagordningen, och ingen behöver göra något extra. Det är långt dit.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F10",
                crit: "V2",
                level: "delvis",
                why: "Det finns en tid, men den är så långt bort att ingen vet förrän då om något har hänt.",
              },
            ],
            next: "V42.samma",
            log: "Du satte uppföljningen långt fram.",
          }),
        },
        {
          id: "oppen",
          label: "”Säg till om det blir fler tillbud.”",
          detail: "Inget att boka in. Det har ingen tid och ingen som frågar.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F10",
                crit: "V2",
                level: "ej",
                why: "Uppföljningen lämnas öppen. Ingen vet när ni ser om det blivit gjort.",
              },
            ],
            next: "V42.samma",
            log: "Du lämnade uppföljningen öppen.",
          }),
        },
        {
          id: "bestamd",
          label: "”Skriv till mig på måndag klockan sju om det är sandat, så vet vi. Jag ringer dig annars.”",
          detail: "Du lovar att fråga, och om det inte kommit får du påminna någon som har mycket att göra.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "v42_uppfoljning", v: true }],
            observe: [
              {
                skill: "F10",
                crit: "V2",
                level: "visat",
                why: "Uppföljningen har en tid, en plats och någon som frågar om den uteblir.",
              },
            ],
            next: "V42.samma",
            log: "Du bestämde en tid och sa att du frågar annars.",
          }),
        },
      ],
    },
    {
      id: "V42.samma",
      case: "V42",
      title: "Sanden",
      mode: "prov",
      setClock: 26819,
      body: () => [
        { text: "Rolf tittar ut på isen." },
        { who: "rolf", text: "”Bra. Då sandar vi varje morgon.”" },
        { who: "gerda", text: "”Jag ser till att det blir sandat.”" },
      ],
      choices: [
        {
          id: "tack",
          label: "”Perfekt. Tack.”",
          detail: "Mötet slutar i tid, och det låter löst.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F10",
                crit: "V3",
                level: "ej",
                why: "Ni utgår från att ni menar samma sak, trots ett tecken på motsatsen.",
              },
            ],
            next: "V42.slut",
            log: "Du tackade och avslutade.",
          }),
        },
        {
          id: "alla_med",
          label: "”Är alla med på det?”",
          detail: "En sekund, och alla får chansen. Alla säger ja.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F10",
                crit: "V3",
                level: "delvis",
                why: "Du frågade, men på ett sätt där svaret alltid blir ja.",
              },
            ],
            next: "V42.slut",
            log: "Du frågade om alla var med.",
          }),
        },
        {
          id: "stam_av",
          label:
            "”Så att vi menar samma: sandar Gerda själv, eller beställer hon av fastighet, som har avtalet?”",
          detail: "Mötet drar över, och någon kan uppleva att du ifrågasätter.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "v42_olika" },
              { t: "set", k: "v42_samma", v: true },
            ],
            observe: [
              {
                skill: "F10",
                crit: "V3",
                level: "visat",
                why: "Du sa med egna ord vad som bestämts och frågade om det stämmer. Då kom det fram att ni menade olika saker.",
              },
            ],
            next: "V42.slut",
            log: "Du stämde av vad ni menade.",
          }),
        },
      ],
    },
    {
      id: "V42.slut",
      case: "V42",
      title: "Två veckor senare",
      mode: "prov",
      setClock: 46980,
      cards: ["kalla_overenskommelse", "jamforelse_ja_samma"],
      body: (c) => [
        ...(c.is("v42_samma")
          ? [
              {
                text: "Fastighet sandar före sju varje morgon, enligt avtalet. Gerda har ett nummer att ringa när de inte kommit. Inga fler tillbud.",
              },
            ]
          : []),
        ...(!c.is("v42_samma")
          ? [
              {
                text: "Gerda sandar själv på morgnarna med en hink, när hon hinner. En tredje elev halkade på onsdagen.",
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
