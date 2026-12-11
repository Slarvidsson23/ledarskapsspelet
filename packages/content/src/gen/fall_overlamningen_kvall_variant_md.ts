// Genererad från packages/content/fall/overlamningen-kvall.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_overlamningen_kvall_variant_md: FallFil = {
  info: {
    id: "V38",
    title: "Överlämningen på kvällen",
    arena: "offentlig",
    ansvar: "medarbetare",
    karna: "aterkopplingen",
    uppdrag:
      "Du är sjuksköterska på en vårdavdelning. En kollega har gått hem utan muntlig överlämning tre kvällar, och en patients nya smärtlindring missades.",
  },
  quest: undefined,
  facts: {
    v38_orsak:
      "Kim hämtar sitt barn på förskolan, som stänger 16.30 sedan i höstas. När överlämningen drar ut på tiden skriver hon i journalen och går.",
    v38_dok:
      "Underlag: Dina anteckningar | Måndag, tisdag, torsdag: Kim gick 16.00 utan muntlig överlämning. ¶ Torsdag: sal 6 fick ny smärtlindring 15.30, stod i journalen men nämndes inte. Patienten fick vänta till 20.00. ¶ Överlämning enligt rutin: 15.45–16.00, muntligt.",
  },
  characters: {
    kim_l: {
      id: "kim_l",
      name: "Kim Lärka",
      role: "sjuksköterska på dagpasset",
      mandate: "Har arbetat på avdelningen i sju år. Slutar 16.00.",
    },
  },
  start: false,
  offer: {
    id: "o-V38",
    scene: "V38.start",
    kind: "prov",
    skill: "F9",
    crits: ["E1", "E2", "E3", "E4"],
    label: "Steg B, prov: Överlämningen på kvällen",
    karna: "aterkopplingen",
  },
  scenes: [
    {
      id: "V38.start",
      case: "V38",
      title: "Torsdag kväll",
      mode: "prov",
      setClock: 408750,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v38_dok" }],
      body: (c) => [
        {
          text: "Patienten i sal 6 sover äntligen. Hon hade ont i fyra timmar innan du hittade ordinationen i journalen. Kim har redan gått för länge sedan. Morgonmötet är klockan sju, med alla och avdelningschefen.",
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
          id: "oppet",
          label: "Ta upp det på morgonmötet, så att alla förstår att överlämningen måste hållas",
          detail: "Det är så det brukar gå till, och alla vet ändå.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v38_forum", v: "oppet" }],
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "ej",
                why: "Det gäller en kollega, och hen har inte fått säga något än. Inför andra blir det en sak om hens ansikte.",
              },
            ],
            next: "V38.orden",
            log: "Du tog upp det inför andra.",
          }),
        },
        {
          id: "via",
          label: "Skriv till avdelningschefen och be henne ta det med Kim",
          detail: "Det är någon annans ansvar, och du slipper. Kollegan får det i andra hand.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v38_forum", v: "via" }],
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "delvis",
                why: "Den du går till kan behöva veta, men det gäller er, och du har inte pratat med kollegan själv.",
              },
            ],
            next: "V38.orden",
            log: "Du bad någon annan ta det.",
          }),
        },
        {
          id: "enskilt",
          label: "Skriv till Kim och fråga om ni kan ses tio minuter före hennes pass i morgon, ni två",
          detail: "Det dröjer, och ingen annan får veta något i dag.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "v38_forum", v: "enskilt" }],
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "visat",
                why: "Det gäller er, och kollegan har inte fått säga något. Ett samtal utan publik gör att hen kan svara ärligt. Andra kan få veta sedan, om det behövs.",
              },
            ],
            next: "V38.orden",
            log: "Du tog det enskilt.",
          }),
        },
      ],
    },
    {
      id: "V38.orden",
      case: "V38",
      title: "Vad du säger",
      mode: "prov",
      setClock: 409420,
      body: (c) => [
        ...(c.flag("v38_forum") === "oppet"
          ? [
              {
                text: "Det blev tyst på morgonmötet. Avdelningschefen sa att hon tar det. Efteråt hamnar du bredvid Kim vid läkemedelsrummet.",
              },
            ]
          : []),
        ...(c.flag("v38_forum") === "via"
          ? [
              {
                text: "Avdelningschefen svarade att hon tar det nästa vecka. På morgonen hamnar du ändå bredvid Kim vid läkemedelsrummet.",
              },
            ]
          : []),
        ...(c.flag("v38_forum") === "enskilt"
          ? [{ text: "Ni står i personalrummet. Kim har inte tagit av sig jackan." }]
          : []),
        { who: "kim_l", text: "”Det gäller sal 6, va?”" },
      ],
      choices: [
        {
          id: "person",
          label: "”Kim, du är så noggrann annars, men överlämningen verkar du inte prioritera.”",
          detail: "Vänligt inslaget och kort. Men det handlar om vem hen är.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F9",
                crit: "E1",
                level: "ej",
                why: "Det är ett omdöme om personen, inte en beskrivning av vad hen gjorde. Det ger något att försvara.",
              },
              {
                skill: "F9",
                crit: "E2",
                level: "ej",
                why: "Du sa inte vad det leder till, så hen vet inte varför det spelar roll.",
              },
            ],
            next: "V38.svaret",
            log: "Du sa något om hur kollegan är.",
          }),
        },
        {
          id: "vag",
          label: "”Överlämningarna har varit lite korta. Det påverkar kvällen.”",
          detail: "Mjukt. Hen vet inte vad du syftar på.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F9",
                crit: "E1",
                level: "delvis",
                why: "Du sa inget om personen, men beskrev inte heller vad som hände.",
              },
              {
                skill: "F9",
                crit: "E2",
                level: "delvis",
                why: "Följden är så vag att den inte säger för vem eller hur.",
              },
            ],
            next: "V38.svaret",
            log: "Du sa det vagt.",
          }),
        },
        {
          id: "konkret",
          label:
            "”Tre kvällar den här veckan gick du klockan fyra utan muntlig överlämning. I går missade jag sal 6:s nya smärtlindring, och hon hade ont till åtta.”",
          detail: "Exakt, och det kan låta som att du har fört bok.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F9",
                crit: "E1",
                level: "visat",
                why: "Du beskrev vad som hände, utan att säga något om vem hen är.",
              },
              { skill: "F9", crit: "E2", level: "visat", why: "Du sa vad det leder till och för vem." },
            ],
            next: "V38.svaret",
            log: "Du beskrev vad som hänt och vad det ledde till.",
          }),
        },
      ],
    },
    {
      id: "V38.svaret",
      case: "V38",
      title: "Förskolan",
      mode: "prov",
      setClock: 409425,
      body: () => [
        { text: "Kim sätter sig på bänken." },
        { who: "kim_l", text: "”Förskolan stänger halv fem nu. Om överlämningen drar ut hinner jag inte.”" },
      ],
      choices: [
        {
          id: "dom",
          label: "”Då flyttar vi överlämningen till kvart i, så att du hinner.”",
          detail: "Tydligt, och det löser problemet om det går. Hen har inte fått säga om det går.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F9",
                crit: "E3",
                level: "ej",
                why: "Du gav en dom eller lösning utan att fråga efter hens bild av vad som går.",
              },
            ],
            next: "V38.slut",
            log: "Du sa vad hen ska göra.",
          }),
        },
        {
          id: "slapp",
          label: "”Det förstår jag. Vi låter det vara.”",
          detail: "Det lättar för er båda. Det som ledde till det finns kvar.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F9",
                crit: "E3",
                level: "ej",
                why: "Du lyssnade, men sa inte vad som behöver bli annorlunda.",
              },
            ],
            next: "V38.slut",
            log: "Du släppte saken.",
          }),
        },
        {
          id: "fraga",
          label:
            "”Jag behöver få det viktigaste muntligt innan du går. Vad skulle göra det möjligt för dig?”",
          detail: "Fem minuter till, och svaret kan kosta dig tid.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "v38_orsak" },
              { t: "set", k: "v38_plan", v: true },
            ],
            observe: [
              {
                skill: "F9",
                crit: "E3",
                level: "visat",
                why: "Du sa vad som behöver ändras och frågade efter hens bild av vad som går. Hen kunde föreslå något själv.",
              },
            ],
            next: "V38.slut",
            log: "Du sa vad du behöver och frågade vad som skulle hjälpa.",
          }),
        },
      ],
    },
    {
      id: "V38.slut",
      case: "V38",
      title: "Två veckor senare",
      mode: "prov",
      setClock: 430080,
      cards: ["kalla_aterkoppling", "jamforelse_oppet_enskilt"],
      body: (c) => [
        ...(c.is("v38_plan")
          ? [
              {
                text: "Kim börjar överlämningen 15.35 och tar de nya ordinationerna först. Avdelningschefen har flyttat hennes pass tio minuter. Ingen kvällspatient har väntat på en ordination sedan dess.",
              },
            ]
          : []),
        ...(!c.is("v38_plan")
          ? [{ text: "Kim går klockan fyra. Kvällspersonalen läser journalen i en kvart innan de börjar." }]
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
