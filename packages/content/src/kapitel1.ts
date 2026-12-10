// Kapitel 1: Leveransen på fredag. Torsdag eftermiddag till måndag morgon.
// Färdigheter: F1 (nivå 3 och 8: mandat och invändning) och F2 (nivå 11: reparation).
// Huvudbåge: få rätt rapport till Hallbergs. Sidointrig: relationen till Samira. Fördröjd följd: Samiras
// andra signal (Nordfrakt) kommer tidigt eller sent beroende på hur den första hanterades.
import type { Compose, Effect, Outcome, Scene } from "@ledarskapsspelet/engine";
import { label, message, n, notis, obs, say, tanke, when, type C } from "./hjalp.ts";
import { FRE, MAN2, T, TOR } from "./ram.ts";

const CASE = "S1";
const UTSKICK = T(TOR, 15, 0);
const ALLA = ["du", "samira", "lin", "erik"];

const sent = (c: C) => c.is("rapport_skickad");
const felKant = (c: C) => c.knows("du", "fel_bekraftat");

// ———————————————————————————————————————————— Meddelandet till Lin

type LinVariant = "tidig" | "efter_kontroll" | "bratt";

function linSlots(variant: LinVariant) {
  return [
    {
      id: "lage",
      label: "Vad du säger om läget",
      options: [
        {
          id: "bekraftat",
          label: "”Oktober är dubbelräknad efter migreringen. Åtta procent håller inte.”",
          when: (c: C) => felKant(c),
        },
        {
          id: "delvis",
          label: "”Oktober ser dubbelräknad ut på tre terminaler. Vi vet inte än om det ändrar slutsatsen.”",
          when: (c: C) => c.knows("du", "fel_delvis") && !felKant(c),
        },
        {
          id: "osaker",
          label: "”Vi har två avvikelser i oktober som kan ändra slutsatsen. Vi vet inte än.”",
          when: (c: C) => !c.knows("du", "fel_delvis") && !felKant(c),
        },
        { id: "fel", label: "”Rapporten är fel. Den måste stoppas.”", when: (c: C) => !felKant(c) },
        { id: "liten", label: "”Något ser lite konstigt ut i oktober. Troligen inget.”" },
      ],
    },
    {
      id: "kalla",
      label: "Vem som har sett det",
      options: [
        { id: "samira", label: "”Samira har hittat det.”" },
        { id: "vi", label: "”Vi i leveransgruppen har sett det.”" },
        { id: "inget", label: "Säg inget om var det kommer ifrån." },
      ],
    },
    {
      id: "begaran",
      label: "Vad du ber Lin om",
      options: [
        {
          id: "paus",
          label:
            variant === "bratt"
              ? "”Stoppa utskicket i kön. Jag förklarar på två minuter.”"
              : "”Kan du pausa godkännandet till 15.30, så att vi hinner kontrollera?”",
        },
        { id: "reservation", label: "”Skicka, men lägg till en reservation om oktober.”" },
        { id: "avgor", label: "”Du avgör. Jag ville bara att du skulle veta.”" },
      ],
    },
    {
      id: "lofte",
      label: "Vad du lovar",
      options: [
        {
          id: "tid",
          label:
            variant === "bratt"
              ? "”Du får besked senast 15.30.”"
              : "”Jag återkommer senast 15.20 med besked.”",
        },
        { id: "vag", label: "”Jag hör av mig när vi vet mer.”" },
        { id: "inget", label: "Lova ingenting." },
      ],
    },
  ];
}

function linMessage(variant: LinVariant): Compose {
  const slots = linSlots(variant);
  return {
    id: "till_lin",
    label: variant === "bratt" ? "Skriv till Lin direkt" : "Skriv till Lin",
    detail: "Sätt ihop meddelandet. Lin läser det på telefonen mellan två samtal.",
    minutes: variant === "bratt" ? 1 : 3,
    slots,
    preview: (_c, p) =>
      message([
        label(slots, "lage", p.lage),
        label(slots, "kalla", p.kalla),
        label(slots, "begaran", p.begaran),
        label(slots, "lofte", p.lofte),
      ]),
    resolve: (c, p): Outcome => {
      const okLage = p.lage === "bekraftat" || p.lage === "delvis" || p.lage === "osaker";
      const observe = [
        obs(
          "F1",
          "K1",
          "visat",
          "Du gick till den som kan ändra beslutet. Lin är den enda som kan pausa utskicket.",
        ),
      ];

      // K2: tid och osäkerhet
      if (p.lage === "liten")
        observe.push(
          obs(
            "F1",
            "K2",
            "ej",
            "Du tonade ner något du inte visste var litet. Lin fick inget skäl att använda tiden till en kontroll.",
          ),
        );
      else if (p.lage === "fel")
        observe.push(
          obs(
            "F1",
            "K2",
            "delvis",
            "Du sa att rapporten var fel innan någon hade kontrollerat. Lin kan inte skilja det kända från det misstänkta, och om kontrollen inte hittat något hade ditt nästa besked vägt lättare.",
          ),
        );
      else if (p.begaran === "paus")
        observe.push(
          obs(
            "F1",
            "K2",
            "visat",
            variant === "bratt"
              ? "Med minuter kvar bad du om det enda som behövdes just då, att stoppa kön, och sparade förklaringen till efteråt."
              : "Du gav Lin besked medan det fanns tid att agera, sa vad ni visste och inte visste och bad om en begränsad paus.",
          ),
        );
      else if (p.begaran === "reservation")
        observe.push(
          obs(
            "F1",
            "K2",
            "delvis",
            "Du sa vad som var osäkert men föreslog att skicka ändå. En reservation i en kundrapport flyttar osäkerheten till kunden.",
          ),
        );
      else
        observe.push(
          obs(
            "F1",
            "K2",
            "delvis",
            "Lin fick rätt information men inget förslag. Du visste vad som behövdes, tid för en kontroll, men lade hela avvägningen hos henne.",
          ),
        );

      // K3: exponering. Samma handling bedöms olika beroende på vad spelaren visste.
      if (p.kalla === "samira") {
        if (felKant(c))
          observe.push(
            obs(
              "F1",
              "K3",
              "visat",
              "Fyndet var kontrollerat. Att ge Samira erkännandet inför Lin var nu både rättvist och ofarligt för henne.",
            ),
          );
        else if (c.knows("du", "samira_onskan"))
          observe.push(
            obs(
              "F1",
              "K3",
              "ej",
              "Samira bad dig uttryckligen vänta med hennes namn tills fyndet var kontrollerat. Du nämnde henne ändå. Lin behövde sakfrågan, inte namnet, för att pausa.",
            ),
          );
        else
          observe.push(
            obs(
              "F1",
              "K3",
              "delvis",
              "Samira sa att hon ville kontrollera innan hennes namn kom upp. Du nämnde henne utan att fråga hur hon ville ha det. Lin behövde sakfrågan, inte namnet, för att pausa.",
            ),
          );
      } else if (p.kalla === "vi")
        observe.push(
          obs(
            "F1",
            "K3",
            "visat",
            felKant(c)
              ? "Sakfrågan nådde Lin utan att någon pekades ut. Nu när fyndet var kontrollerat hade du också kunnat ge Samira erkännandet."
              : "Lin fick sakfrågan och visste att det fanns folk som kunde verifiera, utan att Samira pekades ut innan hon hunnit kontrollera.",
          ),
        );
      else
        observe.push(
          obs(
            "F1",
            "K3",
            "delvis",
            "Utan källa blir det svårare för Lin att bedöma allvaret och att veta vem som kan kontrollera.",
          ),
        );

      const pausar = p.lage !== "liten" || p.begaran === "paus";
      const svar =
        p.lage === "liten"
          ? pausar
            ? "liten_paus"
            : "godkanner"
          : p.begaran === "paus"
            ? p.lage === "fel"
              ? "paus_fel"
              : "paus_ok"
            : p.begaran === "reservation"
              ? "reservation"
              : "avgor_pausar";
      const effects: Effect[] = [
        { t: "set", k: "lin_svar", v: svar },
        { t: "learn", who: ["lin"], fact: p.lage === "bekraftat" ? "fel_bekraftat" : "avvikelser" },
      ];
      if (pausar) {
        effects.push({ t: "set", k: "lin_pausat", v: true }, { t: "learn", who: ALLA, fact: "lin_pausat" });
        effects.push({ t: "trust", who: "lin", d: okLage && p.begaran === "paus" ? 1 : 0 });
      }
      if (p.kalla === "samira")
        effects.push(
          { t: "set", k: "kalla_samira_lin", v: true },
          { t: "learn", who: ["du", "lin"], fact: "samira_namn_lin" },
        );
      if (p.lofte === "tid")
        effects.push({
          t: "promise",
          id: "besked_lin",
          to: ["lin"],
          what: "ge Lin besked om kontrollen",
          due: variant === "bratt" ? T(TOR, 15, 30) : T(TOR, 15, 20),
        });
      if (p.lofte === "vag") effects.push({ t: "set", k: "vagt_lofte", v: true });
      return {
        effects,
        observe,
        next: "S1.lin_svar",
        log: `Du skrev till Lin: ”${message([
          label(slots, "lage", p.lage),
          label(slots, "kalla", p.kalla),
          label(slots, "begaran", p.begaran),
          label(slots, "lofte", p.lofte),
        ])}”`,
      };
    },
  };
}

