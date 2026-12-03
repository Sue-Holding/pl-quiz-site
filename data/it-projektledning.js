// IT-orientering, 10 YHP. Tenta-quiz: 15 slumpade frågor ur banken, 80 % för godkänt (G).
// Frågorna gäller begrepp och ämnen, inte lektionernas övningsfall. Alternativen blandas varje gång.
addTopics("it10", []);
COURSES.find(c => c.id === "it10").hardExam = {
  t: "Tenta-quiz IT-orientering",
  desc: "slumpade frågor ur en bank på",
  button: "Starta tenta-quiz",
  size: 15,
  passPercent: 80,
  q: [
    // IT-begrepp
    ["Vilket av följande är hårdvara?", [
      "Ett operativsystem som styr datorn", "En router som kopplar ihop enheter", "En webbläsare för att öppna webbsidor", "En app för att boka tider"
    ], 1, "Hårdvara är fysiska delar. Operativsystem, webbläsare och appar är mjukvara."],
    ["Vad är skillnaden mellan data och information?", [
      "Data är råa värden, information är data med mening",
      "Data finns bara på papper och information finns bara i datorer",
      "Data är alltid hemligt medan information alltid är offentlig",
      "Data är en sorts hårdvara medan information är en sorts program"
    ], 0, "Siffran 19 är data. ”19 av 20 platser är bokade” är information, eftersom den får mening."],
    ["Vad gör en server i en digital tjänst?", [
      "Används av användaren för att öppna tjänsten i sin mobil",
      "Tar emot förfrågningar och levererar tjänstens funktioner",
      "Skyddar tjänsten genom att radera gammal information",
      "Förbinder tjänsten med internet genom trådlösa signaler"
    ], 1, "Servern svarar på förfrågningar från klienter. Användarens enhet är klienten."],
    ["Vad är en klient?", [
      "En dator som lagrar alla användares information centralt",
      "Ett nätverk som kopplar samman flera kontor med varandra",
      "En enhet eller ett program som används för att nå en tjänst",
      "En person som beställer en IT-lösning av en leverantör"
    ], 2, "Mobil, dator, app och webbläsare är exempel på klienter."],
    ["Vad gör ett nätverk möjligt i en digital lösning?", [
      "Att programmen alltid körs utan att behöva uppdateras",
      "Att all information sparas säkert för all framtid",
      "Att användarens behörigheter ändras automatiskt",
      "Att information kan skickas och tas emot mellan delarna"
    ], 3, "Nätverk (wifi, mobilnät, internet) gör att klient och server kan kommunicera."],
    ["Vad kännetecknar en molntjänst?", [
      "All utrustning står hos användaren och sköts av egen personal",
      "Servrar och lagring levereras som tjänst över internet",
      "Tjänsten fungerar bara när användaren är helt frånkopplad",
      "Tjänsten ägs alltid av användaren och kan inte delas med andra"
    ], 1, "I molnet levererar en leverantör resurser över internet. Därför behöver man veta vem som ansvarar för vad."],
    ["Vilken uppgift har en databas?", [
      "Skicka information mellan användarens enhet och servern",
      "Bestämma reglerna för hur lösningen ska bete sig",
      "Lagra information och ge programvaran åtkomst",
      "Visa tjänsten för användaren i en webbläsare"
    ], 2, "Databasen lagrar till exempel medlemmar, tider och bokningar. Reglerna finns i programvaran."],
    ["Vilken lista innehåller bara programvara (mjukvara)?", [
      "Router, nätverkskabel och en mobiltelefon",
      "Operativsystem, skärm och ett tangentbord",
      "Webbläsare, bokningsapp och en nätverkskabel",
      "Operativsystem, webbläsare och en bokningsapp"
    ], 3, "Kabel, skärm, tangentbord och router är hårdvara."],
    // System, tjänst, IT-landskap och roller
    ["Vad är skillnaden mellan ett system och en tjänst?", [
      "Ett system är alltid billigare att driva än en tjänst",
      "En tjänst är bara ett annat ord för ett program",
      "Systemet är teknik, tjänsten är värdet användaren får",
      "Ett system saknar användare medan en tjänst har många"
    ], 2, "Användaren bryr sig oftast om tjänsten, inte om tekniken bakom."],
    ["Vad menas med IT-landskapet i en organisation?", [
      "Den fysiska byggnaden där organisationens servrar står",
      "Alla system som tillsammans stödjer hela verksamheten",
      "Listan över alla anställda som arbetar inom IT-avdelningen",
      "Organisationens strategi för att köpa ny utrustning"
    ], 1, "IT-landskapet är större än ett enskilt system, med flera system som samspelar."],
    ["Vilken roll har drift i en IT-organisation?", [
      "Ta fram nya funktioner enligt beställarens önskemål",
      "Besluta vilka förbättringar som ska prioriteras långsiktigt",
      "Ta emot användarnas frågor och registrera första ärendet",
      "Hålla tjänsten tillgänglig, säker och stabil löpande"
    ], 3, "Drift är det löpande arbetet: övervakning, backup, uppdateringar och hantering av störningar."],
    ["Vilken roll har förvaltning i en IT-organisation?", [
      "Hålla lösningen relevant genom långsiktig utveckling",
      "Övervaka servrarna dygnet runt och återställa vid avbrott",
      "Genomföra en tidsbegränsad förändring och lämna över",
      "Svara på användarnas frågor och registrera ärenden"
    ], 0, "Förvaltning kopplar lösningen till verksamhetens behov över tid. Drift håller tekniken igång."],
    ["Vad kännetecknar ett projekt jämfört med drift och förvaltning?", [
      "Det är tillfälligt och genomför en förändring",
      "Det är löpande och övervakar tjänsten dagligen",
      "Det är långsiktigt och prioriterar vidareutveckling",
      "Det är permanent och tar emot användarnas ärenden"
    ], 0, "Projektet är tillfälligt, medan drift är löpande och förvaltning långsiktig."],
    ["Vem tar normalt emot användarnas frågor som första kontakt?", [
      "Utvecklingen, som ändrar programkoden direkt",
      "Servicedesk, som registrerar och prioriterar ärendet",
      "Förvaltningen, som beslutar om nästa års budget",
      "Leverantörens ledning, som godkänner alla ärenden"
    ], 1, "Servicedesk (support) är användarens väg in och registrerar, prioriterar och eskalerar ärenden."],
    ["Varför är en lösning inte klar bara för att den är tekniskt färdig?", [
      "Tekniskt färdiga lösningar behöver alltid byggas om",
      "Färdig betyder alltid att leverantören har fakturerat",
      "Den måste också kunna användas, stödjas och förvaltas",
      "Projektet är klart först när all hårdvara har bytts ut"
    ], 2, "Färdig kan betyda olika saker: testad, accepterad, redo att användas och redo att stödjas och förvaltas."],
    ["Vad är syftet med en bra överlämning från projekt till drift och förvaltning?", [
      "Projektgruppen kan fortsätta arbeta med lösningen utan beställare",
      "Dokumentationen kan tas bort eftersom tjänsten nu fungerar",
      "Alla kända fel kan döljas så att användarna inte oroas",
      "Mottagaren vet vad som lämnas över och vem som ansvarar"
    ], 3, "Överlämningen ska göra det tydligt vad som lämnas över, vem som tar emot och vilket ansvar som följer med."],
    // ITIL och ITSM
    ["Vad är ITIL?", [
      "En lag som alla IT-organisationer i Sverige måste följa",
      "Ett program som övervakar servrar och skickar larm",
      "Vägledning med gemensamma begrepp för IT-tjänster",
      "En standardiserad modell för att bygga mjukvara"
    ], 2, "ITIL är ett stöd, inte en lag och inte en regelbok."],
    ["Vad handlar ITSM (IT Service Management) om?", [
      "Hur man levererar, stödjer och förbättrar IT-tjänster",
      "Hur nya program utvecklas från första idén till färdig kod",
      "Hur hårdvara köps in till lägsta möjliga pris på marknaden",
      "Hur informationssäkerhet regleras av myndigheter"
    ], 0, "ITSM är själva arbetet med IT-tjänster. ITIL är ett stöd för hur det kan göras."],
    ["Vad är en incident i ITIL?", [
      "En planerad uppdatering av en tjänst på kvällen",
      "Orsaken som ligger bakom flera återkommande fel",
      "Ett oplanerat avbrott eller en försämring av en tjänst",
      "En användares önskan om en extra behörighet"
    ], 2, "Målet vid en incident är att få tjänsten att fungera igen snabbt, inte att hitta orsaken."],
    ["Vad är ett problem i ITIL?", [
      "Ett fel som användaren upptäcker och rapporterar först",
      "En bakomliggande orsak till en eller flera incidenter",
      "En ändring som genomförs på ett kontrollerat sätt",
      "En vanlig fråga som användaren kan få svar på direkt"
    ], 1, "Problemhantering söker orsaker och mönster för att minska risken för nya incidenter."],
    ["Vad är en förändring (change) i ITIL?", [
      "Ett oplanerat avbrott som måste åtgärdas omgående",
      "Kontrollerad ändring som ska minska risk och öka nytta",
      "En fråga om en standardtjänst som kan beställas",
      "Ett larm från övervakningen om att något närmar sig en gräns"
    ], 1, "En förändring är planerad och kontrollerad, till exempel en ny version eller konfiguration."],
    ["En användare ber om en ny behörighet till ett system. Vad är det?", [
      "En incident, eftersom något har slutat fungera för användaren",
      "Ett problem, eftersom orsaken till ett fel måste utredas",
      "En servicebegäran, alltså en vanlig och förväntad beställning",
      "En händelse, eftersom övervakningen har registrerat något"
    ], 2, "En servicebegäran är en förväntad beställning, som att ändra en e-postadress eller få en behörighet."],
    ["Samma fel har inträffat tre måndagar i rad och ingen vet varför. Vad bör göras?", [
      "Problemhantering för att hitta orsaken och förebygga fler fel",
      "Servicebegäran för att få felet registrerat som en beställning",
      "Förändringshantering för att stänga av tjänsten för all framtid",
      "Enbart nya incidenter, eftersom varje måndag räknas separat"
    ], 0, "Återkommande fel med okänd orsak är ett problem. Incidenter löser symtomen, problemhantering söker orsaken."],
    ["Vad avgör prioriteringen av en incident?", [
      "Vilken användare som ringde först till servicedesk",
      "Hur länge felet har funnits innan det upptäcktes",
      "Antal som påverkas och hur snabbt felet måste lösas",
      "Vilken tekniker som har minst att göra just nu"
    ], 2, "Prioritering handlar om påverkan (hur många) och brådska (hur snabbt)."],
    ["Vad innebär eskalering?", [
      "Att ett ärende stängs eftersom ingen kan lösa det",
      "Att den som gjort fel får ta över hela ärendet",
      "Att användaren själv får ansvaret för att lösa felet",
      "Att rätt person kopplas in när kompetens krävs"
    ], 3, "Eskalering handlar om rätt person vid rätt tillfälle, inte om att någon har gjort fel."],
    // Livscykel, miljöer och acceptans
    ["Vilken ordning är rimlig i en IT-systemlivscykel?", [
      "Behov, analys, genomförande, test, lansering, förvaltning",
      "Lansering, behov, test, analys, förvaltning, genomförande",
      "Genomförande, förvaltning, behov, test, lansering, analys",
      "Test, behov, lansering, genomförande, analys, förvaltning"
    ], 0, "Livscykeln börjar med behovet och fortsätter efter lanseringen med drift och förvaltning."],
    ["Vilket påstående om livscykeln stämmer?", [
      "Varje fas måste vara helt avslutad innan nästa börjar",
      "Aktiviteter kan överlappa, upprepas och göras i mindre steg",
      "Livscykeln slutar i och med lanseringen av lösningen",
      "Förvaltningen involveras först när projektet har avslutats"
    ], 1, "Livscykeln är strukturerad men inte helt linjär. Lanseringen är en övergång, inte slutet."],
    ["Var arbetar verkliga användare med verklig information?", [
      "I testmiljön, där lösningen kontrolleras före lansering",
      "I utvecklingsmiljön, där lösningen byggs och ändras",
      "I alla miljöer, eftersom de innehåller samma information",
      "I produktionsmiljön, där tjänsten används skarpt"
    ], 3, "Utveckling är repetitionen, test är genrepet och produktion är premiären med riktig publik."],
    ["Varför bör testmiljön likna produktionsmiljön?", [
      "För att användarna ska kunna arbeta i båda samtidigt",
      "För att utvecklingsmiljön då kan stängas av direkt",
      "För att testet ska säga något om skarp drift",
      "För att slippa göra något test inför lanseringen"
    ], 2, "Om miljöerna skiljer sig mycket säger testresultatet lite om verkligheten."],
    ["Vad är skillnaden mellan test och acceptans?", [
      "Test görs av användare och acceptans görs av utvecklare",
      "Test ger underlag, acceptans är ett ställningstagande",
      "Test och acceptans är två namn för samma kontroll",
      "Acceptans görs före test för att spara tid i projektet"
    ], 1, "Testet kontrollerar lösningen mot krav. Acceptans är när en ansvarig part bedömer att den kan tas emot."],
    ["Vad kan saknas trots att en lösning är tekniskt testad?", [
      "Ett större antal kodrader i själva systemet",
      "Nya servrar som alltid måste köpas före lansering",
      "Ett nytt namn och en ny logotyp för tjänsten",
      "Utbildade användare och förberedd support"
    ], 3, "Införandet berör teknik, information, människor och arbetssätt, inte bara att koden fungerar."],
    ["Vad kan en reservplan vid lansering innebära?", [
      "Att återgå till tidigare version eller arbeta manuellt",
      "Att fortsätta lanseringen oavsett vad som händer i drift",
      "Att radera användarnas information och börja om",
      "Att vänta med att tala om problemet för användarna"
    ], 0, "En reservplan gör att organisationen kan hantera en lansering som inte fungerar som planerat."],
    // Informationssäkerhet och GDPR
    ["Vilka tre skyddsbehov brukar informationssäkerhet utgå från?", [
      "Konfidentialitet, kostnad och användbarhet",
      "Konfidentialitet, riktighet och tillgänglighet",
      "Integritet, hastighet och lagringsutrymme",
      "Tillgänglighet, lojalitet och dokumentation"
    ], 1, "Konfidentialitet, riktighet och tillgänglighet (ofta förkortat KRT)."],
    ["Vad betyder konfidentialitet?", [
      "Information ska vara korrekt och skyddad mot oönskade ändringar",
      "Information och tjänster ska gå att använda när de behövs",
      "Information ska inte bli tillgänglig för obehöriga",
      "Information ska sparas i minst tio år"
    ], 2, "Riktighet handlar om att information är korrekt, tillgänglighet om att den går att använda."],
    ["En anställd kan se en kunds kontouppgifter utan att behöva dem i arbetet. Vilket skyddsbehov brister?", [
      "Tillgänglighet, eftersom systemet inte går att använda",
      "Riktighet, eftersom uppgifterna har ändrats av någon",
      "Integritet och lagring, eftersom uppgifterna är för gamla",
      "Konfidentialitet, eftersom obehöriga får tillgång"
    ], 3, "När någon obehörig kan ta del av information brister konfidentialiteten."],
    ["Ett kundregister visar fel adress på många kunder efter ett inmatningsfel. Vilket skyddsbehov brister främst?", [
      "Riktighet, eftersom informationen inte stämmer",
      "Konfidentialitet, eftersom obehöriga ser registret",
      "Tillgänglighet, eftersom registret inte går att öppna",
      "Konfidentialitet, eftersom adresserna är hemliga uppgifter"
    ], 0, "Felaktig eller oönskat ändrad information är en brist i riktighet."],
    ["Vilken ordning har en riskkedja?", [
      "Hot, åtgärd, tillgång, konsekvens, sårbarhet, händelse",
      "Åtgärd, sårbarhet, hot, tillgång, händelse, konsekvens",
      "Tillgång, hot, sårbarhet, händelse, konsekvens, åtgärd",
      "Konsekvens, hot, tillgång, åtgärd, händelse, sårbarhet"
    ], 2, "Tillgång, hot, sårbarhet, oönskad händelse, konsekvens och åtgärd. Åtgärden ska svara på sårbarheten."],
    ["Vad är en sårbarhet i en riskkedja?", [
      "Den möjliga orsaken till att något oönskat händer",
      "En svaghet som gör att en oönskad händelse blir möjlig",
      "Det som har värde för verksamheten och behöver skyddas",
      "Följden som uppstår när den oönskade händelsen inträffar"
    ], 1, "Tillgången är det som skyddas, hotet är orsaken, sårbarheten är svagheten och konsekvensen är följden."],
    ["Vad innebär minsta nödvändiga åtkomst?", [
      "Alla får läsa men bara administratörer får ändra",
      "Åtkomst som ges brett i förväg så att ingen behöver be om mer",
      "Åtkomst som behålls oförändrad även när arbetsuppgiften byts",
      "Åtkomst som motsvarar arbetsuppgiften och tidsbegränsas"
    ], 3, "Åtkomsten ska inte vara bredare eller finnas längre än behovet, och ändras när arbetsuppgiften ändras."],
    ["Vilken behörighet innebär att man kan hantera användare och inställningar?", [
      "Läsa, att ta del av information utan att kunna ändra den",
      "Ändra, att rätta eller uppdatera information",
      "Administrera, att hantera användare och inställningar",
      "Radera, att ta bort information permanent"
    ], 2, "De fyra behörigheterna är läsa, ändra, radera och administrera."],
    ["Vilket av följande är en personuppgift?", [
      "Ett företags organisationsnummer för ett aktiebolag",
      "En anonym sammanställning av antal besökare per dag",
      "Ett kundnummer som kan kopplas till en levande person",
      "En allmän text om öppettider på företagets webbplats"
    ], 2, "En personuppgift kan direkt eller indirekt kopplas till en levande person, även ett nummer eller en teknisk uppgift."],
    ["Vem bestämmer ändamål och sätt för behandlingen av personuppgifter enligt GDPR?", [
      "Personuppgiftsbiträde, som behandlar uppgifter åt den ansvariga",
      "Den registrerade, som lämnat uppgifterna till verksamheten",
      "Projektledaren, som alltid ansvarar för all behandling",
      "Personuppgiftsansvarig, som avgör ändamål och sätt"
    ], 3, "Biträdet behandlar för den ansvarigas räkning. Projektledaren ser till att ansvar och frågor blir synliga."],
    ["Vilken GDPR-princip innebär att man bara samlar in de personuppgifter som behövs?", [
      "Uppgiftsminimering: bara det som behövs för ändamålet",
      "Lagringsminimering: inte spara längre än nödvändigt",
      "Riktighet: uppgifterna ska vara korrekta och aktuella",
      "Ändamålsbegränsning: uppgifter används bara för sitt ändamål"
    ], 0, "Principerna är bland annat uppgiftsminimering, lagringsminimering, riktighet och ändamålsbegränsning."]
  ]
};