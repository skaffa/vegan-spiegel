// Vegan-Spiegel — herziene weerleggingen (december 2026)
// Principe: geef toe waar Dennis gelijk heeft, val alleen aan waar hij aantoonbaar
// fout zit: eigen tegenspraak, verkeerd geciteerde bronnen, onfalsifieerbare redeneringen.
// Nieuw veld per kaart: 'sources' (wordt onderaan de kaart getoond als links).

const weerleggingen = [
    {
        id: 0,
        slug: "intro",
        title: "De Kafka-val (Introductie)",
        summary: "Dennis beslist het debat vóór het begint: wie het oneens is, gelooft zijn eigen argumenten ‘vaak niet eens écht zelf’ en lijdt aan cognitieve dissonantie. Zo kan hij elke tegenspraak uitleggen als bewijs vóór hem. Dat is geen argument, dat is een immuunsysteem. Mooiste regel: pas wie met een gedrag stopt, kan het ‘rationeel en objectief’ beoordelen. Volgens zijn eigen regel zijn ex-veganisten dus de enige objectieve rechters over veganisme. Faunalytics, de onderzoeksorganisatie die Dennis zelf aanhaalt, vond dat 84% van de Amerikanen die ooit vegetarisch of vegan werden weer stopte (ook wie het kort probeerde telt mee). Dat is een flinke jury.",
        points: ["Onfalsifieerbaar (Kafka-val)", "Zijn regel, zijn bron", "Poisoning the well"],
        sources: [
            { label: "Faunalytics (2014): 84% stopt", url: "https://faunalytics.org/a-summary-of-faunalytics-study-of-current-and-former-vegetarians-and-vegans/" }
        ]
    },
    {
        id: 1,
        slug: "1vleesendierlijkeproductenetenisnatuurlijkmensenzijnomnivorenikbeneenechteoermanofvrouw",
        title: "Vlees eten is natuurlijk (Omnivoren/Oerman)",
        summary: "Eerst de concessie: ‘natuurlijk’ is geen moreel argument. Daar heeft Dennis gelijk, dus gebruiken we het niet. Alleen gebruikt hij het zelf wél: ‘ons hele lichaam is gebouwd voor een frugivoor dieet’. Zijn ‘99% van de evolutie van de mens’ is een tijdschaaltruc. Reken je ver genoeg terug, dan waren we het grootste deel van onze evolutie eencellig, en toch noemt niemand osmose ons natuurlijke dieet. Over hoeveel vlees onze voorouders aten, zijn onderzoekers het oneens: volgens Ben-Dor e.a. (2021) waren we zo’n twee miljoen jaar een toproofdier, volgens Barr e.a. (2022) is het bewijs voor een vleesomslag zwakker dan gedacht. Maar dierbotten met snijsporen van anderhalf miljoen jaar oud zijn er, en die zijn ouder dan onze eigen soort. ‘Vrijwel uitsluitend fruit’ beweert geen van beide studies.",
        points: ["Concessie: natuurlijk ≠ goed", "Tijdschaaltruc", "Onderzoek verdeeld, maar niet over fruit"],
        sources: [
            { label: "Ben-Dor e.a. 2021", url: "https://pubmed.ncbi.nlm.nih.gov/33675083/" },
            { label: "Barr e.a. 2022 (PNAS)", url: "https://pubmed.ncbi.nlm.nih.gov/35074877/" },
            { label: "Snijsporen Koobi Fora (GWU)", url: "https://mediarelations.gwu.edu/node/3506" }
        ]
    },
    {
        id: 2,
        slug: "2vleesenanderedierlijkeproductenzijnnodigomgezondenfitteblijven",
        title: "Dierlijke producten zijn nodig voor gezondheid",
        summary: "Concessie: een goed geplande vegan voeding met B12 kan gezond zijn, en vegetariërs en veganisten hebben gemiddeld een lagere bloeddruk en minder hartziekten. Maar Dennis’ ‘significant hogere kans’ op ziekte door vlees is te stellig. Voor onbewerkt rood vlees vond een grote analyse in Nature Medicine maar zwak bewijs voor een verband met darmkanker, diabetes en hartziekte, en geen voor beroerte (Lescinsky e.a., 2022). Die analyse is omstreden, en bewerkt vlees is een ander verhaal. In EPIC-Oxford verschilde de totale sterfte niet significant tussen vegetariërs en vergelijkbare vleeseters. Vegetariërs kregen er wel vaker een beroerte, veganisten vaker botbreuken (minder bij genoeg calcium en eiwit). Iedereen gaat dood, en in deze studie ongeveer even vroeg. Alleen breekt er onderweg iets anders: bij de vleeseter vaker het hart, bij de veganist vaker de heup.",
        points: ["Concessie: kan gezond zijn", "Overclaim: ‘significant hogere kans’", "Gemengd bewijs", "Healthy user bias"],
        sources: [
            { label: "Lescinsky e.a. 2022", url: "https://pubmed.ncbi.nlm.nih.gov/36216940/" },
            { label: "Kritiek: Glenn e.a. 2023", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10129864" },
            { label: "Appleby e.a. 2016 (sterfte)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4691673" },
            { label: "Tong e.a. 2019 (beroerte)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6724406" },
            { label: "Tong e.a. 2020 (botbreuken)", url: "https://link.springer.com/article/10.1186/s12916-020-01815-3" }
        ]
    },
    {
        id: 3,
        slug: "3sommigebelangrijkevoedingsstoffenzittenalleenindierlijkeproductenendaarommoetenveganistensupplementenslikkenendatisonnatuurlijk",
        title: "Supplementen slikken is onnatuurlijk",
        summary: "Concessie: een pil is geen moreel probleem, en ‘onnatuurlijk’ is hier net zo’n drogreden als in punt 1. Het echte punt is Dennis’ eigen tegenspraak. In punt 1 is ons lichaam ‘gebouwd’ voor plantaardig eten. In punt 3 heeft dat plantaardige dieet een B12-pil nodig om je zenuwstelsel heel te houden, omdat we ‘anders zijn gaan eten en leven’ dan waar evolutie ons op instelde. Allebei kan niet: óf evolutie is een argument, óf niet. Wij zeggen het eerlijk: vegan kan prima, mits aangevuld. Dennis schrijft dat er ‘geen enkele voedingsstof’ is waarvoor je dieren nodig hebt, en laat het woordje ‘mits’ weg.",
        points: ["Concessie: pil ≠ probleem", "Tegenspraak (punt 1 vs 3)", "Het woordje ‘mits’"],
        sources: []
    },
    {
        id: 4,
        slug: "4vleesendierlijkeproductenetenisnormaaliedereendoethet",
        title: "Vlees eten is de norm",
        summary: "Volledige concessie: ‘iedereen doet het’ bewijst niets. Maar Dennis’ tegenargument bewijst evenmin iets. Dat slavernij en heksenjacht ooit normaal waren, laat zien dát normen fout kunnen zijn. Het laat niet zien dat déze norm fout is. Dat heksenverbranding ooit normaal was, bewijst niet dat kaas een heks is. De vergelijking voegt geen bewijs toe, alleen de emotionele lading van slavernij. Wie wil aantonen dat vlees eten fout is, moet dat doen met argumenten over vlees, niet met de donkerste hoofdstukken uit de geschiedenis.",
        points: ["Concessie: ad populum", "Analogie ≠ bewijs", "Geleende emotie"],
        sources: []
    },
    {
        id: 5,
        slug: "5vleeskaaseneierenzijnlekkerikhoudchtvanvlees",
        title: "Vlees is lekker (Smaak en Genot)",
        summary: "Concessie: smaak alléén rechtvaardigt niets. Maar Dennis’ methode bewijst alles, en dus niets. Probeer maar: ‘Zou je een kind in de oven schuiven omdat dat lekker ruikt? Nee? Dan dus ook geen brood bakken.’ Die zin klopt alleen als brood en kind moreel gelijk zijn, en precies dát moet nog bewezen worden. Zijn andere vergelijkingen werken hetzelfde: die met de hond neemt aan dat een kip moreel gelijkstaat aan een hond, die met verkrachting dat een kip gelijkstaat aan een mens. Die aanname wordt daarna als conclusie gepresenteerd. Dat is een cirkelredenering. De eerlijke discussie gaat over hoeveel een dierenleven weegt. Die voert hij niet; hij slaat haar over.",
        points: ["Concessie: smaak ≠ rechtvaardiging", "Cirkelredenering", "Analogie neemt conclusie aan"],
        sources: []
    },
    {
        id: 6,
        slug: "6watikeetiseenpersoonlijkekeuzedatmoetjerespecteren",
        title: "Eten is een persoonlijke keuze",
        summary: "Concessie: een keuze is niet meer puur persoonlijk zodra er een slachtoffer is. Dat is gewoon het schadebeginsel. Maar Dennis zet vlees eten in één rij met ‘een kind te slaan’ en ‘een oud vrouwtje te beroven’. In punt 20 schrijft hij zelf dat hij bij een onvermijdelijke keuze het varken zou doodrijden in plaats van het kind. Daarmee geeft hij toe dat een varken voor hem ook minder weegt dan een kind. Dan kan een karbonade niet tegelijk de morele tweeling van kindermishandeling zijn. Kies er één: gelijk gewicht (dan is punt 20 willekeur) of ongelijk gewicht (dan vallen de vergelijkingen weg).",
        points: ["Concessie: schadebeginsel", "Tegenspraak (punt 6 vs 20)", "Valse gelijkstelling"],
        sources: []
    },
    {
        id: 7,
        slug: "7ikwilanderenniksopleggenalsikkometenveganistenforcerenhunkeuzesenideologieopanderen",
        title: "Veganisten leggen hun ideologie op",
        summary: "Eerlijk is eerlijk: Dennis dwingt niemand. Zijn pagina is geschreven voor veganisten, en wie hem leest doet dat vrijwillig. Wij ook. Het zwakke punt zit in zijn boekhouding. Bij de vleeseter telt hij elk dier dat iets ‘opgelegd’ krijgt; bij zichzelf alleen ‘het kleine ongemak’. Maar ook plantaardige landbouw kost dierenlevens: muizen onder de tractor, nesten in de maaidorser, insecten door bestrijdingsmiddelen. Hoeveel precies weet niemand, en waarschijnlijk minder dan bij vee op akkervoer. Maar niet nul. De veldmuis in de maaidorser krijgt alleen geen documentaire. Zo wordt ‘wij leggen niemand iets op’ een kwestie van gradatie, en over gradaties verschillen redelijke mensen.",
        points: ["Concessie: niemand wordt gedwongen", "Selectieve boekhouding", "Gradatie, geen principe"],
        sources: [
            { label: "Fischer & Lamey 2018 (veldsterfte)", url: "https://link.springer.com/article/10.1007/s10806-018-9733-8" },
            { label: "Hampton e.a. 2021", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8146968" }
        ]
    },
    {
        id: 8,
        slug: "8iedereenisvrijomeigenkeuzetemaken",
        title: "Iedereen is vrij om te kiezen",
        summary: "Dennis: geen enkel dier kiest ervoor om geslacht te worden. Klopt. Geen enkele gans kiest ook voor de gaskar rond Schiphol, geen rat voor de ongediertebestrijder en geen mug voor de vliegenmepper. Als ‘het dier kiest niet’ het criterium is, zijn dat allemaal moorden. Wil Dennis dat niet zeggen, dan accepteert hij dat menselijke belangen soms zwaarder wegen dan die van dieren. Dan gaat de discussie niet meer over keuzevrijheid, maar over welke belangen zwaar genoeg zijn. Het keuze-argument doet dus geen werk; alles hangt aan het woord ‘nodig’. En over wat ‘nodig’ is, valt redelijk te twisten.",
        points: ["Bewijst te veel", "Verborgen afweging", "Alles hangt aan ‘nodig’"],
        sources: [
            { label: "Kamervragen ganzen Schiphol", url: "https://zoek.officielebekendmakingen.nl/ah-tk-20122013-2642.pdf" }
        ]
    },
    {
        id: 9,
        slug: "9veganistenproberenmijaltijdschuldigtelatenvoelen",
        title: "Schuldgevoel aanpraten",
        summary: "Volgens Dennis voel je je schuldig omdat je ‘diep van binnen’ al weet dat het klopt. En wie het met hem oneens is, doet dat volgens zijn inleiding uit een onbewuste verdediging tegen cognitieve dissonantie. Zo bestaat er geen reactie die hem ongelijk kan geven, en een stelling die niet kan falen, bewijst niets. Ongemak is ook geen moreel kompas: van een video van een openhartoperatie word je ook misselijk, en toch is chirurgie geen moord. Zijn broodvoorbeeld werkt alleen omdat brood niet bloedt. Het meet walging, geen schuld. Dat mensen slachtbeelden naar vinden, bewijst vooral dat slachten er naar uitziet. Dat wisten we al.",
        points: ["Onfalsifieerbaar", "Walging ≠ moraal", "Kafka-val (deel 2)"],
        sources: []
    },
    {
        id: 10,
        slug: "10veganistenvoelenzichsuperieur",
        title: "Veganisten voelen zich superieur",
        summary: "Wat je eet maakt niemand superieur. Wat wél superieur is: beweren dat je beter weet wat een ander denkt dan die ander zelf. Dennis doet het drie keer. Mensen geloven hun argumenten ‘vaak niet eens écht zelf’, ze beseffen ‘diep van binnen’ dat hij gelijk heeft, en veganisten wisten het vroeger ‘eigenlijk diep van binnen al beter’. Telepathie is knap. Het is alleen geen argument. Wie het binnenste van een ander zo goed kent, heeft geen discussie nodig, alleen een spiegel. Dit is die spiegel.",
        points: ["Gedachtelezen", "Morele superioriteit", "De spiegel"],
        sources: []
    },
    {
        id: 11,
        slug: "11veganistenzijnaltijdzofelenbekritiserend",
        title: "Veganisten zijn altijd zo fel",
        summary: "Concessie: een boze toon maakt een argument niet fout. Maar dat beweert hier niemand. Tone policing is: ‘ik luister niet, want je bent boos.’ Ons punt is: ‘we luisteren wél, en het argument klopt niet.’ Dennis geeft bovendien zelf toe dat een boze toon vaak niet effectief is. Zijn vergelijking met Black Lives Matter werkt alleen als je al aanneemt dat de zaak van veganisten net zo vaststaat als de strijd tegen racisme. Dat is opnieuw de conclusie als startpunt. Je mag schreeuwen. Je mag ook ongelijk hebben. Het een compenseert het ander alleen niet.",
        points: ["Concessie: toon ≠ inhoud", "Geen tone policing", "Cirkelredenering (BLM)"],
        sources: []
    },
    {
        id: 12,
        slug: "12zezijnvoordatdoelgefoktalswezenietzoudenetendanhaddenzeooknietbestaanwedoenzeeenplezierdoorhenhetleventeschenken",
        title: "Gefokt voor consumptie",
        summary: "Concessie: ‘we gaven ze het leven, dus mogen we het nemen’ is een zwak argument. Bestaan is geen dienst die je achteraf factureert. Kijk wel waar Dennis’ beschrijving over gaat: ‘vervuilde, krappe stallen’, zo snel en goedkoop mogelijk naar slachtgewicht. Dat is massaproductie, en daarover zijn we het met hem eens. Het echte meningsverschil zit één stap verder: is een dier dat een goed leven had op een kleinschalig bedrijf en daarna snel wordt gedood, óók slachtoffer van onrecht? Dennis zegt ja (punt 19). Wij zeggen: het probleem is hoe een dier leeft en waarvoor we het nemen, niet dat het ooit sterft. Sterven doet elk dier, wild of niet. In een propvolle stal leven hoeft niet.",
        points: ["Concessie: leven ≠ cadeau", "Eens over massaproductie", "Het echte verschil: leven vs. dood"],
        sources: []
    },
    {
        id: 13,
        slug: "13alswezenietopetendanoverpopulerenzedewereldkomenerteveel",
        title: "Overpopulatie van veedieren",
        summary: "Concessie: koeien overspoelen de wereld niet als we stoppen; hun aantal hangt af van fokken. Dennis heeft gelijk. Het interessantere argument is een ander: wat eten die dieren eigenlijk? Volgens een FAO-studie (Mottet e.a., 2017) bestaat 86% van al het veevoer wereldwijd, gemeten in droge stof, uit materiaal dat mensen niet eten: gras, stro, oogstresten, bijproducten. Eerlijke kanttekening uit dezelfde studie: vee eet ook ongeveer een derde van de wereldgraanoogst. Conclusie: dieren als restverwerkers zijn verdedigbaar, dieren die ons graan opeten veel minder. Dat pleit voor ander en minder vee, niet voor nul vee.",
        points: ["Concessie: geen overpopulatie", "Feed vs. food (FAO)", "Minder ≠ nul"],
        sources: [
            { label: "Mottet e.a. 2017 (FAO)", url: "https://doi.org/10.1016/j.gfs.2017.01.001" }
        ]
    },
    {
        id: 14,
        slug: "14alswestoppenmetzetefokkendanstervenzeuit",
        title: "Uitsterven & landgebruik",
        summary: "Het sterkste wetenschappelijke argument tegen ‘vegan is optimaal’ komt uit Wageningen. Van Zanten e.a. (2018) rekenden een voedselsysteem door waarin vee alleen restromen en grasland eet. Uitkomst: 9 tot 23 gram dierlijk eiwit per persoon per dag, en ongeveer een kwart minder akkerland dan een volledig vegan systeem. De eerlijke keerzijde: dat is veel minder dan rijke landen nu eten, en vergeleken met ons huidige dieet bespaart plantaardig eten juist enorm veel land (ruim driekwart, Poore & Nemecek 2018). Het optimum op landgebruik is dus niet vegan en niet carnivoor, maar ‘restjesvreter’: het dier als afvalverwerker met rendement. Romantisch is anders. Waar is het wel.",
        points: ["Wageningen-optimum", "Restjesvreter", "Eerlijke keerzijde"],
        sources: [
            { label: "Van Zanten e.a. 2018", url: "https://doi.org/10.1111/gcb.14321" },
            { label: "Poore & Nemecek 2018 (Oxford)", url: "https://ox.ac.uk/node/1427060" }
        ]
    },
    {
        id: 15,
        slug: "15dierenetenelkaarookduswaaromzoudenwijdatnietmogenleeuwenetenookvleesgajeroofdierenookplantaardiglateneten",
        title: "Dieren eten elkaar ook",
        summary: "Concessie: dat leeuwen vlees eten, zegt niets over wat wij moeten doen. Maar Dennis schrijft in punt 20 dat mensen en dieren ‘hetzelfde recht op bescherming’ hebben. Test: een leeuw bespringt een peuter, en we schieten de leeuw. Een leeuw bespringt een gazelle, en we filmen het en zetten er rustgevende muziek onder. Niemand, Dennis inbegrepen, behandelt het recht op bescherming van een dier als gelijk aan dat van een mens. Doe je dat wél, dan is elke natuurfilm een snuff-film. Ook zijn klimaatclaim hier wankelt. Dat vee meer uitstoot dan alle vliegtuigen, schepen, vrachtwagens en auto’s samen, noemt de FAO zelf een scheve vergelijking, omdat directe transportuitstoot wordt afgezet tegen directe plus indirecte uitstoot van vee.",
        points: ["Tegenspraak (punt 20)", "Het roofdierprobleem", "Scheve vergelijking (FAO)"],
        sources: [
            { label: "FAO over vee vs. transport", url: "https://www.cgiar.org/news-events/news/fao-common-flawed-comparisons-greenhouse-gas-emissions-livestock-transport" },
            { label: "FAO 2023: vee 12% van uitstoot", url: "https://www.fao.org/newsroom/detail/new-fao-report-maps-pathways-towards-lower-livestock-emissions/" }
        ]
    },
    {
        id: 16,
        slug: "16wijzijnnoueenmaalintelligentersurvivalofthefittest",
        title: "Survival of the fittest / Intelligentie",
        summary: "Concessie: intelligentie bepaalt niet wie beschermd wordt, en niemand beschermt een mens met een verstandelijke beperking vanwege zijn IQ. Precies. We beschermen hem omdat hij een mens is: iemands kind, lid van onze gemeenschap. Dat is geen IQ-test maar een relatie, en relaties zijn partijdig. Dennis vindt dat zelf ook: hij beschermt zijn moeder eerder dan een vreemde, en redt het kind eerder dan het varken (punt 20). Partijdigheid op soortniveau heet speciesisme. Dat is geen denkfout maar een filosofisch standpunt met serieuze verdedigers. Dennis mag het afwijzen. Hij kan alleen niet doen alsof hij het zelf niet toepast.",
        points: ["Concessie: IQ ≠ waarde", "Relatie, geen IQ-test", "Hij doet het zelf ook"],
        sources: [
            { label: "Grau 2016 over Bernard Williams", url: "https://philinq.it/index.php/philinq/article/view/128" }
        ]
    },
    {
        id: 17,
        slug: "17maarplantenvoelenookpijn",
        title: "Planten voelen ook pijn",
        summary: "Dit punt geven we gewonnen. Planten hebben geen brein en geen zenuwen. Schade registreren ze wel, zelfs met glutamaat en calciumgolven die aan zenuwsignalen doen denken (Toyota e.a., 2018). Maar dat is strikt genomen geen nociceptie, want die is per definitie een proces van zenuwen. En zelfs echte nociceptie is nog geen pijn. Wie ‘planten voelen ook pijn’ roept, heeft het debat al verloren. Een sla die gilt bij het snijden is een horrorfilm, geen biologie. Ook het alternatieve onderzoek naar ‘lerende planten’ is niet bevestigd: een zorgvuldige herhaling van de bekende erwtenproef vond geen leereffect (Markel, 2020). En leren is nog geen pijn. Ook zijn rekensom klopt in de kern: vlees kost meer planten dan planten. De relevante vraag is niet of de sla lijdt, maar hoeveel land, dieren en natuur elk dieet kost. Daarover gaan punt 13 en 14, en daar is het antwoord interessanter dan ‘vegan wint altijd’.",
        points: ["Concessie", "Schadesignaal ≠ nociceptie ≠ pijn", "Kies je gevechten"],
        sources: [
            { label: "Toyota e.a. 2018 (Science)", url: "https://doi.org/10.1126/science.aat7744" },
            { label: "IASP: nociceptie vs. pijn", url: "https://pain.ucsf.edu/node/161" },
            { label: "Markel 2020 (eLife)", url: "https://doi.org/10.7554/eLife.57614" }
        ]
    },
    {
        id: 18,
        slug: "18dierenlijdennietzoalswijdoen",
        title: "Dieren lijden anders dan mensen",
        summary: "Concessie: dieren lijden. Voor zoogdieren en vogels is dat nauwelijks nog omstreden, en voor vissen en kreeftachtigen wijst het bewijs steeds meer dezelfde kant op (een minderheid twijfelt, zoals Key, 2016). Kleine correctie op Dennis’ bron: de bekende proef met zuur op de voelspriet en een verdovend middel ging over garnalen (Palaemon elegans), niet over kreeften. En de onderzoekers schreven zelf dat het gedrag op pijn zou kunnen wijzen; Dennis maakt er ‘aangetoond’ van (Barr e.a., 2008). Detail, maar het past in een patroon van bronnen die net iets anders zeggen dan hij beweert (zie punt 15 en 19). Waar het om draait: dat dieren lijden, bewijst dat er iets op het spel staat. Het bewijst niet dat het enige aanvaardbare antwoord nul dieren is. Lijden verminderen en dieren houden sluiten elkaar niet uit.",
        points: ["Concessie: dieren lijden", "Slordige bron (garnaal ≠ kreeft)", "Lijden ≠ automatisch nul"],
        sources: [
            { label: "Barr e.a. 2008", url: "https://doi.org/10.1016/j.anbehav.2007.07.004" },
            { label: "Key 2016 (Animal Sentience)", url: "https://doi.org/10.51291/2377-7478.1011" }
        ]
    },
    {
        id: 19,
        slug: "19ikkiesalheelbewustvoorbeterdierenwelzijnbiologisch3sterrenhumaangeslachtalshetdiereengoedlevenheeftgehaddanishetgoed",
        title: "Beter dierenwelzijn (3 sterren)",
        summary: "Dennis citeert Science (Poore & Nemecek, 2018): biologische veehouderij zou 6 keer meer uitstoot en 36 keer meer landgebruik geven. Die studie zegt iets anders: de rundvleesboeren met de láágste impact stoten 6 keer meer uit en gebruiken 36 keer meer land dan erwten. De cijfers kloppen; ze gaan alleen over een andere wedstrijd. Eerlijke kanttekening: de echte uitkomst helpt ons niet, want plantaardig eiwit is ook schoner dan de schoonste biefstuk. Beter Leven is dus hooguit een keuze voor het dier, geen klimaatkeuze. Ook ‘marginaal’ beter blijft beter; wie elke verbetering afwijst omdat ze niet perfect is, kiest voor de status quo. En Jeffrey Dahmer? Dat Dennis humaan slachten en een seriemoordenaar in één alinea kan zetten, bewijst niet dat ze daar samen thuishoren.",
        points: ["Verkeerd geciteerd", "Eerlijke kanttekening", "Nirvana-drogreden", "Cirkelredenering (Dahmer)"],
        sources: [
            { label: "Poore & Nemecek 2018 (ScienceDaily)", url: "https://www.sciencedaily.com/releases/2018/05/180531143008.htm" },
            { label: "Our World in Data", url: "https://ourworldindata.org/less-meat-or-sustainable-meat" }
        ]
    },
    {
        id: 20,
        slug: "20jekuntmensenenanderedierennietaanelkaargelijkstellenjemoetdierennietbehandelenalsmensen",
        title: "Mens en dier zijn niet gelijk",
        summary: "Dennis: alle mensen en alle dieren hebben ‘dezelfde intrinsieke waarde’. Neem hem letterlijk. Insecten zijn dieren. Dan is elke zomeravond met een vliegenmepper een bloedbad en elke voorruit na een rit over de A2 een massagraf. Dat bedoelt hij vast niet. Maar dan hebben niet alle dieren dezelfde waarde, en zijn we aan het wegen. Hij weegt zelf ook: bij een onvermijdelijke keuze rijdt hij het varken dood, niet het kind. Als hun waarde echt gelijk was, was dat een muntworp geweest. En zodra het om wegen gaat, houdt ‘geen enkel valide argument’ geen stand, want wegingen kunnen redelijk verschillend uitvallen.",
        points: ["Neem hem letterlijk", "Tegenspraak", "Van principe naar weging"],
        sources: []
    },
    {
        id: 21,
        slug: "21demensheidheeftwelgrotereproblemenlatenweeerstdemensenhelpenjekuntnietiedereenhelpenmensenrechtenzijnbelangrijker",
        title: "Mensenrechten vs. Dierenrechten",
        summary: "Concessie: veganisme botst niet met mensenrechten, en ‘eerst de mensen’ is vaak whataboutism. Maar Dennis’ cijfers wankelen. Honger draait vooral om oorlog en armoede: volgens Action Against Hunger woont 85% van de mensen in een hongercrisis in een land met gewapend conflict. Bij zijn ‘82%’ van de hongerende kinderen staat geen bron, en ook zijn eigen wereldhonger-pagina noemt het getal niet; het duikt vooral op bij campagnesites zonder primaire bron. En zijn slotsom, dat respect voor dieren ‘vanzelf’ tot respect voor mensen leidt, is al getest: in november 1933 voerde nazi-Duitsland een uitgebreide dierenbeschermingswet in. Nee, dat betekent níét dat veganisten nazi’s zijn. Het betekent dat ‘vanzelf’ niet klopt.",
        points: ["Concessie: geen botsing", "Honger = conflict & armoede", "Bron onvindbaar", "‘Vanzelf’ weerlegd (1933)"],
        sources: [
            { label: "Action Against Hunger", url: "https://www.actionagainsthunger.org.uk/why-hunger/world-hunger-facts" },
            { label: "Tierschutzgesetz 1933 (GHDI)", url: "https://germanhistorydocs.org/en/nazi-germany-1933-1945/animal-protection-law-november-24-1933" }
        ]
    },
    {
        id: 22,
        slug: "22maarhetistraditievleesendierlijkeproductenmakeneenbelangrijkonderdeeluitvantradities",
        title: "Beroep op traditie",
        summary: "Concessie: dat iets oud is, maakt het niet goed. Maar ook hier bewijst Dennis’ lijst alleen dat tradities fout kúnnen zijn, niet dat het kerstdiner er een is. Azteekse mensenoffers naast een kalkoen zetten is geen redenering; het is decor. En de lijst is niet eens nagekeken: hij schrijft dat het in India traditie was dat ‘weduwnaars’ zichzelf van het leven beroofden. Sati ging over weduwen. Wie zijn gruwelvoorbeelden niet checkt, moet voorzichtig zijn met anderen ‘onwetende’ noemen. Wat hij weglaat: traditie is geen bewijs, maar wel informatie. Een gebruik dat eeuwen overleeft, loste vaak ooit een echt probleem op. Eerst begrijpen, dan pas afschaffen.",
        points: ["Concessie: oud ≠ goed", "Decor, geen argument", "Niet nagekeken (sati)", "Chesterton’s hek"],
        sources: []
    },
    {
        id: 23,
        slug: "23ikeetalmindervlees",
        title: "Ik eet al minder vlees",
        summary: "Dennis noemt minder vlees een eerste stap en zegt eerlijk wat het eindstation is. Geen manipulatie dus, wel een aanname: dat nul het doel is. Volgens het Wageningse onderzoek uit punt 14 is ‘veel minder, maar niet nul’ op landgebruik de uitkomst van een rekensom, geen tussenstop. Daarom gaat zijn vergelijking met iemand die op maandag geen kinderen meer slaat niet op: bij kinderen slaan bestaat geen optimum boven nul, bij vee op restromen wel. Of je dat optimum moreel aanvaardbaar vindt, hangt af van hoeveel je een dierenleven laat wegen. Maar dan is het een afweging, geen racisme. Minder vlees is geen halve maatregel. Het kan de hele zijn.",
        points: ["Eerlijk eindstation, verborgen aanname", "Optimum ≠ nul", "Valse analogie"],
        sources: [
            { label: "Van Zanten e.a. 2018", url: "https://doi.org/10.1111/gcb.14321" }
        ]
    }
];




// Zorg dat je 'weerleggingen' array hierboven staat

function bouwPaginaOp() {
    weerleggingen.forEach((data) => {
        // Zoek naar de titel OF de specifieke intro sectie
        const titleElement = document.getElementById(data.slug);

        if (titleElement) {
            // Maak een nieuwe container voor deze specifieke sectie
            const sectionWrapper = document.createElement('div');
            sectionWrapper.className = 'argument-flex-container argument-section';
            sectionWrapper.dataset.id = data.slug;

            // Voor de intro sectie (die al een wrapper heeft in de HTML) of argumenten
            if (data.slug === 'intro') {
                titleElement.classList.add('argument-section');
                titleElement.dataset.id = 'intro';
                // Handmatige trigger voor initiële status indien nodig
                return;
            }

            // Voeg de titel toe aan de wrapper
            titleElement.parentNode.insertBefore(sectionWrapper, titleElement);

            // Verzamel alle elementen tot de volgende H3 (of einde parent)
            let current = titleElement;
            const elementsToMove = [];

            while (current && (current === titleElement || current.tagName !== 'H3')) {
                const next = current.nextElementSibling;
                elementsToMove.push(current);
                if (!next || (next.tagName === 'H3' && next.id)) break;
                current = next;
            }

            // Verplaats de elementen in de wrapper
            elementsToMove.forEach(el => sectionWrapper.appendChild(el));
        }
    });
}

function updateCard(data) {
    const card = document.getElementById('fixed-logic-card');
    if (!card) return;

    if (!data) {
        card.classList.remove('visible');
        return;
    }

    // Nieuw: bronnen onderaan de kaart (alleen als de kaart er heeft)
    const bronnen = (data.sources && data.sources.length)
        ? `<div class="card-sources" style="margin-top:1rem; font-size:0.8rem; line-height:1.5; color:white; opacity:0.85;">Bronnen: ${data.sources.map(s => `<a href="${s.url}" target="_blank" rel="noopener" style="color:white; text-decoration:underline;">${s.label}</a>`).join(' · ')}</div>`
        : '';

    card.innerHTML = `
        <div class="logic-card-content">
            <span class="card-label">${data.id === 0 ? 'Introductie' : 'Fileer-Punt #' + data.id}</span>
            <h3 style="color:white; margin-bottom:10px;">${data.title}</h3>
            <p style="color:white; font-size:1.0rem; line-height:1.6; margin-top:1rem; margin-bottom:1.5rem;">${data.summary}</p>
            <div class="tag-container" style="display:flex; flex-wrap:wrap; gap:5px;">
                ${data.points.map(p => `<span class="logic-tag">${p}</span>`).join('')}
            </div>
            ${bronnen}
        </div>
    `;
    card.classList.add('visible');
}

function activeerObserver() {
    const options = {
        threshold: [0, 0.1, 0.5, 1.0],
        rootMargin: "-10% 0px -20% 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const section = entry.target;

            // Afsluitende sectie logica
            if (section.classList.contains('closing-section')) {
                if (entry.isIntersecting) {
                    updateCard(null);
                    document.querySelectorAll('.argument-section.highlight').forEach(el => el.classList.remove('highlight'));
                }
                return;
            }

            if (!section.classList.contains('argument-section')) return;

            // Speciale logica voor intro: pas tonen als we een stukje voorbij #hh zijn
            if (section.id === 'intro') {
                const hh = document.getElementById('hh');
                if (hh) {
                    const hhRect = hh.getBoundingClientRect();
                    // Als we nog niet ver genoeg zijn gescrold, verberg de kaart
                    if (hhRect.top > 50) {
                        if (section.classList.contains('highlight')) {
                            section.classList.remove('highlight');
                            updateCard(null);
                        }
                        return;
                    }
                }
            }

            if (entry.isIntersecting && entry.intersectionRatio > 0.1) {
                // Verwijder highlight van andere secties
                document.querySelectorAll('.argument-section.highlight').forEach(el => {
                    el.classList.remove('highlight');
                });

                // Voeg highlight toe aan de huidige sectie
                section.classList.add('highlight');

                const slug = section.dataset.id;
                const argumentData = weerleggingen.find(w => w.slug === slug);
                if (argumentData) {
                    updateCard(argumentData);
                }
            } else if (!entry.isIntersecting && section.classList.contains('highlight')) {
                section.classList.remove('highlight');

                const sections = Array.from(document.querySelectorAll('.argument-section'));
                const visibleSections = sections.filter(s => {
                    const rect = s.getBoundingClientRect();
                    return rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
                });

                if (visibleSections.length > 0) {
                    const topSection = visibleSections[0];
                    topSection.classList.add('highlight');
                    const argumentData = weerleggingen.find(w => w.slug === topSection.dataset.id);
                    updateCard(argumentData);
                } else {
                    updateCard(null);
                }
            }
        });
    }, options);

    // Observeer alle argument-secties inclusief de geüpdatete intro
    document.querySelectorAll('.argument-section').forEach(section => {
        observer.observe(section);
    });

    // Observeer ook de closing section om de kaart te kunnen verbergen
    const closingSection = document.querySelector('.closing-section');
    if (closingSection) {
        observer.observe(closingSection);
    }

    // Extra veiligheid: verberg kaart als we echt bovenaan zijn, of toon intro als we er voorbij zijn
    window.addEventListener('scroll', () => {
        const hh = document.getElementById('hh');
        if (hh) {
            const hhRect = hh.getBoundingClientRect();
            const highlighted = document.querySelector('.argument-section.highlight');

            if (hhRect.top > 50) {
                // We zijn boven de drempel: alles verbergen
                if (highlighted) highlighted.classList.remove('highlight');
                updateCard(null);
            } else if (window.scrollY < 1000) { // Alleen voor het bovenste gedeelte van de pagina
                // We zijn voorbij de drempel maar nog in de buurt van de intro
                const intro = document.getElementById('intro');
                if (intro && !intro.classList.contains('highlight')) {
                    // Check of we niet al een ander argument (zoals #1) in beeld hebben
                    const argument1 = document.getElementById('1vleesendierlijkeproductenetenisnatuurlijkmensenzijnomnivorenikbeneenechteoermanofvrouw');
                    const arg1Rect = argument1 ? argument1.getBoundingClientRect() : null;

                    if (!arg1Rect || arg1Rect.top > window.innerHeight * 0.5) {
                        if (highlighted) highlighted.classList.remove('highlight');
                        intro.classList.add('highlight');
                        const introData = weerleggingen.find(w => w.slug === 'intro');
                        updateCard(introData);
                    }
                }
            }
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    bouwPaginaOp();
    activeerObserver();
});