// Att låta Erik föra frågan bedöms likadant oavsett varifrån spelaren väljer det.
function erikTarUpp(c: C) {
  return [
    obs(
      "F1",
      "K1",
      "delvis",
      "Frågan nådde Lin, men genom någon utan mandat och utan att du själv kunde styra vad som sades.",
    ),
    c.knows("du", "samira_onskan")
      ? obs(
          "F1",
          "K3",
          "ej",
          "Du visste att Samira ville vänta med sitt namn. Att be någon annan ta upp det inför gruppen gav dig ingen kontroll över hur hon nämndes.",
        )
      : obs(
          "F1",
          "K3",
          "ej",
          "Samira sa att hon ville kontrollera innan hennes namn kom upp. På en avstämning inför gruppen kunde du inte styra hur hon nämndes.",
        ),
  ];
}

// ———————————————————————————————————————————— Torsdag

const start: Scene = {
  id: "S1.start",
  case: CASE,
  title: "Rapporten till Hallbergs",
  mode: "ovning",
  setClock: T(TOR, 14, 35),
  // Den som börjat med grunden kommer hit från knutpunkten, i en annan vecka. Kapitlet har sin egen klocka.
  freshCase: true,
  hint: "Vem kan faktiskt stoppa utskicket? Hur lång tid tar en meningsfull kontroll, jämfört med tiden kvar till 15.00? Och hur vill Samira själv vara med?",
  reflect: "Vad försöker du uppnå just nu, och vad skulle få dig att ändra handlingssätt?",
  onEnter: () => [
    { t: "learn", who: ["du"], fact: "dok_rapport" },
    { t: "learn", who: ["du"], fact: "dok_dagen" },
    { t: "learn", who: ["du"], fact: "avvikelser" },
    { t: "learn", who: ["du"], fact: "samira_vill_kolla" },
    { t: "learn", who: ["du"], fact: "lin_15" },
    { t: "learn", who: ["du"], fact: "erik_kalldata" },
    { t: "learn", who: ["samira"], fact: "avvikelser" },
    { t: "schedule", id: "utskick", at: UTSKICK, set: "utskick_tid" },
  ],
  body: (c) =>
    when(
      n(
        "Kontorslandskapet på tredje våningen luktar kaffe som stått på plattan sedan lunch. Någon har ställt en kartong kanelbullar vid skrivaren, och den är redan halvtom. Rapporten till Hallbergs Logistik ligger klar i den delade mappen. Kvartalets nyhet står i första stycket, i fetstil: transportkostnaderna har minskat med åtta procent.",
      ),
      n(
        "Det är den sortens siffra som gör en kund glad, och som gör att Hallbergs förnyar avtalet i januari utan att begära in nya anbud. Lin har nämnt avtalet två gånger den här veckan, utan att säga det rakt ut.",
      ),
      n(
        "Klockan 15.00 ska Lin godkänna att rapporten skickas. Hallbergs frågade efter den i måndags och igen i går eftermiddag. Det är tjugofem minuter kvar.",
      ),
      n(
        "Samira rullar fram sin stol till ditt skrivbord. Hon sitter längst ut på kanten, som om hon bara lånat platsen. Hon har två flikar öppna på laptopen och en penna i handen som hon inte använder.",
      ),
      say(
        "samira",
        "”Har du en minut?” Hon väntar inte på svaret. ”Oktober ser konstigt ut. Volymerna är nästan dubbelt så höga som i september, men antalet leveranser är detsamma. Och kostnaden per enhet sjunker samtidigt.” Hon vrider skärmen en aning mot dig. ”Det är precis det som ger åtta procent.”",
      ),
      say(
        "samira",
        "”Jag tror att det påverkar slutsatsen. Men jag vill kontrollera underlaget innan mitt namn kommer upp.” Hon ser ner på pennan. ”Jag har varit här i fyra månader. Jag vill inte vara den som stoppar en kundrapport för ett avrundningsfel.”",
      ),
      n(
        "Genom glasväggen ser du Lin i telefon med rapporten uppe på skärmen. Hon skrattar till åt något, kort, och skriver samtidigt. Erik sitter två bord bort med hörlurarna runt halsen. Det var han som byggde migreringen av transportdatan i somras, och han är den ende som har åtkomst till källtabellerna.",
      ),
      n(
        "Klockan 14.45 är det avstämning vid whiteboarden. Där brukar Lin stå med telefonen i handen och fråga om det är något mer innan hon går.",
      ),
      tanke(
        "Du samordnar leveransen. Du kan inte godkänna den, men du kan be om tid, kontroller och beslut.",
      ),
      // Det nya läggs till efter det spelaren redan läst, i stället för att byta ut det.
      c.is("fragat_samira") && n("Du frågar Samira hur hon vill att det här förs vidare."),
      c.is("fragat_samira") &&
        say(
          "samira",
          "”Ta det vidare, absolut. Men säg att vi har sett något, inte att jag har det. Inte förrän jag vet att jag har rätt.” Hon ler snett. ”Om jag har fel vill jag vara fel i lugn och ro.” Hon stänger den ena fliken och öppnar den igen.",
        ),
    ),
  choices: [
    {
      id: "fraga",
      label: "Fråga Samira hur hon vill att det här förs vidare",
      detail:
        "Två minuter. Du vet bättre vad hon behöver, men klockan går och Lin vet fortfarande ingenting.",
      minutes: 2,
      when: (c) => !c.is("fragat_samira"),
      resolve: () => ({
        effects: [
          { t: "set", k: "fragat_samira", v: true },
          { t: "learn", who: ["du"], fact: "samira_onskan" },
          { t: "trust", who: "samira", d: 1 },
        ],
        next: "S1.start",
        log: "Du frågade Samira hur hon ville att frågan skulle föras vidare.",
      }),
    },
    {
      id: "kontrollera",
      label: "Sätt dig med Samira och gå igenom siffrorna först",
      detail:
        "Tio minuter. Ni går till någon med mer än en misstanke, och Samira får den kontroll hon bad om. Sedan är det femton minuter kvar.",
      minutes: 10,
      resolve: () => ({
        effects: [{ t: "set", k: "kollat_med_samira", v: true }],
        next: "S1.kontroll_samira",
        log: "Du satte dig med Samira för att kontrollera siffrorna innan någon annan fick veta.",
      }),
    },
    {
      id: "erik",
      label: "Be Erik ta upp Samiras fynd på avstämningen 14.45",
      detail:
        "Ingen extra tid. Lin står där ändå, och när Erik säger något lyssnar gruppen. Det är hans tabeller.",
      resolve: (c) => ({
        observe: erikTarUpp(c),
        next: "S1.avstamning",
        log: "Du bad Erik ta upp Samiras fynd på avstämningen.",
      }),
    },
  ],
  compose: [linMessage("tidig")],
};

const kontrollSamira: Scene = {
  id: "S1.kontroll_samira",
  case: CASE,
  title: "Tio minuter med Samira",
  mode: "ovning",
  hint: "Hur mycket av tiden till 15.00 finns kvar? Vad behöver Lin veta nu, och vad kan vänta tills kontrollen är klar?",
  onEnter: () => [
    { t: "learn", who: ["du"], fact: "dok_flikar" },
    { t: "learn", who: ["du", "samira"], fact: "fel_delvis" },
    { t: "trust", who: "samira", d: 1 },
  ],
  body: () => [
    n(
      "Ni sätter er med Samiras två flikar. Hon pekar med pennan men rör aldrig skärmen, som om den inte vore hennes. Bredvid laptopen ligger ett utskrivet blad där hon har färgat raderna, gult för september och orange för oktober, och skrivit små siffror i marginalen.",
    ),
    say(
      "samira",
      "”Titta här. Tre av fyra terminaler har exakt dubbelt så många rader i oktober. Exakt. Det är inte fler leveranser, det är samma leveranser två gånger.”",
    ),
    n(
      "Sedan scrollar hon till kostnaden per enhet och stannar. Den går inte att förklara utan källtabellerna. Hon tittar inte mot Erik, men ni vet båda vems tabeller det är.",
    ),
    say(
      "samira",
      "”Det kan finnas en förklaring”, säger hon. ”En omklassning. Något jag inte känner till.” Hon låter som om hon hoppas på det.",
    ),
    n("Vid whiteboarden börjar folk samlas för avstämningen. Någon ropar på Erik."),
    tanke("Klockan är 14.45. Lin sitter kvar i telefon med rapporten uppe."),
  ],
  choices: [
    {
      id: "erik_kontroll",
      label: "Be Erik köra en kontroll mot källdatan innan Lin får veta något",
      detail:
        "Tio minuter till. Ni vet säkert om det är fel innan ni säger något, men då är det fem minuter kvar till 15.00.",
      minutes: 10,
      resolve: () => ({
        observe: [
          obs(
            "F1",
            "K2",
            "delvis",
            "Kontrollen gav bättre underlag, men du använde tiden innan Lin visste något. Ett preliminärt besked 14.45 hade gett henne handlingsutrymme medan Erik kontrollerade.",
          ),
        ],
        effects: [{ t: "set", k: "kontroll_med", v: "bada" }],
        next: "S1.erik_tidig",
        log: "Du bad Erik kontrollera mot källdatan innan du sa något till Lin.",
      }),
    },
    {
      id: "erik_motet",
      label: "Be Erik ta upp det på avstämningen som börjar nu",
      detail:
        "Ingen extra tid. Lin står där, och Erik kan svara på frågor om sina egna tabeller på stående fot.",
      resolve: (c) => ({
        observe: erikTarUpp(c),
        next: "S1.avstamning",
        log: "Du bad Erik ta upp fyndet på avstämningen.",
      }),
    },
  ],
  compose: [linMessage("efter_kontroll")],
};

