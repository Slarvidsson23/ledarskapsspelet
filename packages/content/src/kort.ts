// Kunskapslagret: källor, citat, myter, pedagogiska grepp och målkonflikter bakom valen.
// Hänvisningarna gäller forskningsregistret i packages/ramverk. Citat är kontrollerade mot primärkällan.
import type { Card } from "@ledarskapsspelet/engine";

export const cards: Record<string, Card> = {
  kalla_reparation: {
    id: "kalla_reparation",
    kind: "kalla",
    title: "Att reparera förtroende",
    text: [
      "Experiment om förtroendebrott visar att det spelar roll hur den som gjort fel svarar. Särskilt viktigt är om brottet gällde förmåga eller avsikt, och om personen tar på sig sin del eller förnekar den.",
      "Forskningen gäller mest förhandlingar och arbetsgivare. Att föra över den till vardagen mellan kollegor är ett antagande, och spelet bedömer därför handlingen, inte om relationen blir bra igen.",
    ],
    refs: ["60"],
    lasMer: [
      "Kim, P. H., Ferrin, D. L., Cooper, C. D. och Dirks, K. T. (2004). Removing the shadow of suspicion. Journal of Applied Psychology, 89(1), 104–118.",
    ],
  },
  kalla_trygghet: {
    id: "kalla_trygghet",
    kind: "kalla",
    title: "Psykologisk trygghet",
    text: [
      "I team där man tror att det går att säga ifrån utan att straffas lär man sig mer och delar mer information. Det är ett av de mest undersökta sambanden i forskningen om arbetsgrupper.",
      "Många har dessutom outtalade regler för när det är farligt att säga ifrån, till exempel att aldrig ifrågasätta någon inför hans eller hennes chef. En överenskommelse i förväg gör sådana regler synliga.",
    ],
    refs: ["22", "24"],
    lasMer: [
      "Frazier, M. L. m.fl. (2017). Psychological safety: A meta-analytic review and extension. Personnel Psychology, 70(1), 113–165.",
      "Detert, J. R. och Edmondson, A. C. (2011). Implicit voice theories. Academy of Management Journal, 54(3), 461–488.",
    ],
  },
  myt_7_38_55: {
    id: "myt_7_38_55",
    kind: "myt",
    title: "Myten om 7–38–55",
    text: [
      "Påståendet: bara 7 procent av det vi kommunicerar ligger i orden, 38 procent i tonfallet och 55 procent i kroppsspråket.",
      "Siffrorna kommer från två små experiment på 1960-talet, där deltagare skulle tolka känslor när ett enda ord och tonfallet sa emot varandra. Om vanliga samtal säger de ingenting.",
      "Mehrabian skriver själv att siffrorna inte gäller om den som talar inte uttrycker känslor eller attityder.",
      "Det som stämmer: när ord och tonfall säger olika litar vi ofta på tonfallet. I ett samtal om något som gått snett räknas därför både vad du säger och hur. Men orden avgör om den andra vet vad du tar ansvar för.",
    ],
    refs: ["T28"],
    citat: {
      text: "… these equations are not applicable.",
      upphov: "Albert Mehrabian",
      kalla: "Mehrabian, A. Silent Messages, beskrivning av boken på kaaj.com/psych/smorder.html",
      status: "verifierat",
    },
  },
  myt_kultur_frukost: {
    id: "myt_kultur_frukost",
    kind: "myt",
    title: "Åt Drucker strategin till frukost?",
    text: [
      "Påståendet: Peter Drucker sa att kulturen äter strategin till frukost.",
      "Ingen har hittat uttrycket i Druckers böcker, artiklar eller intervjuer. Det tidigaste belägget är från en branschtidning år 2000, och uttrycket spreds senare som ett slagord i företag.",
      "Poängen kan ändå vara riktig: en plan som går emot hur folk faktiskt arbetar har svårt att lyckas. Men den får inte stöd av att ett känt namn sägs ligga bakom.",
    ],
    refs: [],
    citat: {
      text: "Culture eats strategy for breakfast.",
      upphov: "Tillskrivs ofta Peter Drucker",
      kalla: "Quote Investigator, ”Culture Eats Strategy for Breakfast”, 2017",
      status: "felattribuerat",
    },
  },
  metod_prova_fore: {
    id: "metod_prova_fore",
    kind: "metod",
    title: "Varför fallet kommer före teorin",
    text: [
      "Spelet låter dig välja innan du får förklaringen. Det är medvetet. Den som först försöker lösa ett problem och sedan får undervisning förstår begreppen bättre än den som får teorin först.",
      "Därför är ett misslyckande i en övning inte ett misslyckande i spelet. Det är en del av hur du lär dig.",
    ],
    refs: ["T06"],
  },
  metod_medaljer: {
    id: "metod_medaljer",
    kind: "metod",
    title: "Varför medaljerna inte gäller hur det gick",
    text: [
      "Medaljerna belönar sådant du gjort: läst en källa, prövat en annan väg, tagit ett sidouppdrag. Aldrig att berättelsen slutade lyckligt eller att ett val bedömdes som bra.",
      "Belöningar som man väntar sig och som hänger på prestation kan tränga undan lusten att göra saken för dess egen skull. Spelifiering hjälper lärandet när den stöder det, inte när den blir målet.",
    ],
    refs: ["T27", "T05"],
  },
  malkonflikt_skydda_synas: {
    id: "malkonflikt_skydda_synas",
    kind: "malkonflikt",
    title: "Skydda eller synas",
    text: [
      "Den som tagit skada av att stå ensam kan behöva skydd. Men den som alltid skyddas syns inte, och får inte heller visa att hon kan.",
      "Att ta upp fynd i någons namn ger trygghet nu och kostar synlighet sedan. Att låta personen ta upp dem själv ger synlighet, men kräver att du verkligen backar upp henne när det gäller.",
      "Det finns inget svar som tar bort konflikten. Det som går att bedöma är om du ser vad varje väg kostar, och om du håller det du lovar.",
    ],
    refs: ["22", "60"],
  },
};
