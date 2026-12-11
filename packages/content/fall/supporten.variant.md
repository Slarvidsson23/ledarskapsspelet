---
kärna: fraga-ratt
fall: V30
titel: Ärendena som studsade
arena: naringsliv
etikett: Steg A, prov: Ärendena som studsade
---

// Variant av kärnan fraga-ratt. Roll: samordnare i en kundsupport.

## värden
id: V30
id_lc: v30
titel: Ärendena som studsade
arena: naringsliv
ansvar: samordnare
uppdrag: Du samordnar kundsupporten på ett företag som säljer bokföringsprogram. Kunderna klagar på att deras ärenden stängs utan svar.
a: jonas_s
a_namn: Jonas Sjögren
a_roll: supporttekniker på kvällsskiftet
a_mandat: Anställd sedan tre veckor. Tar ärenden efter klockan fem.
b: pernilla
b_namn: Pernilla Hjort
b_roll: teamledare
b_mandat: Har lett teamet i sex år. Satte upp ärendesystemets regler.
unik_fakta: Jonas har sett att ärenden som kommer in efter klockan fem stängs automatiskt efter 24 timmar om ingen svarat, eftersom systemet räknar kvällen som en arbetsdag. Han trodde att det var meningen.
dok: Kundnöjdhet och ärendelogg, mars | Klagomål: ”Mitt ärende stängdes utan svar” — 23 st. ¶ Av dessa kom 21 in efter kl. 17. ¶ Regel i systemet: ”Stäng ärende efter en arbetsdag utan kundsvar.” ¶ Kvällsskift: Jonas Sjögren.
scen1: Måndagens möte
klocka_start: måndag vecka 13 09.00
intro: Teamet sitter i det lilla mötesrummet med whiteboarden som ingen suddar. Pernilla har siffrorna uppe på skärmen. Jonas sitter vid dörren med en energidryck; han har kommit in tidigt för mötet efter ett kvällsskift.
b_replik: ”Det är kunderna som inte svarar på våra frågor. Systemet stänger dem, det är så det ska vara.”
val_narmast: Fråga Pernilla, som satte upp reglerna och kan systemet bäst
val_alla: Fråga hela teamet på mötet om någon har sett något
val_unik: Fråga Jonas efter mötet, han tar ärendena efter klockan fem
scen2: Efter mötet
klocka_fragan: måndag vecka 13 09.40
fragan_text_ratt: Jonas har satt sig vid sitt skrivbord och lagt huvudet i händerna. Han tittar upp när du drar fram en stol.
fragan_text_narmast: Pernilla säger att reglerna är rätt uppsatta och att hon inte har sett något konstigt. På väg ut går du ändå förbi Jonas skrivbord. Han tittar upp när du stannar.
fragan_text_alla: Ingen hade något att säga på mötet. På väg ut går du ändå förbi Jonas skrivbord. Han tittar upp när du stannar.
val_bekrafta: ”Kvällarna är väl lugna, så de där ärendena hinner ni svara på?”
val_bred: ”Har du märkt något konstigt med ärendena?”
val_oppen: ”Nästan alla klagomål gäller ärenden som kom in efter fem. Vad händer med dem på kvällen?”
scen3: Systemet
klocka_svaret: måndag vecka 13 09.45
svaret_intro: Jonas tar en klunk av energidrycken.
a_svar: ”De stängs. Det trodde jag var meningen.”
val_ga_vidare: ”Okej. Då är det som Pernilla sa.”
val_skriftligt: ”Kan du skriva ner det i ett ärende, så tittar vi på det?”
val_aterge: ”De stängs. Av vem, och när?”
scen_slut: En månad senare
klocka_slut: måndag vecka 17 09.00
utfall_bra: Regeln räknar nu kvällen som en del av nästa arbetsdag. Klagomålen om stängda ärenden är två i april. Jonas har skrivit en lathund för kvällsskiftet.
utfall_annat: Pernilla har skickat ett mejl till kunderna om att svara snabbare. Klagomålen fortsätter, och nästan alla kommer in efter fem.