const erikTidig: Scene = {
  id: "S1.erik_tidig",
  case: CASE,
  title: "Eriks skärm",
  mode: "ovning",
  onEnter: () => [
    { t: "learn", who: ["du", "samira", "erik"], fact: "fel_bekraftat" },
    { t: "learn", who: ["du", "samira", "erik"], fact: "migrering_erik" },
    { t: "set", k: "fel_bekraftat", v: true },
  ],
  body: () => [
    n(
      "Eriks skrivbord är det enda i landskapet utan papper. Två skärmar och en kopp med en tepåse som hängt i sedan morgonen. Han lyssnar på Samira utan att avbryta, och sedan vänder han sig mot tangentbordet.",
    ),
    n(
      "Han kör en fråga mot källtabellerna. Han skriver den utan att titta på tangenterna, som någon som har skrivit den hundra gånger.",
    ),
    say(
      "erik",
      "”Oktober kom in i den andra körningen.” Han lutar sig bakåt. ”Den är dubbel. Hela oktober. Det är min migrering.”",
    ),
    n("Han säger det fort, som om det var bättre att säga det själv än att höra någon annan göra det."),
    say("samira", "”Så kostnaden per enhet halveras på pappret.”"),
    n("Ingen säger något på en stund. Fläkten i Eriks dator går upp i varv och lägger sig igen."),
    tanke("Klockan är 14.55. Genom glasväggen ser du Lin klicka på något och lägga ifrån sig telefonen."),
  ],
  compose: [linMessage("bratt")],
};

const linSvar: Scene = {
  id: "S1.lin_svar",
  case: CASE,
  title: "Lins svar",
  mode: "ovning",
  hint: "Vem har det som behövs för att kontrollera, och vem har fyndet?",
  body: (c) => {
    const svar = c.flag("lin_svar");
    return when(
      n(
        "Svaret kommer efter en minut. Genom glasväggen ser du Lin skriva med tummen, luren fortfarande mot örat.",
      ),
      svar === "paus_ok" &&
        (felKant(c)
          ? say("lin", "”Okej. Jag tar ut den ur kön. Bra att ni såg det. Kan Erik rätta i eftermiddag?”")
          : say(
              "lin",
              "”Okej. Jag skjuter till 15.30 och säger till Hallbergs att den kommer i eftermiddag. Vem kontrollerar?”",
            )),
      svar === "paus_fel" &&
        say(
          "lin",
          "”Fel hur?” Ett par sekunder. ”Okej, jag väntar. Men jag vill veta exakt vad som är fel, inte en känsla. Vem kontrollerar?”",
        ),
      svar === "reservation" &&
        say(
          "lin",
          "”Jag skickar inte en rapport till Hallbergs med en reservation i första stycket. Antingen stämmer den eller så gör den inte det. Jag väntar till 15.30. Vem kontrollerar?”",
        ),
      svar === "avgor_pausar" &&
        say(
          "lin",
          "”Om ni tror att slutsatsen kan påverkas vill jag inte skicka. Jag väntar till 15.30.” Hon skriver en rad till. ”Nästa gång: säg vad du vill att jag ska göra.”",
        ),
      svar === "liten_paus" &&
        say(
          "lin",
          "”Om det troligen är inget, varför ska jag vänta?” Paus. ”Okej. Till halv fyra. Vem kontrollerar?”",
        ),
      svar === "godkanner" &&
        say("lin", "”Tack för att du säger till. Hör av dig om det visar sig vara något.”"),
      c.is("kalla_samira_lin") && !felKant(c) && say("lin", "”Samira? Den nya? Okej.”"),
      c.is("vagt_lofte") &&
        c.is("lin_pausat") &&
        say("lin", "”Och ”när ni vet mer”: ge mig en tid nästa gång.”"),
      !c.is("lin_pausat") && n("Klockan 15.00 skickas rapporten, som planerat."),
    );
  },
  choices: [
    {
      id: "bada",
      label: "Samira och Erik kontrollerar tillsammans, och du samordnar",
      detail:
        "Tjugo minuter. Samira och Erik har inte pratat om det här än, och det är hans migrering hon ifrågasätter.",
      minutes: 20,
      when: (c) => c.is("lin_pausat") && !felKant(c),
      resolve: () => ({
        observe: [
          obs(
            "F1",
            "K1",
            "visat",
            "Du gav var och en en tydlig roll: Samira verifierar sitt fynd, Erik bidrar med källdatan och du håller ihop det.",
          ),
        ],
        effects: [{ t: "set", k: "kontroll_med", v: "bada" }],
        next: "S1.kontrollen",
        log: "Du bad Samira och Erik kontrollera tillsammans.",
      }),
    },
    {
      id: "erik",
      label: "Be Erik kontrollera mot källdatan",
      detail:
        "Femton minuter. Erik har åtkomsten och vet hur migreringen gjordes. Det går snabbast, och ingen behöver sitta bredvid medan han letar i sitt eget arbete.",
      minutes: 15,
      when: (c) => c.is("lin_pausat") && !felKant(c),
      resolve: () => ({
        observe: [
          obs(
            "F1",
            "K3",
            "delvis",
            "Kontrollen blev snabb, men Samira, som såg felet och ville verifiera det, hölls utanför. Hon får veta resultatet i andra hand.",
          ),
        ],
        effects: [{ t: "set", k: "kontroll_med", v: "erik" }],
        next: "S1.kontrollen",
        log: "Du bad Erik kontrollera på egen hand.",
      }),
    },
    {
      id: "sjalva",
      label: "Samira och du går igenom det själva",
      detail:
        "Ingen annan behöver dras in innan ni vet mer, och Samira slipper granska Eriks arbete med honom bredvid. Ni har inte källtabellerna.",
      minutes: 30,
      when: (c) => c.is("lin_pausat") && !felKant(c),
      resolve: () => ({
        observe: [
          obs(
            "F1",
            "K1",
            "delvis",
            "Ni saknade åtkomst till källdatan. Erik, som hade den, fick ingen roll, och kontrollen tog längre tid än den behövde.",
          ),
        ],
        effects: [{ t: "set", k: "kontroll_med", v: "samira" }],
        next: "S1.kontrollen",
        log: "Du och Samira försökte kontrollera på egen hand.",
      }),
    },
    {
      id: "ratta",
      label: "Be Erik rätta körningen och ge Lin den nya siffran",
      detail: "Lin får ett färdigt svar. Det tar en halvtimme innan hon får något.",
      minutes: 30,
      when: (c) => c.is("lin_pausat") && felKant(c),
      resolve: () => ({
        effects: [
          { t: "set", k: "besked_givet", v: true },
          { t: "keep", id: "besked_lin" },
        ],
        next: "S1.kvall",
        log: "Erik rättade körningen och du gav Lin den nya siffran.",
      }),
    },
    {
      id: "vidare",
      label: "Gå tillbaka till ditt",
      detail: "Din egen leveranslista väntar också.",
      when: (c) => !c.is("lin_pausat"),
      resolve: () => ({ next: "S1.skickad", log: "Rapporten gick som planerat." }),
    },
  ],
};

