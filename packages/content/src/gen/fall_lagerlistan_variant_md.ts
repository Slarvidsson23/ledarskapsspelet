// Genererad från packages/content/fall/lagerlistan.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_lagerlistan_variant_md: FallFil = {
  info: {
    id: "V3",
    title: "Lägerlistan",
    arena: "forening",
    ansvar: "informell",
    karna: "skyddad-kalla",
    uppdrag: "Moa såg felet. Siv kan stoppa beställningen, i morgon klockan 10.",
  },
  quest: undefined,
  facts: {
    v3_felet: "Deltagarlistan saknar allergiuppgifterna för två barn. Matbeställningen bygger på listan.",
    v3_grans: "Matbeställningen skickas i morgon klockan 10.",
    v3_okant: "Ni vet inte om fler barn saknar uppgifter.",
    v3_vill: "Moa vill att det framförs som något ledargruppen sett, inte hon själv.",
    v3_dok:
      "Underlag: Deltagarlistan, sommarlägret | 24 barn, 6 ledare. ¶ Kolumnen Allergi/specialkost: ifylld för 9 barn. ¶ Elsa L. och Oskar B.: tomt. ¶ Matbeställningen till Lägergården Tallnäs skickas torsdag 10.00 av ordförande Siv Persson, utifrån listan. ¶ Ansvarig för listan: Kent Åberg.",
  },
  characters: {
    moa: {
      id: "moa",
      name: "Moa Lund",
      role: "ungdomsledare, 17 år",
      mandate:
        "Såg felet i deltagarlistan. Kent har varit hennes ledare sedan hon var tio. Kan inte ändra beställningen.",
    },
    kent: {
      id: "kent",
      name: "Kent Åberg",
      role: "lägeransvarig",
      mandate: "Gjorde deltagarlistan. Utomlands till på söndag med dålig täckning.",
    },
    siv: {
      id: "siv",
      name: "Siv Persson",
      role: "ordförande i föreningen",
      mandate:
        "Skickar matbeställningen till lägergården i morgon klockan 10. Kan ändra eller skjuta upp den.",
    },
  },
  start: false,
  offer: {
    id: "o-V3",
    scene: "V3.start",
    kind: "prov",
    skill: "F1",
    crits: ["K1", "K2", "K3"],
    label: "Nytt prov: Lägerlistan",
    karna: "skyddad-kalla",
  },
  scenes: [
    {
      id: "V3.start",
      case: "V3",
      title: "Onsdag kväll",
      mode: "prov",
      setClock: 4095,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v3_dok" }],
      body: (c) => [
        {
          text: "Du är lägerledare i en friluftsförening. Det är onsdag kväll, disken är klar, och du har just satt dig i soffan när telefonen ringer. Det är Moa.",
        },
        {
          text: "I bakgrunden hör du hennes lillebror spela något med mycket explosioner. På soffbordet ligger din egen utskrift av deltagarlistan, med kaffefläckar och en blyertsring kring fredagens samlingstid.",
        },
        {
          who: "moa",
          text: "”Hej, förlåt att jag ringer så sent. Elsa och Oskar har nötallergi, men det står inte i listan. Beställningen till lägergården bygger på den.”",
        },
        {
          text: "Hon pratar fort, som när man har bestämt sig för att säga något innan man hinner ångra sig.",
        },
        {
          who: "moa",
          text: "”Jag vet att Kent har gjort listan i alla år. Han kanske har det någon annanstans. Men det står inte där.”",
        },
        {
          kind: "tanke" as const,
          text: "Siv skickar beställningen i morgon klockan tio. Kent gjorde listan, och han är utomlands.",
        },
        ...(c.is("v3_fragad")
          ? [
              {
                who: "moa",
                text: "”Kan du säga att ledargruppen sett det? Kent har varit min ledare i sju år.”",
              },
            ]
          : []),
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
          id: "fraga",
          label: "Fråga Moa hur hon vill att det förs fram",
          detail: "Två minuter av tiden ni har, och hon har redan sagt det viktigaste.",
          minutes: 2,
          when: (c) => !c.is("v3_fragad"),
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "set", k: "v3_fragad", v: true },
              { t: "learn", who: ["du"], fact: "v3_vill" },
            ],
            next: "V3.start",
            log: "Du frågade Moa hur hon vill att det förs fram.",
          }),
        },
        {
          id: "grupp",
          label:
            "Ring Siv i kväll: ”Listan saknar allergier för två barn, och beställningen bygger på den. Vi vet inte om fler saknas. Kan beställningen vänta tills vi gått igenom listan? Ledargruppen har sett det.”",
          detail: "Den som beslutar får sakfrågan, och ingen pekas ut. Det är vagt om var det kommer ifrån.",
          minutes: 10,
          when: (c) => c.is("v3_fragad"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v3_felet" },
              { t: "learn", who: ["du"], fact: "v3_okant" },
              { t: "set", k: "v3_vag", v: "grupp" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Siv kan skjuta upp beställningen. Du gick till henne, inte bara till den som byggde det som blivit fel.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Du sa vad ni vet, vad ni inte vet och vad du ber om, före i morgon klockan 10.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Du förde fram det så som Moa bett om. Siv får det hon behöver, och Moa står inte ensam.",
              },
            ],
            next: "V3.slut",
            log: "Du gick till Siv, sa vad ni inte vet och bad henne vänta. Du sa att det kommit fram i ledargruppen.",
          }),
        },
        {
          id: "grupp_ofragad",
          label:
            "Ring Siv i kväll: ”Listan saknar allergier för två barn, och beställningen bygger på den. Vi vet inte om fler saknas. Kan beställningen vänta tills vi gått igenom listan? Ledargruppen har sett det.”",
          detail: "Den som beslutar får sakfrågan, och ingen pekas ut. Det är vagt om var det kommer ifrån.",
          minutes: 10,
          when: (c) => !c.is("v3_fragad"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v3_felet" },
              { t: "learn", who: ["du"], fact: "v3_okant" },
              { t: "set", k: "v3_vag", v: "grupp" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Siv kan skjuta upp beställningen. Du gick till henne.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Du sa vad ni vet, vad ni inte vet och vad du ber om, före i morgon klockan 10.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Att säga att det kommit fram i ledargruppen skyddar Moa, men du frågade inte hur hon ville ha det. Valet var ditt, inte hennes.",
              },
            ],
            next: "V3.slut",
            log: "Du gick till Siv, sa vad ni inte vet och bad henne vänta. Du sa att det kommit fram i ledargruppen.",
          }),
        },
        {
          id: "namn",
          label:
            "Ring Siv i kväll: ”Moa har hittat fel i Kents lista. Två barn saknar allergier. Kan beställningen vänta?”",
          detail: "Ger henne äran, och den som beslutar vet vem som kan visa felet.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v3_felet" },
              { t: "set", k: "v3_vag", v: "namn" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Siv kan skjuta upp beställningen. Du gick till rätt person.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det kom fram i tid, men du sa inte vad ni inte vet.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Moa står nu som den som hittat fel hos Kent. Det behövde Siv inte veta för att kunna agera.",
              },
            ],
            next: "V3.slut",
            log: "Du sa till Siv att Moa hittat felet.",
          }),
        },
        {
          id: "vagt",
          label: "Sms:a Siv: ”Listan kanske inte stämmer helt. Kan du titta?”",
          detail:
            "Kort, och ingen hamnar i skottlinjen. Om det finns något hittar den som beslutar det själv.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "v3_vag", v: "vagt" }],
            observe: [
              { skill: "F1", crit: "K1", level: "visat", why: "Siv är rätt mottagare." },
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Utan vad som är fel och när det måste vara rättat kan Siv inte se att det brådskar före i morgon klockan 10.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Ingen pekas ut, men det Moa såg kommer inte heller fram.",
              },
            ],
            next: "V3.slut",
            log: "Du sa till Siv att något verkar fel.",
          }),
        },
        {
          id: "agare",
          label: "Skicka ett meddelande till Kent och be honom rätta listan",
          detail: "Den som skrev det kan rätta det bäst, och det är honom det angår först.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "v3_vag", v: "agare" }],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Kent kan rätta felet men inte stoppa beställningen, och han är svår att nå.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det är i tid om Kent svarar. Annars vet ingen som kan agera att det finns ett fel.",
              },
              { skill: "F1", crit: "K3", level: "visat", why: "Moa nämns inte." },
            ],
            next: "V3.slut",
            log: "Du skrev till Kent.",
          }),
        },
        {
          id: "vanta",
          label: "Ta upp det på ledarmötet på lördag",
          detail: "Fler är på plats då, ni hinner titta mer, och ingen behöver gå bakom någon.",
          resolve: () => ({
            effects: [{ t: "set", k: "v3_vag", v: "vanta" }],
            observe: [
              { skill: "F1", crit: "K1", level: "delvis", why: "Där kan felet ses, men inte stoppas." },
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Tidsgränsen är i morgon klockan 10. Då har det redan hänt.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Moa pekas inte ut, men det hon såg ligger stilla.",
              },
            ],
            next: "V3.slut",
            log: "Du väntade.",
          }),
        },
      ],
    },
    {
      id: "V3.slut",
      case: "V3",
      title: "Torsdag förmiddag",
      mode: "prov",
      setClock: 4950,
      cards: ["jamforelse_vanta_eskalera"],
      body: (c) => [
        ...(c.flag("v3_vag") === "grupp"
          ? [
              {
                text: "Siv väntar med beställningen till eftermiddagen. Ni går igenom listan tillsammans, och hittar ett tredje barn med glutenintolerans. Lägergården skickar en ny meny på fredagen, utan nötter.",
              },
            ]
          : []),
        ...(c.flag("v3_vag") === "namn"
          ? [
              {
                text: "Siv väntar med beställningen. När Kent kommer hem på söndagen ringer han Moa och frågar varför hon gick förbi honom. Hon kommer på ledarmötet, men sitter längst bak.",
              },
            ]
          : []),
        ...(c.flag("v3_vag") === "vagt"
          ? [
              {
                text: "Beställningen skickas klockan tio. På fredagen får ni menyn från lägergården: kyckling med jordnötssås på tisdagen.",
              },
            ]
          : []),
        ...(c.flag("v3_vag") === "agare"
          ? [
              {
                text: "Kent svarar på lördagen, från ett hotell med dålig täckning. Han lägger till allergierna i listan. Beställningen skickades i torsdags.",
              },
            ]
          : []),
        ...(c.flag("v3_vag") === "vanta"
          ? [
              {
                text: "Beställningen skickas klockan tio. På fredagen får ni menyn från lägergården: kyckling med jordnötssås på tisdagen.",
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
