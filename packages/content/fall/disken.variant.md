---
kärna: initiativet
fall: V34
titel: Disken efter lunchen
arena: naringsliv
etikett: Steg B, prov: Disken efter lunchen
---

// Variant av kärnan initiativet. Roll: kock på en lunchrestaurang.

## värden
id: V34
id_lc: v34
titel: Disken efter lunchen
arena: naringsliv
ansvar: medarbetare
uppdrag: Du är kock på en lunchrestaurang. Alla klagar på att disken blir sen varje dag, men ingen gör något.
b: ingvar
b_namn: Ingvar Sjö
b_roll: ägare och köksmästare
b_mandat: Beslutar om personal, inköp och hur köket arbetar.
behov_fakta: Tre fjärdedelar av väntetiden i disken kommer av att alla bleck kommer på en gång efter 13.15. Diskmaskinen står stilla mellan 11 och 13.
dok: Diskmaskinens logg, två veckor | 11.00–13.00: 4 körningar i snitt. ¶ 13.15–14.30: 31 körningar i snitt. ¶ Personal i disk: en person från 13.00. ¶ Klagomål från kvällspersonalen: ”Inga rena bleck kl 15.”
scen1: Personalmötet
klocka_start: måndag vecka 9 14.45
intro: Personalmötet hålls stående vid passet, med förklädena på. Alla har sagt samma sak om disken med olika ord. Någon har sagt att det var bättre när de hade den gamla maskinen. Du har länge velat byta till en ny diskmaskin med kortare program; du har till och med en offert i telefonen.
b_replik: ”Okej. Disken. Vad gör vi?”
val_roligt: Föreslå att ni köper en ny diskmaskin med kortare program
val_kansla: Föreslå att ni anställer en extra person i disken
val_underlag: Peka på loggen: maskinen står still före ett och dränks efter. Föreslå att ni diskar löpande under lunchen
scen2: Hur konkret
klocka_omfang: måndag vecka 9 14.50
omfang_text: Ingvar tittar på klockan. Kvällspersonalen kommer om en timme. ”Bra. Hur gör vi konkret?”
val_borde: ”Vi borde tänka mer på disken framöver.”
val_stort: ”Vi gör om hela arbetsfördelningen i köket.”
val_prova: ”I två veckor tar den som har salladsbordet bleck till disken var tjugonde minut från elva. Jag börjar i morgon. Vi tittar på loggen igen om två veckor.”
scen3: Efter mötet
klocka_forma: måndag vecka 9 15.10
forma_text: Mötet tog slut när kvällspersonalen kom. Ingen bestämde något. Arbetsschemat för veckan hänger på kylrumsdörren, och du har en penna i fickan.
val_kor: Skriv in det nya på schemat och börja i morgon
val_fraga_alla: Skriv i personalchatten: ”Vad vill ni göra med disken?”
val_forankra: Skriv förslaget till Ingvar med loggen, och fråga salladspersonen om hen är med. Be om svar före tisdag
scen_slut: Två veckor senare
klocka_slut: måndag vecka 11 15.00
utfall_bra: Loggen visar sjutton körningar före ett och sexton efter. Kvällspersonalen har rena bleck klockan tre. Någon har skrivit ”var 20:e min” på en lapp vid salladsbordet.
utfall_annat: Disken är lika sen som förut. Kvällspersonalen har börjat diska sina egna bleck.
utfall_delvis: Ni har prövat det ni bestämde. Disken är ungefär lika sen, och loggen ser ut som förut.