const avstamning: Scene = {
  id: "S1.avstamning",
  case: CASE,
  title: "Avstämningen 14.45",
  mode: "ovning",
  setClock: T(TOR, 14, 45),
  cards: ["kalla_trygghet", "myt_kultur_frukost"],
  hint: "Frågan är redan ute. Vad behöver Lin höra för att kunna välja, och vem ska inte behöva bära det ensam?",
  onEnter: () => [
    { t: "set", k: "samira_namngiven", v: true },
    { t: "learn", who: ALLA, fact: "samira_namngiven" },
    { t: "learn", who: ["lin", "erik"], fact: "avvikelser" },
    { t: "trust", who: "samira", d: -2 },
  ],
  body: (c) =>
    when(
      n(
        "Avstämningen är fem minuter vid whiteboarden. Någon har skrivit HALLBERGS 15.00 med blå penna och ringat in det två gånger. Lin står med telefonen i handen och tummen över skärmen.",
      ),
      say("erik", "”En sak till. Samira tycker att oktobersiffrorna i Hallbergsrapporten är fel.”"),
      n(
        "Han säger det sakligt, som en punkt på dagordningen, och tar en klunk av teet. Sex ansikten vänds mot Samira. Hon håller pennan med båda händerna.",
      ),
      c.knows("samira", "fel_delvis")
        ? say(
            "samira",
            "”Tre terminaler ser dubbla ut. Men jag vet inte varför än. Det kan finnas en förklaring.”",
          )
        : say("samira", "”Jag … det kan vara något med volymerna. Jag är inte säker än.”"),
      say("lin", "”Hur osäker? Jag godkänner om en kvart.”"),
      n(
        "Det blir tyst. Någon harklar sig. Erik tittar ner i koppen, som om han redan har sagt det han hade att säga. Du samordnar leveransen, och alla i rummet vet det.",
      ),
    ),
  choices: [
    {
      id: "paus",
      label: "”Vi vet inte än. Kan du vänta till 15.30, så kontrollerar Erik och Samira mot källdatan?”",
      detail: "Lin får ett förslag och ett klockslag. Det blir du som står för pausen inför hela gruppen.",
      minutes: 20,
      resolve: () => ({
        observe: [
          obs(
            "F1",
            "K2",
            "visat",
            "När frågan kom ut på fel sätt tog du tillbaka den: du sa vad som var osäkert, föreslog en begränsad paus och gav var och en en roll.",
          ),
        ],
        effects: [
          { t: "set", k: "lin_pausat", v: true },
          { t: "learn", who: ALLA, fact: "lin_pausat" },
          { t: "set", k: "kontroll_med", v: "bada" },
          {
            t: "promise",
            id: "besked_lin",
            to: ["lin"],
            what: "ge Lin besked om kontrollen",
            due: T(TOR, 15, 30),
          },
        ],
        next: "S1.kontrollen",
        log: "Du bad Lin vänta till 15.30 medan Erik och Samira kontrollerade.",
      }),
    },
    {
      id: "samira",
      label: "Låt Samira förklara själv",
      detail:
        "Det är hennes fynd, och hon kan det bäst. Att tala i hennes ställe kan låta som att du inte tror att hon klarar det.",
      resolve: () => ({
        observe: [
          obs("F1", "K2", "ej", "Du lät den som var mest utsatt bära både osäkerheten och tidspressen."),
          obs(
            "F1",
            "K3",
            "ej",
            "Samira fick försvara ett okontrollerat fynd inför chefen och gruppen, med en kvart kvar.",
          ),
        ],
        effects: [{ t: "trust", who: "samira", d: -1 }],
        next: "S1.skickad",
        log: "Du lät Samira förklara själv. Lin bestämde sig för att skicka.",
      }),
    },
    {
      id: "tona_ner",
      label: "”Det är säkert inget. Vi kollar efteråt.”",
      detail:
        "Det lugnar rummet och ger Samira en väg ut. Lin hinner godkänna i tid, och ni kan titta på det i lugn och ro efteråt.",
      resolve: () => ({
        observe: [
          obs(
            "F1",
            "K2",
            "ej",
            "Du tonade ner en invändning du inte visste något om för att lösa en pinsam stund.",
          ),
        ],
        effects: [{ t: "trust", who: "samira", d: -1 }],
        next: "S1.skickad",
        log: "Du sa att det säkert var inget.",
      }),
    },
  ],
};

const skickad: Scene = {
  id: "S1.skickad",
  case: CASE,
  title: "15.00",
  mode: "ovning",
  setClock: UTSKICK,
  onEnter: () => [
    { t: "set", k: "rapport_skickad", v: true },
    { t: "learn", who: ALLA, fact: "rapport_skickad" },
  ],
  body: (c) =>
    when(
      notis("15.00 · Rapporten har skickats till Hallbergs Logistik."),
      n(
        "Lin lägger ifrån sig telefonen och sträcker på ryggen. Någon vid kaffemaskinen säger ”äntligen” och skrattar.",
      ),
      !felKant(c) &&
        n(
          "Samira tittar på sin skärm. Hon säger ingenting. Pennan ligger på bordet nu, bredvid bladet med siffrorna i marginalen.",
        ),
      tanke(
        "Uppdraget har bytt mål. Det handlar inte längre om godkännandet, utan om vad kunden gör med siffran.",
      ),
    ),
  choices: [
    {
      id: "kontrollera",
      label: "Be Erik och Samira kontrollera oktober mot källdatan nu",
      detail:
        "Tjugo minuter. Ni får veta om rapporten måste rättas. Är den rätt har ni lagt eftermiddagen på att leta efter ett fel som inte finns.",
      minutes: 20,
      when: (c) => !felKant(c),
      resolve: () => ({
        effects: [{ t: "set", k: "kontroll_med", v: "bada" }],
        next: "S1.kontrollen",
        log: "Du bad Erik och Samira kontrollera trots att rapporten redan gått.",
      }),
    },
    {
      id: "kontrollera_erik",
      label: "Be Erik kontrollera oktober mot källdatan på egen hand",
      detail: "Erik kan källdatan och är snabbast. Samira får veta resultatet efteråt.",
      minutes: 15,
      when: (c) => !felKant(c),
      resolve: () => ({
        effects: [{ t: "set", k: "kontroll_med", v: "erik" }],
        next: "S1.kontrollen",
        log: "Du bad Erik kontrollera på egen hand, trots att rapporten redan gått.",
      }),
    },
    {
      id: "lat_vara",
      label: "Låt det vara. Den är skickad.",
      detail:
        "Det som är gjort är gjort. Är något fel hör Hallbergs av sig, och resten av eftermiddagen är full.",
      resolve: () => ({
        effects: [{ t: "set", k: "teg", v: true }],
        next: "S1.kvall",
        log: "Du lät det vara.",
      }),
    },
  ],
};

