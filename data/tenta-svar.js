// Tenta-test (svår): egna frågor på YH-nivå om projektmodeller, ITIL/Lean och digitala verktyg.
// Alternativen blandas varje gång quizet startas. 15 slumpade frågor ur banken, 80 % för godkänt.
COURSES.find(c => c.id === "pl55").hardExam = {
  t: "Tenta-test (svår)",
  size: 15,
  passPercent: 80,
  q: [
    // Projektmodeller
    ["Ett projekt har lagstadgade krav, fast slutdatum och avtalade delleveranser från en leverantör. Vilken styrning ger bäst förutsägbarhet?", [
      "Korta sprintar där leverantören löpande får justera omfattningen",
      "Faser med beslutspunkter vid avtalade delleveranser",
      "Öppen prioritering på en Kanban-tavla utan fasta delmål",
      "Daglig omprioritering av kraven utifrån teamets samlade känsla"
    ], 1, "Fasta krav, datum och avtal kräver planerade beslutspunkter. Löpande ändrad omfattning vore en risk för avtalet."],
    ["Teamet levererar varje sprint, men beställaren upplever att användarna inte får det bättre. Vad pekar det främst på?", [
      "Att sprinterna borde vara längre så att mer hinner levereras",
      "Att Daily Scrum borde hållas senare på dagen för bättre fokus",
      "Att sprintmålen saknar koppling till användarnas behov",
      "Att teamet behöver fler utvecklare för att höja leveranstakten"
    ], 2, "Att leverera ofta är inte samma sak som att skapa nytta. Sprintmålen ska kopplas till behov och effekt."],
    ["Vad skiljer Kanban från Scrum i hur arbetet styrs?", [
      "Kanban saknar all form av prioritering medan Scrum prioriterar i backloggen",
      "Kanban kräver en produktägare medan Scrum inte kräver några särskilda roller",
      "Kanban begränsar pågående arbete, Scrum arbetar i tidsboxade sprintar",
      "Kanban används enbart i driftarbete medan Scrum enbart används i nyutveckling"
    ], 2, "Kanban styr flödet med gränser för pågående arbete (WIP). Scrum använder sprintar med fast längd. Båda kan användas i både drift och utveckling."],
    ["Teamet är oense om hur uppgifterna ska fördelas och produktägaren vill att Scrum Master avgör. Vad är mest rimligt?", [
      "Scrum Master fördelar uppgifterna eftersom rollen leder teamet",
      "Scrum Master godkänner alla förändringar i produktens backlogg",
      "Scrum Master beslutar om budget och slutdatum åt styrgruppen",
      "Scrum Master coachar teamet att själva organisera sitt arbete"
    ], 3, "Scrum Master är ingen chef. Rollen coachar, facilitar och undanröjer hinder, medan teamet själva avgör hur arbetet fördelas."],
    ["Vilken risk är störst när hybrid införs utan tydlig rollfördelning mellan styrgrupp och team?", [
      "Att teamet levererar tidigare än vad planen förutsätter",
      "Att omfattningsbeslut fattas på två nivåer med olika logik",
      "Att kraven blir för stabila för att kunna ändras alls",
      "Att dokumentationen blir för noggrann för styrgruppens behov"
    ], 1, "I hybrid finns både fasta ramar och agil prioritering. Utan tydliga mandat kan styrgruppen och teamet besluta om samma sak på olika grunder."],
    ["När är vattenfall ett rimligare val än agilt arbete?", [
      "När användarna ska pröva flera lösningar i tidiga versioner",
      "När teamet vill slippa planera och dokumentera i förväg",
      "När beställaren inte vill ha någon insyn före slutleverans",
      "När kraven är stabila och ändringar efter beslut är dyra"
    ], 3, "Vattenfall passar när kraven är kända och sena ändringar blir kostsamma. Tidig prövning av lösningar talar för agilt."],
    ["Vad bidrar Definition of Done med i ett Scrum-team?", [
      "En lista över funktioner som beställaren redan godkänt i förväg",
      "En gemensam kvalitetsnivå för allt som kallas färdigt",
      "Krav som endast gäller under projektets allra första sprint",
      "Den tidpunkt då produktägaren bestämmer att projektet ska avslutas"
    ], 1, "DoD är teamets gemensamma definition av färdigt. Utan den kan ”klart” betyda olika saker för olika personer."],
    ["Ledningen vill mitt i sprinten byta prioritet. Vad är mest rimligt i Scrum?", [
      "Byta sprintmål direkt eftersom ledningen alltid går före teamet",
      "Vänta med önskemålet tills hela projektet har avslutats",
      "Låta utvecklarna själva avgöra vilket önskemål som väger tyngst",
      "Samtala med produktägaren och ordna ändringen i backloggen"
    ], 3, "Produktägaren ordnar backloggen. Nya önskemål prioriteras där, och sprintmålet ändras inte slentrianmässigt mitt i sprinten."],
    ["Varför räcker det inte att kalla arbetsveckan för sprint för att arbetet ska vara agilt?", [
      "Agilt kräver att hela teamet sitter på samma plats varje dag",
      "Agilt handlar om arbetssätt, inte om vad perioden kallas",
      "Agilt kräver att varje sprint är exakt två veckor lång, utan undantag",
      "Agilt kräver att samtliga krav fastställs innan sprinten startar"
    ], 1, "Benämningen säger lite. Det som avgör är om teamet arbetar med återkoppling, prioriterad backlogg, ansvar och anpassning."],
    ["Vad händer enligt Kanban med ledtiden när teamet har många uppgifter pågående samtidigt?", [
      "Ledtiden minskar eftersom fler uppgifter påbörjas parallellt",
      "Ledtiden påverkas inte så länge teamets storlek är oförändrad",
      "Ledtiden minskar om beställaren omprioriterar uppgifterna dagligen",
      "Ledtiden ökar eftersom varje uppgift får vänta längre på sin tur"
    ], 3, "Mycket pågående arbete ger kö och väntan. Därför begränsar Kanban antalet uppgifter som är påbörjade samtidigt."],
    // ITIL och Lean
    ["En tjänst stannar varje måndag efter samma schemalagda körning, och teamet startar om den varje gång. Vad saknas enligt ITIL?", [
      "Problemhantering som utreder grundorsaken till störningarna",
      "Förändringshantering som förbjuder alla uppdateringar i tjänsten",
      "Fler registrerade incidenter som kan visa belastningen på teamet",
      "Ett servicenivåavtal som tillåter längre driftstopp på måndagar"
    ], 0, "Omstart löser incidenten men inte orsaken. Problemhantering söker grundorsaken så att felet inte återkommer."],
    ["Vad är huvudsyftet med ett servicenivåavtal (SLA)?", [
      "Beskriva hur tjänsten ska kodas, testas och dokumenteras internt",
      "Bestämma vem i projektet som får godkänna ändringar i budgeten",
      "Tydliggöra vilken servicenivå som utlovas och hur den följs upp",
      "Lista alla incidenter som inträffat under föregående kvartal"
    ], 2, "SLA gör förväntningarna mellan leverantör och kund tydliga, till exempel svarstid och tillgänglighet, och hur de mäts."],
    ["En akut säkerhetsuppdatering måste införas utanför ordinarie ändringsfönster. Hur förhåller sig ITIL:s förändringshantering till det?", [
      "Den hoppas över eftersom åtgärden är akut och därmed godkänd",
      "Den ersätts helt av driftteamets egen och snabba bedömning",
      "Den används ändå, med snabbare beslut om risk och återställning",
      "Den gäller bara förändringar i dokumentation och rutiner"
    ], 2, "Även akuta förändringar behöver risk- och påverkansbedömning och en plan för återställning, men med snabbare beslutsväg."],
    ["Vilket av följande är tydligast slöseri (muda) i ett supportflöde enligt Lean?", [
      "Kunden får en kvittens så fort ärendet har tagits emot",
      "Ärendet kategoriseras så att det går att följa upp senare",
      "Teamet går igenom återkommande ärenden en gång i veckan",
      "Ärendet väntar i en kö på manuell omfördelning mellan team"
    ], 3, "Väntan och onödiga överlämningar skapar inget värde för kunden. Kvittens, kategorisering och uppföljning bidrar däremot till flödet."],
    ["Vad innebär ett pull-system i Lean?", [
      "Arbete skickas vidare så snart föregående steg är klart",
      "Arbete påbörjas när nästa steg har kapacitet och behov",
      "Ledningen tar tillbaka uppgifter för att ändra prioritet",
      "Alla uppgifter fördelas på teamet i början av månaden"
    ], 1, "I ett pull-system styr efterfrågan och kapacitet längre fram i flödet vad som påbörjas. Det minskar köer och ofärdigt arbete."],
    ["Ett supportärende kräver kort arbetstid men har lång ledtid från mottagande till svar. Vad tyder det oftast på?", [
      "Att teamet håller för hög kvalitet i varje enskilt ärende",
      "Att ärendena är så enkla att de inte behöver någon process",
      "Att en stor del av tiden är väntan och inte värdeskapande",
      "Att kunderna prioriterar ärendena i fel ordning inför teamet"
    ], 2, "Stor skillnad mellan arbetstid och ledtid pekar på väntan i flödet. Det är en typisk fråga för värdeflödesanalys."],
    ["Vad kännetecknar kontinuerlig förbättring (kaizen) i Lean?", [
      "En engångsinsats som ledningen genomför utan teamets medverkan",
      "Förändringar som bara inleds när det finns projektbudget avsatt",
      "Ändringar som beslutas vid årsskiftet utan någon uppföljning",
      "Små löpande förbättringar utifrån observationer i dagligt arbete"
    ], 3, "Kaizen bygger på små, ständiga förbättringar som de som utför arbetet själva identifierar och prövar."],
    ["Varför är en gemensam servicedesk värdefull som kontaktpunkt för användare i ITIL:s tänkande?", [
      "Användarna får en tydlig väg in och ärenden kan följas upp",
      "Utvecklarna slipper helt och hållet kontakt med användarna",
      "Alla ärenden kan lösas av en person utan någon eskalering",
      "Användare kan själva ändra ärendets prioritet och servicenivå"
    ], 0, "En tydlig ingång gör att ärenden registreras, prioriteras, eskaleras och följs upp på ett enhetligt sätt."],
    // Digitala verktyg
    ["Burndown-grafen visar att återstående arbete ligger över den planerade linjen halvvägs in i sprinten. Vad är en rimlig första åtgärd?", [
      "Ta bort grafen eftersom den bara visar redan gjort arbete",
      "Undersöka orsaken och vid behov justera sprintens innehåll",
      "Förlänga sprinten så att linjen ändå når noll vid slutet",
      "Lägga till nya uppgifter utan att ändra några prioriteringar"
    ], 1, "Grafen är en signal. Man undersöker om det beror på blockeringar, underskattning eller utökat innehåll och anpassar därefter."],
    ["Varför är beroenden viktiga att registrera i ett planeringsverktyg som Jira?", [
      "För att antalet kommentarer ska bli jämnt fördelat på uppgifterna",
      "För att förseningar kan följas till de uppgifter de påverkar",
      "För att samma person alltid ska utföra uppgifter som hör ihop",
      "För att alla uppgifter ska få lika stor kostnad i planen"
    ], 1, "Med registrerade beroenden syns vilka efterföljande uppgifter och milstolpar en försening riskerar att flytta."],
    ["En aktivitet på den kritiska linjen i Gantt-schemat släpar. Vad bör projektledaren undersöka först?", [
      "Om aktiviteten kan döljas i schemat tills den blivit klar",
      "Om aktivitetens färg stämmer med övriga aktiviteter i schemat",
      "Vad förseningen flyttar framåt och om resurser kan omfördelas",
      "Om fler kommentarer kan skrivas i aktivitetens beskrivning"
    ], 2, "Aktiviteter på kritiska linjen saknar tidsmarginal, så förseningen flyttar slutdatum om den inte hanteras."],
    ["Vilken nytta ger en beslutslogg framför allt i ett längre projekt?", [
      "Fler beslut hinner fattas under varje möte med styrgruppen",
      "Teamet slipper diskutera förslag som tidigare bedömts som svåra",
      "Alla beslut kan ändras när som helst utan att planen påverkas",
      "Beslut, motiv och ansvarig går att spåra när frågan väcks igen"
    ], 3, "Loggen gör beslut och motiv spårbara. Det minskar upprepade diskussioner och hjälper vid uppföljning och överlämning."],
    ["Teamet låter ett AI-verktyg ta fram ett utkast till riskanalys. Vad är en ansvarsfull hantering?", [
      "Använda resultatet direkt eftersom AI har analyserat all information",
      "Utelämna källor så att dokumentet blir kortare och tydligare",
      "Granska innehållet, markera antaganden och dokumentera användningen",
      "Låta verktyget avgöra hur riskerna ska prioriteras i projektet"
    ], 2, "AI ger ett utkast, inte ett färdigt underlag. Projektledaren ansvarar för att granska, skilja fakta från antaganden och redovisa användningen."],
    ["Varför bör behörigheter i en gemensam dokumentyta styras utifrån roll?", [
      "För att dokumenten ska laddas snabbare för alla användare",
      "För att minska risken att fel person ändrar eller läser innehåll",
      "För att alla ska kunna radera versionshistoriken när det behövs",
      "För att slippa att dokumenten behöver granskas av andra"
    ], 1, "Rollbaserade behörigheter skyddar känslig information och förhindrar oavsiktliga eller obehöriga ändringar."],
    ["Många kort står som Klar på tavlan, men demon vid reviewn misslyckas. Vilken brist är mest sannolik?", [
      "Att tavlan har för få kolumner för att kunna visa hela flödet",
      "Att demon hölls en annan veckodag än vad som är brukligt",
      "Att korten saknar färgmarkering för att visa vilken typ de är",
      "Att Definition of Done saknas eller inte tillämpas gemensamt"
    ], 3, "Om ”klar” betyder olika saker markeras kort som färdiga utan att uppfylla samma kvalitetskrav. DoD ska gälla alla."],
    ["Vilken mätning ger bäst underlag för att se om ett Kanban-flöde förbättras över tid?", [
      "Antalet nya kort som skapats på tavlan under veckans arbetsdagar",
      "Ledtid från påbörjat till klart samt antal pågående uppgifter",
      "Antalet möten som hela teamet har haft under uppföljningsperioden",
      "Antalet kommentarer som har skrivits på tavlans olika kort"
    ], 1, "Ledtid och mängden pågående arbete visar hur flödet fungerar. Antal skapade kort, möten eller kommentarer säger lite om flödet."],
    ["Vilken risk finns med att styra uppföljningen enbart utifrån rapporterade timmar?", [
      "Timmarna visar insatsen men inte om leveransen är färdig och fungerar",
      "Timmarna blir alltid för exakta för att kunna jämföras med planen",
      "Timmarna går aldrig att använda tillsammans med en tidplan",
      "Timmarna gör att risker automatiskt försvinner ur riskloggen"
    ], 0, "Timmar mäter insats, inte resultat. Uppföljningen behöver också visa vad som är färdigt enligt DoD och vad som återstår."]
  ]
};