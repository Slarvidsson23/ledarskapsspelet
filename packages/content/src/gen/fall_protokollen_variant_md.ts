// Genererad från packages/content/fall/protokollen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_protokollen_variant_md: FallFil = {
  info: {
    id: "V37",
    title: "Protokollen som kom sent",
    arena: "forening",
    ansvar: "fortroendevald",
    karna: "aterkopplingen",
    uppdrag:
      "Du är ordförande i en förening. Sekreteraren har skickat de tre senaste protokollen veckor för sent, och ett beslut hann inte bli känt före en tidsfrist.",
  },
  quest: undefined,
  facts: {
    v37_orsak:
      "Yngves dator gick sönder i augusti. Han renskriver protokollen på bibliotekets dator, som han bara kommer åt på lördagar.",
    v37_dok:
      "Underlag: Styrelsens protokoll, hösten | Möte 3 sep: protokoll utskickat 2 okt. ¶ Möte 1 okt: protokoll utskickat 29 okt. ¶ Möte 5 nov: inget protokoll än (24 nov). ¶ Beslut 1 okt: ansökan om kommunbidrag senast 20 okt. Ingen skickade den.",
  },
  characters: {
    yngve: {
      id: "yngve",
      name: "Yngve Dal",
      role: "sekreterare",
      mandate: "Har varit sekreterare i fyra år. Skriver protokollen för hand och renskriver hemma.",
    },
  },
  start: false,
  offer: {
    id: "o-V37",
    scene: "V37.start",
    kind: "prov",
    skill: "F9",
    crits: ["E1", "E2", "E3", "E4"],
    label: "Steg B, prov: Protokollen som kom sent",
    karna: "aterkopplingen",
  },
  scenes: [
    {
      id: "V37.start",
      case: "V37",
      title: "Kommunbidraget",
      mode: "prov",
      setClock: 474840,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v37_dok" }],
      body: (c) => [
        {
          text: "Mejlet från kommunen är kort: ansökan om bidrag kom aldrig in, och föreningen får inget i år. Beslutet att söka togs i oktober. Kassören säger att han aldrig såg protokollet i tid. Styrelsemöte är på torsdag, och alla kommer att fråga.",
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
          label: "Ta upp det på torsdagens möte, inför styrelsen, så att alla ser att det tas på allvar",
          detail: "Det är så det brukar gå till, och alla vet ändå.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v37_forum", v: "oppet" }],
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "ej",
                why: "Det gäller en kollega, och hen har inte fått säga något än. Inför andra blir det en sak om hens ansikte.",
              },
            ],
            next: "V37.orden",
            log: "Du tog upp det inför andra.",
          }),
        },
        {
          id: "via",
          label: "Be vice ordföranden prata med Yngve, hon känner honom bäst",
          detail: "Det är någon annans ansvar, och du slipper. Kollegan får det i andra hand.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v37_forum", v: "via" }],
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "delvis",
                why: "Den du går till kan behöva veta, men det gäller er, och du har inte pratat med kollegan själv.",
              },
            ],
            next: "V37.orden",
            log: "Du bad någon annan ta det.",
          }),
        },
        {
          id: "enskilt",
          label: "Ring Yngve och fråga om ni kan ta en kaffe före torsdag, ni två",
          detail: "Det dröjer, och ingen annan får veta något i dag.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "v37_forum", v: "enskilt" }],
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "visat",
                why: "Det gäller er, och kollegan har inte fått säga något. Ett samtal utan publik gör att hen kan svara ärligt. Andra kan få veta sedan, om det behövs.",
              },
            ],
            next: "V37.orden",
            log: "Du tog det enskilt.",
          }),
        },
      ],
    },
    {
      id: "V37.orden",
      case: "V37",
      title: "Vad du säger",
      mode: "prov",
      setClock: 477240,
      body: (c) => [
        ...(c.flag("v37_forum") === "oppet"
          ? [
              {
                text: "Det blev tyst på mötet. Yngve sa att han förstod. Efteråt står han kvar vid kapprummet när du går, och ni hamnar bredvid varandra.",
              },
            ]
          : []),
        ...(c.flag("v37_forum") === "via"
          ? [
              {
                text: "Vice ordföranden sa att hon skulle ta det, men inte när. Ni ses ändå på konditoriet, för det var redan bokat.",
              },
            ]
          : []),
        ...(c.flag("v37_forum") === "enskilt"
          ? [
              {
                text: "Ni sitter på konditoriet vid torget. Yngve har beställt en wienerbröd och delar den i två.",
              },
            ]
          : []),
        { who: "yngve", text: "”Det är protokollen, va?”" },
      ],
      choices: [
        {
          id: "person",
          label: "”Yngve, du gör ett fint jobb som sekreterare, men du är långsam med protokollen.”",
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
            next: "V37.svaret",
            log: "Du sa något om hur kollegan är.",
          }),
        },
        {
          id: "vag",
          label: "”Protokollen har dröjt lite. Det ställer till det ibland.”",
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
            next: "V37.svaret",
            log: "Du sa det vagt.",
          }),
        },
        {
          id: "konkret",
          label:
            "”De tre senaste protokollen kom ut fyra veckor efter mötet. Kassören såg inte beslutet om bidraget i tid, och nu får vi inget i år.”",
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
            next: "V37.svaret",
            log: "Du beskrev vad som hänt och vad det ledde till.",
          }),
        },
      ],
    },
    {
      id: "V37.svaret",
      case: "V37",
      title: "Datorn",
      mode: "prov",
      setClock: 477250,
      body: () => [
        { text: "Yngve lägger ner gaffeln." },
        { who: "yngve", text: "”Datorn gick sönder i augusti. Jag skriver på biblioteket på lördagar.”" },
      ],
      choices: [
        {
          id: "dom",
          label: "”Då turas vi om att skriva protokollen i vår, så slipper du stressen.”",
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
            next: "V37.slut",
            log: "Du sa vad hen ska göra.",
          }),
        },
        {
          id: "slapp",
          label: "”Det förstår jag. Då är det inget mer med det.”",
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
            next: "V37.slut",
            log: "Du släppte saken.",
          }),
        },
        {
          id: "fraga",
          label: "”Jag behöver att besluten kommer ut inom en vecka. Vad skulle göra det möjligt för dig?”",
          detail: "Fem minuter till, och svaret kan kosta dig tid.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "v37_orsak" },
              { t: "set", k: "v37_plan", v: true },
            ],
            observe: [
              {
                skill: "F9",
                crit: "E3",
                level: "visat",
                why: "Du sa vad som behöver ändras och frågade efter hens bild av vad som går. Hen kunde föreslå något själv.",
              },
            ],
            next: "V37.slut",
            log: "Du sa vad du behöver och frågade vad som skulle hjälpa.",
          }),
        },
      ],
    },
    {
      id: "V37.slut",
      case: "V37",
      title: "Januari",
      mode: "prov",
      setClock: 25740,
      cards: ["kalla_aterkoppling", "jamforelse_oppet_enskilt"],
      body: (c) => [
        ...(c.is("v37_plan")
          ? [
              {
                text: "Föreningen har lånat ut en gammal bärbar dator till Yngve. Protokollet från januari kom ut dagen efter mötet. Besluten står överst, i fetstil.",
              },
            ]
          : []),
        ...(!c.is("v37_plan")
          ? [
              {
                text: "Protokollet från december har inte kommit än. Kassören för nu egna anteckningar på mötena.",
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