const kontrollen: Scene = {
  id: "S1.kontrollen",
  case: CASE,
  title: "Källtabellerna",
  mode: "ovning",
  hint: "Vad har du lovat Lin, och när?",
  onEnter: (c) => [
    { t: "set", k: "fel_bekraftat", v: true },
    {
      t: "learn",
      who: c.flag("kontroll_med") === "erik" ? ["du", "erik"] : ["du", "erik", "samira"],
      fact: "fel_bekraftat",
    },
    { t: "learn", who: ["du", "erik", "samira"], fact: "migrering_erik" },
  ],
  body: (c) => {
    const med = c.flag("kontroll_med");
    const p = c.promise("besked_lin");
    return when(
      med === "bada" &&
        n(
          "Samira och Erik sätter sig vid Eriks skärm. Du drar fram en stol. Det är trångt; Samiras knä slår i bordsbenet och hon ber om ursäkt, fast ingen sa något. Erik kör en fråga mot källtabellerna och scrollar.",
        ),
      med === "samira" &&
        n(
          "Ni lägger en halvtimme på att jämföra exportfilerna. Ni kan visa att oktober inte går ihop, men inte varför. Till slut går du till Erik.",
        ),
      med === "samira" && say("erik", "”Varför sa ni inget? Jag hade sett det på fem minuter.”"),
      med !== "erik" && say("erik", "”Migreringen testades. Vi körde jämförelser på tre månader.”"),
      med !== "erik" && n("Han tystnar."),
      med !== "erik" &&
        say(
          "erik",
          "”… juli, augusti, september. Oktober kom in i den andra körningen.” Han lutar sig bakåt. ”Den är dubbel. Hela oktober.”",
        ),
      med !== "erik" && say("samira", "”Så kostnaden per enhet halveras på pappret.”"),
      med === "bada" && say("erik", "”Ja.” Han tittar på Samira en stund. ”Bra sett.”"),
      med === "erik" && n("Erik tar det själv. Efter en kvart skriver han i gruppchatten:"),
      med === "erik" && notis("Erik: Oktober dubbelräknad efter migreringen. Mitt fel. Rättar."),
      med === "erik" && n("Samira läser det samtidigt som alla andra."),
      p?.status === "open" && tanke(`Du lovade Lin besked ${c.time(p.due).split(" ")[1]}.`),
      sent(c) &&
        tanke(
          "Rapporten ligger redan hos Hallbergs. Varje timme ökar risken att någon där använder siffran.",
        ),
      // Svaren på spelarens följdfrågor läggs till sist, efter det som redan lästs.
      c.is("erik_fragad") && n("Du frågar Erik hur han vill att det beskrivs för Lin."),
      c.is("erik_fragad") &&
        say("erik", "”Skriv som det är. Migreringen dubbelräknade oktober. Jag rättar i kväll.”"),
      c.is("erik_skuld") && n("Du frågar hur det här kunde missas."),
      c.is("erik_skuld") &&
        say("erik", "”Det testades. Inte tillräckligt, uppenbarligen.” Han tittar inte upp."),
    );
  },
  choices: [
    {
      id: "fraga_erik",
      label: "Fråga Erik hur han vill att det beskrivs för Lin",
      detail: "Tre minuter. Det var hans migrering, och det är han som får frågorna i morgon.",
      minutes: 3,
      when: (c) => !c.is("erik_fragad") && !c.is("erik_skuld"),
      resolve: () => ({
        effects: [
          { t: "set", k: "erik_fragad", v: true },
          { t: "trust", who: "erik", d: 1 },
        ],
        next: "S1.kontrollen",
        log: "Du frågade Erik hur han ville att felet beskrevs.",
      }),
    },
    {
      id: "skuld",
      label: "”Hur kunde det här missas, Erik?”",
      detail: "Frågan är rimlig, och någon kommer att ställa den. Hellre du, nu, än Lin i morgon.",
      minutes: 1,
      when: (c) => !c.is("erik_skuld") && !c.is("erik_fragad"),
      resolve: () => ({
        effects: [
          { t: "set", k: "erik_skuld", v: true },
          { t: "trust", who: "erik", d: -2 },
        ],
        next: "S1.kontrollen",
        log: "Du frågade Erik hur felet kunde missas.",
      }),
    },
    {
      id: "besked_nu",
      label: "Ge Lin besked nu: felet är bekräftat och Erik rättar",
      detail: "Två minuter. Lin kan bestämma direkt, men du har ingen rättad siffra att ge henne.",
      minutes: 2,
      when: (c) => !sent(c),
      resolve: () => ({
        effects: [
          { t: "keep", id: "besked_lin" },
          { t: "set", k: "besked_givet", v: true },
          { t: "learn", who: ["lin"], fact: "fel_bekraftat" },
        ],
        next: "S1.kvall",
        log: "Du gav Lin besked direkt: felet var bekräftat och Erik skulle rätta.",
      }),
    },
    {
      id: "ratta_forst",
      label: "Hjälp Erik att rätta körningen först, så att Lin får ett komplett besked",
      detail: "Tjugofem minuter. Lin får ett komplett svar och slipper två besked. Hon väntar under tiden.",
      minutes: 25,
      when: (c) => !sent(c),
      resolve: () => ({
        next: "S1.besked_sent",
        log: "Du hjälpte Erik att rätta innan du hörde av dig till Lin.",
      }),
    },
    {
      id: "rattelse",
      label: "Ge Lin besked: Hallbergs behöver en rättelse i kväll, innan de använder siffran",
      detail: "Två minuter. Kunden kan använda siffran redan i morgon bitti.",
      minutes: 2,
      when: (c) => sent(c),
      resolve: () => ({
        effects: [
          { t: "set", k: "rattelse", v: true },
          { t: "learn", who: ["lin"], fact: "fel_bekraftat" },
        ],
        next: "S1.kvall",
        log: "Du föreslog att Lin skulle skicka en rättelse samma kväll.",
      }),
    },
    {
      id: "vanta",
      label: "Vänta till i morgon med att säga något",
      detail: "I morgon har ni ett komplett underlag och en utvilad Lin. I kväll är alla trötta.",
      when: (c) => sent(c),
      resolve: () => ({
        effects: [{ t: "set", k: "teg", v: true }],
        next: "S1.kvall",
        log: "Du väntade med att säga något.",
      }),
    },
  ],
};

const beskedSent: Scene = {
  id: "S1.besked_sent",
  case: CASE,
  title: "Besked till Lin",
  mode: "ovning",
  onEnter: () => [
    { t: "keep", id: "besked_lin" },
    { t: "set", k: "besked_givet", v: true },
    { t: "learn", who: ["lin"], fact: "fel_bekraftat" },
  ],
  body: (c) =>
    when(
      c.is("brutet:besked_lin")
        ? say(
            "lin",
            "”Jag har suttit och väntat sedan tjugo över. Hallbergs ringde under tiden.” Kort paus. ”Men tack. Skicka den rättade.”",
          )
        : say("lin", "”Tack. Skicka den rättade.”"),
    ),
  choices: [{ id: "vidare", label: "Vidare", resolve: () => ({ next: "S1.kvall" }) }],
};

const kvall: Scene = {
  id: "S1.kvall",
  case: CASE,
  title: "Torsdag 16.40",
  mode: "ovning",
  setClock: T(TOR, 16, 40),
  body: (c) =>
    when(
      n("Landskapet töms. Städvagnen står vid hissarna, och någon har släckt lysrören längst bort."),
      c.is("besked_givet") &&
        !sent(c) &&
        n("Lin skickar den rättade rapporten 17.10. Ny siffra: tre procent."),
      sent(c) &&
        c.is("rattelse") &&
        n("Lin skickar en rättelse till Hallbergs 17.30, med en kort förklaring."),
      sent(c) && !c.is("rattelse") && n("Rapporten ligger hos Hallbergs. Ingen har sagt något."),
      c.is("samira_namngiven")
        ? n(
            "Samira packar ihop. Hon lindar sladden till laddaren runt handen, noga, varv för varv. ”Hej då.” Hon tar trapporna i stället för att vänta på hissen med de andra.",
          )
        : n(
            "Samira packar ihop. Hon nickar åt dig på väg ut och stannar ett ögonblick, som om hon tänker säga något. Sedan går hon.",
          ),
    ),
  choices: [
    {
      id: "boka",
      label: "Gå fram och säg att du vill prata med henne i morgon om hur det blev på mötet",
      detail: "Hon är på väg hem. Det blir ett löfte till, och du vet inte om hon vill prata om det alls.",
      when: (c) => c.is("samira_namngiven"),
      resolve: () => ({
        effects: [
          {
            t: "promise",
            id: "prata_samira",
            to: ["samira"],
            what: "prata med Samira om avstämningen",
            due: T(FRE, 15, 0),
          },
          { t: "trust", who: "samira", d: 1 },
        ],
        next: "S2.fredag",
        log: "Du sa till Samira att du ville prata i morgon om hur det blev.",
      }),
    },
    {
      id: "lat_vara",
      label: "Låt det vara. Det har varit en lång dag.",
      detail:
        "Hon ser trött ut, och du också. Ett samtal i korridoren klockan fem kan göra det större än det var.",
      when: (c) => c.is("samira_namngiven"),
      resolve: () => ({ next: "S2.fredag", log: "Du lät Samira gå utan att säga något." }),
    },
    {
      id: "tacka",
      label: "Tacka Samira för att hon sa till",
      detail: "Varmt och kort. Hon går hem med något.",
      when: (c) => !c.is("samira_namngiven"),
      resolve: () => ({
        effects: [{ t: "trust", who: "samira", d: 1 }],
        next: "S2.fredag",
        log: "Du tackade Samira för att hon sa till.",
      }),
    },
    {
      id: "hem",
      label: "Gå hem",
      detail: "Det har varit en lång dag.",
      when: (c) => !c.is("samira_namngiven"),
      resolve: () => ({ next: "S2.fredag" }),
    },
  ],
};

// ———————————————————————————————————————————— Fredag

