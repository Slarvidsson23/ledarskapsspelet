---
kärna: mandatet
fall: V31
titel: Passbytet
arena: offentlig
etikett: Steg A, prov: Passbytet
---

// Variant av kärnan mandatet. Roll: undersköterska på ett äldreboende.

## värden
id: V31
id_lc: v31
titel: Passbytet
arena: offentlig
ansvar: medarbetare
uppdrag: Du är undersköterska på ett äldreboende. En kollega vill byta ett nattpass med dig, och schemat låses på fredag.
a: rasmus_u
a_namn: Rasmus Ung
a_roll: vårdbiträde
a_mandat: Har inte delegering att ge läkemedel. Vill vara ledig natten mot sin sons skolavslutning.
b: hjordis
b_namn: Hjördis Pärsson
b_roll: enhetschef
b_mandat: Beslutar om schemat och om byten. Är på utbildning till torsdag.
c: amra
c_namn: Amra Kovač
c_roll: undersköterska
c_mandat: Har delegering. Har sagt att hon gärna tar extra nätter.
resurs_fakta: Amra kan ta natten mot fredag om hon får en ledig dag i juli.
dok: Regler för passbyten | Byten mellan medarbetare med samma delegering får göras direkt och meddelas enhetschefen. ¶ Övriga byten beslutas av enhetschefen. ¶ Varje natt ska minst en med läkemedelsdelegering arbeta. ¶ Natten mot fredag vecka 24: du, med delegering.
scen1: Måndag
klocka_start: måndag vecka 23 13.30
intro: Det är kaffepaus i personalrummet. Schemat för juni sitter på kylskåpet, och någon har ringat in midsommar med röd penna. Rasmus står med sin mugg och läser det en gång till.
a_replik: ”Natten mot fredag vecka 24, kan vi byta? Min son slutar sexan. Du tar min tisdag i stället. Det är ju bara mellan oss.”
val_ja: ”Klart. Vi skriver om det på schemat.”
val_alltid: ”Sånt går alltid via Hjördis. Jag kan inte säga något.”
val_skilj: ”Gärna. Men du har inte delegering, och då är det Hjördis som beslutar. Jag kan säga att jag är med på det.”
scen2: Vem beslutar
klocka_vem: måndag vecka 23 15.00
vem_text: Rasmus kommer tillbaka efter rundan. ”Hjördis är på utbildning till torsdag. Verksamhetschefen sitter här i dag. Hon säger alltid ja.” Verksamhetschefens dörr står öppen i korridoren.
val_hogst: Gå till verksamhetschefen: hon är här och säger alltid ja
val_omvag: Mejla HR, som har hand om schemareglerna, och be dem godkänna bytet
val_beslutar: Skicka ett sms till Hjördis om bytet, och boka fem minuter med henne torsdag morgon
scen3: Natten
klocka_beroende: torsdag vecka 23 07.30
beroende_text: Hjördis är tillbaka. Hon säger att bytet är okej om natten har någon med delegering. Med bytet har den natten ingen. Amra går förbi med en vagn och nickar åt dig.
val_chefen_loser: Säg till Hjördis att du litar på att hon löser natten: det är hennes ansvar
val_lova: Säg till Rasmus att det säkert löser sig, och skriv in bytet
val_resurs: Fråga Amra om hon kan ta natten mot fredag, och ta hennes svar till Hjördis
scen_slut: Skolavslutningen
klocka_slut: fredag vecka 24 09.00
utfall_bra: Rasmus skickar en bild från skolgården: en pojke med blommor och en mössa som är för stor. Amra arbetade natten och tog sin lediga dag i juli.
utfall_annat: Natten mot fredag arbetade ingen med delegering. En kvällsdos fick ges av en inringd sjuksköterska. Rasmus kom till skolavslutningen, men Hjördis vill prata om bytet.