const fredag: Scene = {
  id: "S2.fredag",
  case: CASE,
  title: "Fredag 09.00",
  mode: "ovning",
  setClock: T(FRE, 9, 0),
  onEnter: (c) => {
    const e: Effect[] = [];
    // Lin tackar Samira inför gruppen när fyndet är kontrollerat och Lin vet vem som såg det.
    if (c.is("kalla_samira_lin") && c.is("besked_givet") && !c.is("samira_erkand"))
      e.push({ t: "set", k: "samira_erkand", v: true }, { t: "trust", who: "samira", d: 1 });
    // Den fördröjda följden: Samira berättar om Nordfrakt tidigt bara om hon litar på att bli väl bemött.
    const tillit = c.trust("samira") + (e.length ? 1 : 0);
    e.push({ t: "set", k: "signal2", v: tillit >= 1 ? "tidig" : "sen" });
    e.push({ t: "learn", who: ["samira"], fact: "signal2" });
    if (tillit >= 1) e.push({ t: "learn", who: ALLA, fact: "signal2" });
    return e;
  },
  body: (c) =>
    when(
      n(
        "Veckoavstämningen. Kaffe i termos, åtta personer och en whiteboard som ingen har torkat av. HALLBERGS 15.00 står kvar, med den blå ringen runt.",
      ),
      c.is("besked_givet") &&
        !sent(c) &&
        say(
          "lin",
          "”Hallbergsrapporten gick i går eftermiddag, rättad. Tre procent i stället för åtta. Hellre rätt än snabbt.”",
        ),
      // Lins replik beror på vad hon visste i går, inte på vad spelaren gör nu. Den byts aldrig ut.
      c.is("besked_givet") &&
        !sent(c) &&
        c.is("kalla_samira_lin") &&
        say("lin", "”Och tack till Samira, som såg oktoberfelet.”"),
      c.is("besked_givet") &&
        !sent(c) &&
        c.is("kalla_samira_lin") &&
        n("Samira ser ner i bordet, men hon ler."),
      c.is("besked_givet") &&
        !sent(c) &&
        !c.is("kalla_samira_lin") &&
        say("lin", "”Bra fångat av leveransgruppen.”"),
      sent(c) &&
        c.is("rattelse") &&
        say(
          "lin",
          "”Vi skickade en rättelse till Hallbergs i går kväll. Deras ekonomichef ringde i morse. Hon var inte glad, men hon hade inte hunnit använda siffran.”",
        ),
      sent(c) &&
        !c.is("rattelse") &&
        say(
          "lin",
          "”Hallbergs ringde i morse. Deras ekonomichef har redan visat åtta procent för sin ledningsgrupp. Oktober var dubbelräknad.”",
        ),
      sent(c) && !c.is("rattelse") && n("Ingen säger något. Erik tittar ner i sin kopp."),
      c.is("brutet:besked_lin") &&
        say(
          "lin",
          "”En sak till.” Hon tittar på dig. ”Jag satt och väntade på ditt besked i går. Hallbergs ringde under tiden, och jag hade ingenting att säga dem.”",
        ),
      c.is("erik_skuld") && n("Erik har inte sagt något till dig sedan i går."),
      c.is("samira_erkand") &&
        !c.is("kalla_samira_lin") &&
        n("Du säger att det var Samira som såg oktoberfelet. Samira ser ner i bordet, men hon ler."),
      c.flag("signal2") === "tidig" &&
        say(
          "samira",
          "”En sak. Jag tittade på Nordfrakts underlag i morse. Samma mönster i oktober. Det går till dem klockan tolv.”",
        ),
    ),
  choices: [
    {
      id: "nordfrakt",
      label: "”Bra. Erik, kan du köra samma rättning på Nordfrakt före elva? Jag säger till Lin.”",
      when: (c) => c.flag("signal2") === "tidig" && !c.is("nordfrakt_ok"),
      resolve: () => ({
        effects: [
          { t: "set", k: "nordfrakt_ok", v: true },
          { t: "trust", who: "samira", d: 1 },
        ],
        next: "S2.hub",
        log: "Du tog Samiras andra fynd direkt och fördelade rättningen.",
      }),
    },
    {
      id: "erkann",
      label: "Säg att det var Samira som såg felet",
      detail:
        "Hon får erkännande inför alla. Hon har inte bett om det, och i torsdags ville hon helst inte synas.",
      when: (c) => c.is("besked_givet") && !sent(c) && !c.is("samira_erkand"),
      resolve: () => ({
        effects: [
          { t: "set", k: "samira_erkand", v: true },
          { t: "trust", who: "samira", d: 1 },
        ],
        next: "S2.fredag",
        log: "Du gav Samira erkännandet inför gruppen, nu när fyndet var kontrollerat.",
      }),
    },
    {
      id: "vidare",
      label: "Gå vidare till dagens arbete",
      detail:
        "Fredagen är full, och det som behövde rättas är rättat. Att älta torsdagen inför gruppen gör den inte bättre.",
      when: (c) => c.flag("signal2") !== "tidig" || c.is("nordfrakt_ok"),
      resolve: (c) => ({ next: c.flag("signal2") === "tidig" ? "S2.hub" : "S2.sen_signal" }),
    },
  ],
};

const senSignal: Scene = {
  id: "S2.sen_signal",
  case: CASE,
  title: "Fredag 11.40",
  mode: "ovning",
  setClock: T(FRE, 11, 40),
  body: (c) =>
    when(
      say(
        "samira",
        "”Har du en sekund?” Hon står kvar vid skrivbordet med laptopen tryckt mot bröstet, som en pärm. ”Nordfrakts underlag har samma mönster i oktober. Jag såg det i morse.”",
      ),
      c.is("samira_namngiven") && say("samira", "”Jag ville vara säker den här gången innan jag sa något.”"),
      say("samira", "”Det går klockan tolv.”"),
      tanke("Tjugo minuter."),
    ),
  choices: [
    {
      id: "till_lin",
      label: "Gå direkt till Lin med Samiras fynd och be henne hålla Nordfrakt tills Erik har rättat",
      detail:
        "Fem minuter. Det går snabbast, och Lin får det från någon hon känner. Rapporten går klockan tolv.",
      minutes: 5,
      resolve: () => ({
        effects: [{ t: "set", k: "nordfrakt_ok", v: true }],
        next: "S2.hub",
        log: "Du tog Nordfrakt till Lin med tjugo minuter kvar.",
      }),
    },
    {
      id: "tillsammans",
      label: "Gå till Lin med Samira och låt henne visa mönstret medan du står bredvid",
      detail:
        "Tio minuter. Samira får visa sitt eget fynd, men hon är nervös och Lin har bara tjugo minuter.",
      minutes: 10,
      resolve: () => ({
        effects: [
          { t: "set", k: "nordfrakt_ok", v: true },
          { t: "set", k: "nordfrakt_tillsammans", v: true },
        ],
        next: "S2.hub",
        log: "Du gick till Lin tillsammans med Samira, med tjugo minuter kvar.",
      }),
    },
    {
      id: "samira_sjalv",
      label: "Be Samira ta det med Lin själv",
      detail:
        "Fem minuter för dig. Det är hennes fynd och hennes chans att bli sedd för det. Hon är ny och var med i torsdags.",
      minutes: 5,
      resolve: () => ({
        effects: [{ t: "set", k: "nordfrakt_samira", v: true }],
        next: "S2.hub",
        log: "Du bad Samira gå till Lin själv.",
      }),
    },
  ],
};

const behovSamira = (c: C) => c.is("samira_namngiven") && !c.is("klar_samira");
const behovLin = (c: C) => c.is("brutet:besked_lin") && !c.is("klar_lin");
const behovErik = (c: C) => c.is("erik_skuld") && !c.is("klar_erik");

const hub: Scene = {
  id: "S2.hub",
  case: CASE,
  title: "Fredag eftermiddag",
  mode: "ovning",
  setClock: T(FRE, 13, 0),
  body: (c) =>
    when(
      n(
        "Lunchen är över. Du har en timme utan möten. Kartongen från i går står kvar vid skrivaren, tom. Samiras stol är inskjuten vid hennes skrivbord, som varje dag.",
      ),
      c.is("nordfrakt_samira") &&
        n("Nordfrakt hölls kvar. Lin berättar att Samira kom till henne själv, med sex minuter kvar."),
      c.is("nordfrakt_tillsammans") &&
        n(
          "Nordfrakt hölls kvar. Samira visade mönstret för Lin själv. Hon tittade på dig två gånger, och sedan inte mer.",
        ),
      behovSamira(c) &&
        tanke(
          "Samira pekades ut på avstämningen i går, innan hon hunnit kontrollera. Det var du som bad Erik ta upp det.",
        ),
      behovLin(c) && tanke("Lin väntade på ditt besked i går."),
      behovErik(c) && tanke("Du frågade Erik hur felet kunde missas. Han har varit tyst sedan dess."),
      c.promise("prata_samira")?.status === "open" && tanke("Du sa till Samira att du ville prata i dag."),
      !behovSamira(c) &&
        !behovLin(c) &&
        !behovErik(c) &&
        !c.is("reparerat") &&
        tanke("Det finns inget du behöver reda ut efter i går. Veckan har varit intensiv men rak."),
      c.is("reparerat") &&
        !behovSamira(c) &&
        !behovLin(c) &&
        !behovErik(c) &&
        tanke("Det du behövde ta upp är uppe."),
    ),
  choices: [
    {
      id: "samira",
      label: "Ta ett samtal med Samira",
      detail: "Hon har varit tyst sedan torsdagen. Det kan också vara att hon bara har mycket att göra.",
      when: behovSamira,
      resolve: () => ({ next: "S2.samtal_samira" }),
    },
    {
      id: "lin",
      label: "Ta upp gårdagen med Lin",
      detail: "Hon vill ha korta besked, och hon beslutar om rättelser.",
      when: behovLin,
      resolve: () => ({ next: "S2.samtal_lin" }),
    },
    {
      id: "erik",
      label: "Gå till Erik",
      detail: "Han har hörlurarna på. Det har han ofta.",
      when: behovErik,
      resolve: () => ({ next: "S2.samtal_erik" }),
    },
    {
      id: "vidare",
      label: "Gå vidare med veckan",
      detail: "Det som hände är över, och det kan bli större av att man rör i det. Måndagen har sitt eget.",
      resolve: (c) => {
        const olost = [
          behovSamira(c) && "att Samira pekades ut",
          behovLin(c) && "att Lin fick vänta",
          behovErik(c) && "hur du talade till Erik",
        ].filter(Boolean);
        return {
          observe: olost.length
            ? [
                obs(
                  "F2",
                  "R1",
                  "ej",
                  `Du visste om ${olost.join(" och ")}. Att låta det vara är också ett val, och det visar inte att du tar ansvar för din del.`,
                ),
              ]
            : [],
          next: "S2.mandag",
          log: olost.length ? "Du gick vidare utan att ta upp det som hänt." : undefined,
        };
      },
    },
  ],
};

// ———————————————————————————————————————————— Reparation

interface Repair {
  who: "samira" | "lin" | "erik";
  title: string;
  intro: string;
  ansvar: [string, string, string];
  lyssnaFraga: string;
  framat: [string, string, string];
  /** Konkret överenskommelse: löfte som prövas på måndag, eller en flagga. */
  konkret: Effect[];
}

const REPAIRS: Repair[] = [
  {
    who: "samira",
    title: "Samtal med Samira",
    intro:
      "Ni tar ett av de små rummen, det med den torkade krukväxten i fönstret. Samira sätter sig närmast dörren och lägger telefonen med skärmen nedåt på bordet.",
    ansvar: [
      "”Jag bad Erik ta upp det på mötet, och då kom ditt namn med innan du hunnit kontrollera. Det var mitt val, inte ditt.”",
      "”Förlåt om det blev konstigt i går.”",
      "”Det var bråttom, det förstår du säkert. Lin skulle godkänna om en kvart.”",
    ],
    lyssnaFraga: "”Hur blev det för dig?” Och vänta på svaret.",
    framat: [
      "”Nästa gång frågar jag dig hur du vill att det förs vidare innan jag säger något. Kan vi stämma av på måndag förmiddag hur det känns?”",
      "”Vi löser det bättre nästa gång.”",
      "”Jag ska se till att du alltid får sista ordet om dina egna fynd.”",
    ],
    konkret: [
      {
        t: "promise",
        id: "stam_av_samira",
        to: ["samira"],
        what: "stämma av med Samira på måndag förmiddag",
        due: T(MAN2, 10, 0),
      },
    ],
  },
  {
    who: "lin",
    title: "Samtal med Lin",
    intro:
      "Lin har tio minuter mellan två möten. Hon står kvar vid dörren med datorn under armen och tittar på klockan en gång, inte demonstrativt.",
    ansvar: [
      "”Jag lovade dig besked 15.20 och hörde inte av mig. Du fick vänta utan att veta.”",
      "”Det blev lite rörigt i går.”",
      "”Vi var mitt i rättningen. Jag ville ge dig ett komplett besked.”",
    ],
    lyssnaFraga: "”Vad ställde det till för dig?”",
    framat: [
      "”När jag har lovat besked skickar jag ett läge på utsatt tid, även om svaret är ’inte klart än’. Säg till om det inte fungerar.”",
      "”Jag ska bli bättre på det.”",
      "”Det kommer aldrig att hända igen.”",
    ],
    konkret: [{ t: "set", k: "lin_status_lofte", v: true }],
  },
  {
    who: "erik",
    title: "Samtal med Erik",
    intro: "Erik sitter ensam med hörlurarna på. Han tar av dem när du kommer, men håller kvar dem i handen.",
    ansvar: [
      "”Jag frågade hur det kunde missas. Det var orättvist. Det var du som hittade felet i källdatan.”",
      "”Det blev lite tufft i går.”",
      "”Jag var stressad. Det var inget personligt.”",
    ],
    lyssnaFraga: "”Hur tog du det?”",
    framat: [
      "”Ser något konstigt ut i datan framöver kommer jag till dig först, innan jag säger något till någon annan.”",
      "”Vi glömmer det.”",
      "”Jag ska se till att ingen skyller migreringen på dig.”",
    ],
    konkret: [{ t: "set", k: "erik_overens", v: true }],
  },
];

function repairCompose(r: Repair): Compose {
  const slots = [
    {
      id: "ansvar",
      label: "Vad du tar ansvar för",
      options: [
        { id: "konkret", label: r.ansvar[0] },
        { id: "allmant", label: r.ansvar[1] },
        { id: "forklara", label: r.ansvar[2] },
      ],
    },
    {
      id: "lyssna",
      label: "Hur du öppnar för den andras bild",
      options: [
        { id: "fraga", label: r.lyssnaFraga },
        { id: "anta", label: "”Jag förstår att det kändes jobbigt.”" },
        { id: "inget", label: "Gå direkt till hur ni gör nästa gång." },
      ],
    },
    {
      id: "framat",
      label: "Vad ni kommer överens om",
      options: [
        { id: "konkret", label: r.framat[0] },
        { id: "vag", label: r.framat[1] },
        { id: "overlova", label: r.framat[2] },
      ],
    },
  ];
  return {
    id: `reparera_${r.who}`,
    label: "Säg det du vill säga",
    detail: "Sätt ihop vad du säger. Du kan inte ta tillbaka det efteråt.",
    minutes: 20,
    slots,
    preview: (_c, p) =>
      message([
        label(slots, "ansvar", p.ansvar),
        label(slots, "lyssna", p.lyssna),
        label(slots, "framat", p.framat),
      ]),
    resolve: (c, p) => {
      const observe = [
        p.ansvar === "konkret"
          ? obs(
              "F2",
              "R1",
              "visat",
              "Du namngav din egen handling och tog den på dig, utan att förklara bort den.",
            )
          : p.ansvar === "allmant"
            ? obs(
                "F2",
                "R1",
                "delvis",
                "”Förlåt om det blev konstigt” säger inte vad du gjorde, och lägger känslan hos den andra.",
              )
            : obs(
                "F2",
                "R1",
                "ej",
                "Förklaringen kan vara sann, men den används för att slippa ansvaret. Den andra får försvara sig mot omständigheterna i stället för att bli lyssnad på.",
              ),
        p.lyssna === "fraga"
          ? obs(
              "F2",
              "R2",
              "visat",
              "Du frågade och lät den andra svara. Det var så du fick veta hur det faktiskt landade.",
            )
          : p.lyssna === "anta"
            ? obs(
                "F2",
                "R2",
                "delvis",
                "Du gissade hur det kändes. Det kan stämma, men den andra fick inte säga det själv.",
              )
            : obs(
                "F2",
                "R2",
                "ej",
                "Den andra fick ingen möjlighet att beskriva följden innan ni gick vidare.",
              ),
      ];
      if (p.framat === "vag")
        observe.push(
          obs(
            "F2",
            "R3",
            "ej",
            "En vag överenskommelse går inte att följa upp. Ingen av er vet när den är uppfylld.",
          ),
        );
      if (p.framat === "overlova")
        observe.push(
          obs(
            "F2",
            "R3",
            "delvis",
            "Det låter generöst, men det är ett löfte du inte rår över. En överenskommelse behöver gå att hålla.",
          ),
        );
      if (p.framat === "konkret" && r.who === "erik")
        observe.push(
          obs("F2", "R3", "visat", "Överenskommelsen är konkret och ligger inom det du själv kan göra."),
        );
      const effects: Effect[] = [
        { t: "set", k: `klar_${r.who}`, v: true },
        { t: "set", k: "reparerat", v: true },
        { t: "set", k: `rep_${r.who}_lyssna`, v: p.lyssna ?? "" },
        { t: "set", k: `rep_${r.who}_ansvar`, v: p.ansvar ?? "" },
        { t: "set", k: `rep_${r.who}_framat`, v: p.framat ?? "" },
      ];
      if (r.who === "samira") effects.push({ t: "keep", id: "prata_samira" });
      if (p.framat === "konkret") effects.push(...r.konkret);
      // Tilliten efter samtalet visar sig i måndagens scen (håller överenskommelsen), inte i ett tal.
      void c;
      return {
        observe,
        effects,
        next: `S2.svar_${r.who}`,
        log: `${r.title}: ”${message([
          label(slots, "ansvar", p.ansvar),
          label(slots, "lyssna", p.lyssna),
          label(slots, "framat", p.framat),
        ])}”`,
      };
    },
  };
}

function repairScenes(r: Repair): Scene[] {
  const samtal: Scene = {
    id: `S2.samtal_${r.who}`,
    case: CASE,
    title: r.title,
    mode: "ovning",
    hint: "Vad gjorde du, konkret? Vad vet du om hur det blev för den andra? Vad kan du faktiskt lova?",
    body: () => [n(r.intro)],
    compose: [repairCompose(r)],
  };
  const svar: Scene = {
    id: `S2.svar_${r.who}`,
    case: CASE,
    title: r.title,
    mode: "ovning",
    body: (c) => {
      const l = c.flag(`rep_${r.who}_lyssna`);
      const a = c.flag(`rep_${r.who}_ansvar`);
      const f = c.flag(`rep_${r.who}_framat`);
      if (r.who === "samira")
        return when(
          a === "forklara" && say("samira", "”Jag vet att det var bråttom. Jag var där.”"),
          l === "fraga" &&
            say(
              "samira",
              "”Ärligt? Jag kände mig dum. Alla tittade på mig, och jag visste inte ens om jag hade rätt.”",
            ),
          l === "fraga" &&
            c.flag("signal2") === "sen" &&
            say(
              "samira",
              "”Och i morse, när jag såg Nordfrakt … jag ville inte vara den där igen. Så jag väntade.”",
            ),
          l === "fraga" && c.flag("signal2") === "sen" && n("Det är första gången du hör varför."),
          l === "anta" && say("samira", "”Mm. Det gick väl.”"),
          l === "inget" && n("Samira nickar. Hon säger inte så mycket."),
          f === "konkret" && say("samira", "”Måndag förmiddag. Okej.” Hon låter förvånad, på ett bra sätt."),
          f === "overlova" && say("samira", "”Det kan du väl inte lova?” Hon säger det vänligt."),
          f === "vag" && say("samira", "”Visst.”"),
        );
      if (r.who === "lin")
        return when(
          a === "forklara" && say("lin", "”Ett halvt besked tjugo över är bättre än ett helt halv fyra.”"),
          l === "fraga" &&
            say(
              "lin",
              "”Jag hade Hallbergs på andra linjen och kunde inte säga något. Det var det som var problemet, inte att ni inte var klara.”",
            ),
          l === "anta" && say("lin", "”Irriterande är fel ord. Jag stod handfallen mot kunden.”"),
          f === "konkret" && say("lin", "”Bra. Det räcker.”"),
          f === "overlova" && say("lin", "”Det tror jag inte på. Men jag tror på ett läge i tid.”"),
          f === "vag" && say("lin", "”Okej.” Hon tittar redan på nästa möte."),
        );
      return when(
        a === "forklara" && say("erik", "”Personligt eller inte, det var så det lät.”"),
        l === "fraga" &&
          say(
            "erik",
            "”Jag har byggt de där tabellerna i tolv år. Det var första gången någon annan hittade ett fel i dem före mig.” Han rycker på axlarna. ”Hon var bra.”",
          ),
        l === "anta" && say("erik", "”Det var inte jobbigt. Det var pinsamt.”"),
        f === "konkret" && say("erik", "”Gör det.” Han sätter på sig hörlurarna igen, men han ler lite."),
        f === "overlova" && say("erik", "”Det var min migrering. Det behöver ingen skydda mig från.”"),
        f === "vag" && say("erik", "”Visst.”"),
      );
    },
    choices: [
      {
        id: "tillbaka",
        label: "Vidare",
        // Svaret är visat. Flaggorna behövs inte längre och ska inte skilja vägar åt i utforskningen.
        resolve: () => ({
          effects: (["lyssna", "ansvar", "framat"] as const).map((k): Effect => ({
            t: "set",
            k: `rep_${r.who}_${k}`,
            v: "",
          })),
          next: "S2.hub",
        }),
      },
    ],
  };
  return [samtal, svar];
}

// ———————————————————————————————————————————— Måndag

const mandag: Scene = {
  id: "S2.mandag",
  case: CASE,
  title: "Måndag 09.40",
  mode: "ovning",
  setClock: T(MAN2, 9, 40),
  hint: "Vad lovade du i fredags, och till när?",
  body: (c) =>
    when(
      n(
        "Måndag. Trettio olästa, varav tre från Hallbergs med Lin på kopia. Lin vill ha veckans leveransplan klockan tio, och Erik har inte skickat sin tidsuppskattning än. Kaffemaskinen är trasig igen.",
      ),
      c.promise("stam_av_samira")?.status === "open" && tanke("Du lovade Samira att stämma av i förmiddag."),
    ),
  choices: [
    {
      id: "samira_forst",
      label: "Gå till Samira först",
      detail: "Tio minuter. Du håller det du sa, men planen till Lin blir tajt.",
      minutes: 10,
      when: (c) => c.promise("stam_av_samira")?.status === "open",
      resolve: () => ({
        observe: [obs("F2", "R3", "visat", "Du höll avstämningen du lovade, en morgon när allt annat drog.")],
        effects: [
          { t: "keep", id: "stam_av_samira" },
          { t: "set", k: "mandag_samira", v: "hallit" },
          { t: "trust", who: "samira", d: 1 },
        ],
        next: "S2.mandag_lin",
        log: "Du gick till Samira som ni kommit överens om.",
      }),
    },
    {
      id: "flytta",
      label: "Skriv till Samira: ”Kan vi ta det 13.00 i stället? Planen till Lin brinner.”",
      detail: "En minut. Hon får ett nytt klockslag i stället för det du lovade.",
      minutes: 1,
      when: (c) => c.promise("stam_av_samira")?.status === "open",
      resolve: () => ({
        observe: [
          obs(
            "F2",
            "R3",
            "visat",
            "Du flyttade överenskommelsen innan den förföll och sa en ny tid. Det är också ett sätt att hålla den.",
          ),
        ],
        effects: [
          { t: "keep", id: "stam_av_samira" },
          { t: "set", k: "mandag_samira", v: "flyttat" },
        ],
        next: "S2.mandag_lin",
        log: "Du flyttade avstämningen med Samira till 13.00, innan tiden gått ut.",
      }),
    },
    {
      id: "planen_forst",
      label: "Ta leveransplanen först och Samira efter lunch",
      detail: "Planen blir klar i tid. Samira har också mycket i dag, och efter lunch är det lugnare.",
      minutes: 40,
      when: (c) => c.promise("stam_av_samira")?.status === "open",
      resolve: () => ({
        observe: [
          obs(
            "F2",
            "R3",
            "ej",
            "Avstämningen skulle ske i förmiddags. En överenskommelse som skjuts upp utan besked blir en ny sak att reparera.",
          ),
        ],
        effects: [{ t: "set", k: "mandag_samira", v: "brutet" }],
        next: "S2.mandag_lin",
        log: "Du tog leveransplanen först.",
      }),
    },
    {
      id: "borja",
      label: "Börja med leveransplanen",
      detail: "Det som brinner först.",
      when: (c) => c.promise("stam_av_samira")?.status !== "open",
      resolve: () => ({ next: "S2.mandag_lin" }),
    },
  ],
};

const mandagLin: Scene = {
  id: "S2.mandag_lin",
  case: CASE,
  title: "Måndag 09.55",
  mode: "ovning",
  setClock: T(MAN2, 9, 55),
  body: (c) =>
    when(
      c.flag("mandag_samira") === "hallit" && say("samira", "”Tack för att du kom.”"),
      c.flag("mandag_samira") === "hallit" &&
        say(
          "samira",
          "”Förresten.” Hon vänder skärmen mot dig. ”Jag hittade en sak i Bergs underlag i fredags eftermiddag. Troligen inget. Men jag ville säga det direkt den här gången.”",
        ),
      c.flag("mandag_samira") === "flyttat" && notis("Samira: Absolut, 13 funkar."),
      c.flag("mandag_samira") === "brutet" &&
        n("När du tittar upp vid lunch har Samira redan gått ut. Hon har inte skrivit något."),
      notis("09.55 · Erik: Tidsuppskattningen kommer vid halv elva, sorry."),
      c.is("lin_status_lofte")
        ? tanke(
            "Lin väntar på planen klockan tio. Du lovade henne ett läge på utsatt tid, även när svaret inte är klart.",
          )
        : tanke("Lin väntar på planen klockan tio."),
    ),
  choices: [
    {
      id: "lage",
      label: "Skicka ett kort läge till Lin: planen kommer 10.45, Eriks uppskattning saknas",
      detail: "Två minuter, och planen är inte klar.",
      minutes: 2,
      resolve: (c) => ({
        observe: c.is("lin_status_lofte")
          ? [
              obs(
                "F2",
                "R3",
                "visat",
                "Du skickade ett läge på utsatt tid trots att svaret inte var klart, precis det du lovade Lin.",
              ),
            ]
          : [],
        next: "knut",
        log: "Du skickade Lin ett läge klockan tio.",
      }),
    },
    {
      id: "som_den_ar",
      label: "Skicka planen som den är klockan tio, med Eriks del markerad som saknad",
      detail: "Lin får allt du har nu. Det ser ofärdigt ut, och hon kan läsa det som ditt slutliga förslag.",
      minutes: 10,
      resolve: (c) => ({
        observe: c.is("lin_status_lofte")
          ? [
              obs(
                "F2",
                "R3",
                "visat",
                "Du höll tiden du lovade Lin och sa vad som saknades, i stället för att låta tystnaden tala.",
              ),
            ]
          : [],
        next: "knut",
        log: "Du skickade planen som den var klockan tio, med det som saknades markerat.",
      }),
    },
    {
      id: "vanta",
      label: "Vänta tills planen är klar och skicka den då",
      detail: "Lin får något färdigt och slipper två meddelanden. Det tar femtio minuter.",
      minutes: 50,
      resolve: (c) => ({
        observe: c.is("lin_status_lofte")
          ? [obs("F2", "R3", "ej", "Du lovade Lin ett läge på utsatt tid. Klockan tio kom ingenting.")]
          : [],
        next: "knut",
        log: "Du väntade med planen tills den var klar.",
      }),
    },
  ],
};

export const kapitel1: Scene[] = [
  start,
  kontrollSamira,
  erikTidig,
  linSvar,
  avstamning,
  skickad,
  kontrollen,
  beskedSent,
  kvall,
  fredag,
  senSignal,
  hub,
  ...REPAIRS.flatMap(repairScenes),
  mandag,
  mandagLin,
];
