const weerleggingen = [
    {
        id: 0,
        slug: "intro",
        title: "De Anatomie van Indoctrinatie (Introductie)",
        summary: "In zijn inleiding bouwt Dennis een psychologisch fort dat fungeert als een schoolvoorbeeld van propaganda en indoctrinatie. Hij gebruikt emotionele propaganda door zware trauma’s zoals slavernij in te zetten voor chantage, terwijl hij de methodische indoctrinatie vormgeeft via de 'Kafka-trap': elk tegenargument wordt gelabeld als cognitieve dissonantie. Met een cirkelredenering over objectiviteit claimt hij dat alleen veganisten rationeel kunnen oordelen. Door dogmatisch te stellen dat er 'geen enkel valide argument' bestaat, negeert hij de biologische realiteit en probeert hij autonoom denken te vervangen door ingestudeerde ideologische reflexen.",
        points: ["Propaganda & Indoctrinatie", "Kafka-trap", "Cirkelredenering", "Dogmatisme", "Emotionele Chantage"]
    },
    {
        id: 1,
        slug: "1vleesendierlijkeproductenetenisnatuurlijkmensenzijnomnivorenikbeneenechteoermanofvrouw",
        title: "Vlees eten is natuurlijk (Omnivoren/Oerman)",
        summary: "Dennis claimt dat de mens een 'frugivoor' (vruchteter) is, maar de antropologie spreekt dit tegen. Onze hersenevolutie is juist gevoed door energierijk dierlijk vet en eiwit. Het ontbreken van klauwen is geen bewijs tegen vleesconsumptie; onze intelligentie en het gebruik van gereedschap (zoals messen en vuur) zijn onze biologische adaptaties. Bovendien is predatie een essentieel ecologisch proces, geen morele misdaad zoals moord of verkrachting. De menselijke kracht is juist onze nutritionele flexibiliteit, niet een beperking tot fruit.",
        points: ["Naturalistische drogreden", "Cherry-picking van anatomie", "Valse analogie (predatie vs. misdaad)", "Antropologische onjuistheid"]
    },
    {
        id: 2,
        slug: "2vleesenanderedierlijkeproductenzijnnodigomgezondenfitteblijven",
        title: "Dierlijke producten zijn nodig voor gezondheid",
        summary: "Dennis maakt gebruik van de 'Healthy User Bias': veganisten scoren vaak beter omdat ze over het algemeen bewuster leven. De claim dat vlees ziek maakt, negeert de nuance van voedselcombinaties. Zo kan de darmwand tegen de oxidatieve effecten van heemijzer worden beschermd door het simpelweg te combineren met chlorofyl uit groene bladgroenten of calcium. Het gaat niet om het schrappen van heemijzer – een zeer biobeschikbare bron van ijzer – maar om de balans. Bovendien zijn onbewerkte producten zoals vis en eieren essentieel voor unieke voedingsstoffen (DHA/EPA) die in een plantaardig dieet alleen via kunstmatige supplementen uit laboratoria te verkrijgen zijn.",
        points: ["Healthy User Bias", "Voedingssynergie (Chlorofyl-bescherming)", "Biobeschikbaarheid van heemijzer", "Valse generalisatie van vleessoorten"]
    },
    {
        id: 3,
        slug: "3sommigebelangrijkevoedingsstoffenzittenalleenindierlijkeproductenendaarommoetenveganistensupplementenslikkenendatisonnatuurlijk",
        title: "Supplementen slikken is onnatuurlijk",
        summary: "Dennis noemt dieren 'inefficiënte tussenpersonen', maar negeert de cruciale rol van bio-beschikbaarheid. Herkauwers zetten bacteriële processen om in hoogwaardige B12 die wij direct kunnen opnemen, terwijl veganisten afhankelijk zijn van industriële lab-producten. Ook voor Omega-3 is vis een 'biologische fabriek' die vetzuren (EPA/DHA) activeert voor ons brein; algenextracten zijn een technologische oplossing voor een zelfgecreëerd tekort. Bovendien bevatten planten fytaten die de opname van mineralen als ijzer en calcium blokkeren, waardoor je lichaam veel harder moet werken voor een mager resultaat.",
        points: ["Bio-beschikbaarheid", "Anti-nutriënten (Fytaten/Oxalaten)", "Technologisch infuus vs. Natuurlijk dieet", "Bacteriële synthese"]
    },
    {
        id: 4,
        slug: "4vleesendierlijkeproductenetenisnormaaliedereendoethet",
        title: "Vlees eten is de norm",
        summary: "Hier vindt een morele gelijkschakeling plaats: Dennis verwisselt culturele constructies (zoals slavernij) met biologische constanten (predatie). Slavernij is een keuze voor onderdrukking binnen onze soort, terwijl het eten van andere organismen een fundamenteel ecologisch proces is dat elke levensvorm op aarde deelt. De menselijke biologie — onze darmen, tanden en hersenen — is vandaag de dag nog steeds die van een omnivoor. Veganisme als 'morele vooruitgang' presenteren is een 'Appeal to Progress' die de werkelijke band met onze voedselbronnen ontkent.",
        points: ["Categorie-fout (Cultuur vs. Biologie)", "Valse Analogie", "Appeal to Progress", "Ecologische realiteit"]
    },
    {
        id: 5,
        slug: "5vleeskaaseneierenzijnlekkerikhoudchtvanvlees",
        title: "Vlees is lekker (Smaak en Genot)",
        summary: "Dennis reduceert voeding tot een oppervlakkige 'kick' (hedonisme), maar negeert dat de hunkering naar vlees een biologisch signaal is voor essentiële nutriënten en verzadiging. De 'umami-smaak' en aroma's van dierlijke vetten zijn unieke signalen die ons lichaam herkent; de noodzaak voor een miljardenindustrie in 'vleesvervangers' bewijst juist hoe onvervangbaar de originele textuur en voedingswaarde zijn. Het gebruik van termen als 'verkrachting' voor de voedselketen is een agressieve vorm van emotionele chantage die de menselijke morele sfeer onterecht projecteert op de natuur.",
        points: ["Biologisch signaal vs. Hedonisme", "Antropomorfisme", "Maillard-reactie (Umami)", "Emotionele manipulatie"]
    },
    {
        id: 6,
        slug: "6watikeetiseenpersoonlijkekeuzedatmoetjerespecteren",
        title: "Eten is een persoonlijke keuze",
        summary: "Dennis stelt dat een keuze niet langer 'persoonlijk' is zodra er een slachtoffer bij betrokken is, maar hij hanteert hier een arbitraire morele grens. In een ecologische context is predatie geen schending van een persoonlijk recht, maar een overdrachtsmechanisme van energie. Door voedselconsumptie te framen als een misdaad tegen een 'iemand', negeert hij dat de mens als omnivoor een natuurlijke plek inneemt in de voedselketen. Respect voor andermans keuze is de basis van een tolerante samenleving, zeker wanneer die keuze biologisch gegrond is.",
        points: ["Morele grensverschuiving", "Individueel recht vs. Ecologische rol", "Subjectieve definitie van 'slachtoffer'"]
    },
    {
        id: 7,
        slug: "7ikwilanderenniksopleggenalsikkometenveganistenforcerenhunkeuzesenideologieopanderen",
        title: "Veganisten leggen hun ideologie op",
        summary: "Dit argument van Dennis is een 'omgekeerde beschuldiging'. Hij stelt dat vleeseters hun wil opleggen aan dieren, om zo te rechtvaardigen dat veganisten hun ideologie aan mensen opleggen. Hij negeert echter het fundamentele verschil tussen de menselijke morele sfeer (waar we elkaars keuzes respecteren) en de biologische sfeer (waar eten noodzakelijk is). Het dwingen van anderen tot een specifiek dieet op basis van een persoonlijke overtuiging is een vorm van ideologisch imperialisme.",
        points: ["Ideologisch imperialisme", "Valse gelijkstelling (dwang vs. consumptie)", "Projectie"]
    },
    {
        id: 8,
        slug: "8iedereenisvrijomeigenkeuzetemaken",
        title: "Iedereen is vrij om te kiezen",
        summary: "Dennis valt het concept van 'vrije keuze' aan door te stellen dat het dier geen keuze heeft. Dit is een antropomorfische denkfout: hij kent menselijke concepten als 'vrijheid' en 'keuze' toe aan wezens die handelen op basis van instinct en ecologische processen. De vrijheid van de mens om zijn eigen biologie te volgen en onderdeel te blijven van de natuurlijke kringloop is een essentieel recht dat niet ondergeschikt kan worden gemaakt aan een geprojecteerde menselijke moraal op dieren.",
        points: ["Antropomorfisme", "Vrijheid vs. Instinct", "Morele soevereiniteit"]
    },
    {
        id: 9,
        slug: "9veganistenproberenmijaltijdschuldigtelatenvoelen",
        title: "Schuldgevoel aanpraten",
        summary: "Dennis ontkent dat veganisten schuldgevoel aanpraten en beweert dat het je eigen 'sluimerende geweten' is dat spreekt. Dit is een vorm van psychologische manipulatie (gaslighting). Het schuldgevoel dat mensen ervaren is vaak niet moreel, maar sociaal: het is de natuurlijke reactie op agressieve confrontatie en morele veroordeling. Het is een tactiek om natuurlijke handelingen te criminaliseren door gebruik te maken van emotionele shock-effecten en beelden uit de bio-industrie.",
        points: ["Gaslighting", "Emotionele manipulatie", "Sociaal vs. Moreel schuldgevoel"]
    },
    {
        id: 10,
        slug: "10veganistenvoelenzichsuperieur",
        title: "Veganisten voelen zich superieur",
        summary: "Dennis claimt dat juist de mens die dieren eet zich superieur voelt, maar zijn hele betoog ademt morele superioriteit uit door de mens boven de natuur te plaatsen. Hij stelt dat wij 'beter' moeten zijn dan onze biologie. In werkelijkheid is de erkenning dat wij — net als elk ander dier — onderdeel zijn van een cyclus van leven en dood een vorm van nederigheid. Veganisme plaatst de mens op een moreel voetstuk buiten de natuur, wat de ultieme vorm van superioriteitsdenken is.",
        points: ["Morele superioriteit", "Mens boven de natuur", "Vervreemding van biologie"]
    },
    {
        id: 11,
        slug: "11veganistenzijnaltijdzofelenbekritiserend",
        title: "Veganisten zijn altijd zo fel",
        summary: "Dennis verdedigt felheid als een noodzakelijke reactie op onrecht, maar negeert dat deze agressie de dialoog juist doodt. Door de ander direct te vergelijken met slavenhouders of moordenaars, sluit hij elke rationele discussie uit. Deze 'activistische felheid' is vaker een uiting van ideologische onverzettelijkheid dan van werkelijke compassie. Het is een destructieve communicatiestijl die de werkelijkheid polariseert in 'goed' en 'fout', zonder oog voor de grijstinten van de natuur.",
        points: ["Polarisatie", "Ad Hominem (via associatie)", "Emotionele incontinentie"]
    },
    {
        id: 12,
        slug: "12zezijnvoordatdoelgefoktalswezenietzoudenetendanhaddenzeooknietbestaanwedoenzeeenplezierdoorhenhetleventeschenken",
        title: "Gefokt voor consumptie",
        summary: "Dennis vergelijkt het houden van vee met slavernij en prostitutie, wat een extreme morele misvatting is. De wil om te overleven is een biologisch mechanisme, geen moreel recht op onsterfelijkheid. In elk ecosysteem vecht elk individu om te overleven, en toch wordt bijna elk individu uiteindelijk geconsumeerd. Door te eisen dat een dier nooit gedood mag worden, plaatst Dennis de mens boven de natuurwetten. Het schenken van leven binnen een gecontroleerde kringloop is een vorm van agrarische symbiose die al millennia standhoudt.",
        points: ["Biologisch determinisme", "Valse analogie (slavernij/prostitutie)", "Antropocentrisch sentimentalisme"]
    },
    {
        id: 13,
        slug: "13alswezenietopetendanoverpopulerenzedewereldkomenerteveel",
        title: "Overpopulatie van veedieren",
        summary: "Dennis valt hier een stropop-argument aan: niemand beweert dat koeien de wereld overnemen als we stoppen met eten. Het werkelijke argument gaat over de sociaal-economische transitie en landschapsbeheer. Veehouderij is meer dan alleen vlees; het is een bron van natuurlijke meststoffen en essentieel voor het beheer van graslanden die niet geschikt zijn voor akkerbouw. Het wegcijferen van de rol van grazers in ons ecosysteem getuigt van een gebrek aan inzicht in de agrarische kringloop.",
        points: ["Stropop-redenering (Straw Man)", "Oversimplificatie van landbouw", "Verwaarlozing van de nutriëntenkringloop"]
    },
    {
        id: 14,
        slug: "14alswestoppenmetzetefokkendanstervenzeuit",
        title: "Uitsterven van gedomesticeerde soorten",
        summary: "Dennis noemt veedieren 'onnatuurlijk geknutseld', maar negeert dat dit levend erfgoed is. Onze cultuurlandschappen en biodiversiteit zijn juist gevormd door de wisselwerking tussen mens en grazer. Een wereld zonder vee dwingt ons tot een nog intensievere, industriële akkerbouw vol bestrijdingsmiddelen om 8 miljard mensen te voeden. Het laten uitsterven van rassen omdat ze 'onnatuurlijk' zouden zijn, is een radicale vorm van ecologisch purisme die de waarde van biologische diversiteit ontkent.",
        points: ["Ecologisch romantisme", "Beroep op de natuur (Appeal to Nature)", "Verlies van biologisch erfgoed"]
    },
    {
        id: 15,
        slug: "15dierenetenelkaarookduswaaromzoudenwijdatnietmogenleeuwenetenookvleesgajeroofdierenookplantaardiglateneten",
        title: "Dieren eten elkaar ook",
        summary: "Dennis stelt dat predatie in de natuur 'eerlijk' is en door mensen 'onnodig'. Dit is een ontkenning van onze eigen biologie als omnivoor. Een leeuw doodt niet uit wreedheid, maar uit noodzaak; de mens eet vlees als onderdeel van zijn natuurlijke dieet. Het idee van een 'eerlijke strijd' is een menselijk verzinsel; de natuur kent alleen overleving. De menselijke poging om zich boven de voedselketen te verheffen door predatie als 'misdaad' te labelen, is een vorm van vervreemding van onze eigen dierlijke natuur.",
        points: ["Inconsistentie in natuur-argumentatie", "Ontkenning van de omnivore biologie", "Appeal to Disgust (emotionele manipulatie)"]
    },
    {
        id: 16,
        slug: "16wijzijnnoueenmaalintelligentersurvivalofthefittest",
        title: "Survival of the fittest / Intelligentie",
        summary: "Dennis probeert intelligentie als maatstaf belachelijk te maken door te vragen of we dan ook baby's mogen eten. Dit is een categorie-fout: onze moraal is primair gericht op de bescherming van de eigen soort (biologische solidariteit). Een varken is geen mens; het toekennen van menselijke rechten aan dieren op basis van hun IQ-score is een kille, reductionistische manier van denken. 'Survival of the fittest' in de natuur gaat over aanpassing, en de mens heeft zich aangepast als een intelligente omnivoor die zijn omgeving beheert.",
        points: ["Categorie-fout (Mens vs. Dier)", "Reductio ad Absurdum", "Biologische solidariteit"]
    },
    {
        id: 17,
        slug: "17maarplantenvoelenookpijn",
        title: "Planten voelen ook pijn",
        summary: "Dennis stelt dat planten geen pijn voelen omdat ze niet kunnen vluchten, maar negeert dat organismen ook zonder centraal zenuwstelsel intelligent reageren op schade (nociceptie). Het werkelijke punt is echter ecologisch: herkauwers eten voor 86% biomassa die wij *niet* kunnen eten (zoals gras en reststromen). Zonder deze dieren zouden we juist méér natuur moeten ombouwen tot akkerland voor menselijke consumptie, wat leidt tot méér totale vernietiging van leven (insecten, knaagdieren en planten).",
        points: ["Nociceptie vs. Centraal zenuwstelsel", "Upcycling van biomassa", "Ecologische voetafdruk van akkerbouw"]
    },
    {
        id: 18,
        slug: "18dierenlijdennietzoalswijdoen",
        title: "Dieren lijden anders dan mensen",
        summary: "Hoewel dieren pijn ervaren, projecteert Dennis menselijke existentiële angst op hen. Een dier leeft in het 'nu' en kent geen moreel concept van 'onrecht' of 'verraad'. Door dierlijk lijden gelijk te stellen aan menselijke trauma’s, verwijdert hij de discussie uit de biologie en plaatst deze in een emotionele soapserie. De erkenning dat dieren pijn voelen is juist de reden voor verantwoorde visserij en jacht, niet voor het volledig ontkennen van onze biologische rol als omnivoor.",
        points: ["Antropomorfisme", "Biologische continuïteit vs. Identiteit", "Subjectieve beleving"]
    },
    {
        id: 19,
        slug: "19ikkiesalheelbewustvoorbeterdierenwelzijnbiologisch3sterrenhumaangeslachtalshetdiereengoedlevenheeftgehaddanishetgoed",
        title: "Beter dierenwelzijn (3 sterren)",
        summary: "Dennis vergelijkt de veehouderij met seriemoordenaars (Jeffrey Dahmer), wat elke rationele discussie onmogelijk maakt. Hij negeert dat biologische veehouderij een integraal onderdeel is van een gezonde bodem en biodiversiteit. Door 'humaan slachten' een oxymoron te noemen, wijst hij elke verbetering af (Nirvana Fallacy). Juist door te kiezen voor kwaliteitsvlees met respect voor het dier, neem je verantwoordelijkheid binnen de voedselketen, in plaats van die verantwoordelijkheid uit te besteden aan de anonieme industrie.",
        points: ["Nirvana Fallacy", "Morele demonisering", "Integrale landbouw vs. Industriële mindset"]
    },
    {
        id: 20,
        slug: "20jekuntmensenenanderedierennietaanelkaargelijkstellenjemoetdierennietbehandelenalsmensen",
        title: "Mens en dier zijn niet gelijk",
        summary: "Dennis gebruikt extreme voorbeelden (varkens expres doodrijden) om vlees eten als 'onnodig' te bestempelen. Hij negeert dat predatie een diepe biologische relatie is tussen mens en natuur, geen triviale 'snack'. Onze moraal begint bij biologische solidariteit met onze eigen soort. Het toekennen van menselijke rechten aan dieren op basis van willekeurige criteria zoals 'pijn' is een morele keuze, geen biologisch feit. De mens heeft een unieke plek ín de voedselketen, niet erbuiten.",
        points: ["Biologische solidariteit", "Intentionality Fallacy", "Soort-specifieke moraal"]
    },
    {
        id: 21,
        slug: "21demensheidheeftwelgrotereproblemenlatenweeerstdemensenhelpenjekuntnietiedereenhelpenmensenrechtenzijnbelangrijker",
        title: "Mensenrechten vs. Dierenrechten",
        summary: "De claim dat graan voor vee naar hongerige kinderen in Afrika zou kunnen, is een economische fabel. Honger is een probleem van armoede en politiek, niet van graantekort. Bovendien eten herkauwers hoofdzakelijk gras en stro — stoffen die mensen niet kunnen verteren. Veehouderij zet dit 'afval' om in hoogwaardige eiwitten voor de mens. Door het dier weg te halen, gooi je een gigantische voedselbron weg en maak je de mensheid méér afhankelijk van kwetsbare, industriële monoculturen.",
        points: ["Upcycling (Stro naar eiwit)", "Economische oversimplificatie", "Luxury Beliefs"]
    },
    {
        id: 22,
        slug: "22maarhetistraditievleesendierlijkeproductenmakeneenbelangrijkonderdeeluitvantradities",
        title: "Beroep op traditie",
        summary: "Dennis vergelijkt het eten van vlees met verwerpelijke tradities zoals kinderoffers of slavernij (Argumentum ad Antiquitatem). Dit is een intellectuele dwaling: slavernij is een culturele keuze om soortgenoten te onderdrukken, terwijl predatie een biologische constante is die al miljoenen jaren de basis van leven vormt. Tradities rondom voedsel vieren onze verbinding met de natuur en de cyclus van het leven. Het wegzetten van deze diepgewortelde gebruiken als 'barbaars' is een vorm van moreel imperialisme die de menselijke biologie ontkent.",
        points: ["Biologische constante vs. Culturele traditie", "Valse gelijkstelling (kinderoffers/slavernij)", "Moreel imperialisme", "Evolutie van de cultuur"]
    },
    {
        id: 23,
        slug: "23ikeetalmindervlees",
        title: "Ik eet al minder vlees",
        summary: "Dennis ziet 'minder vlees eten' slechts als een opstapje naar zijn eindstation: 100% veganisme. Hij gebruikt hier de 'Foot-in-the-door'-techniek om je naar een extreem standpunt te trekken. Echter, bewust minder vlees eten kan ook een einddoel op zich zijn, waarbij kwaliteit, lokale herkomst en nutriëntendichtheid centraal staan. De vergelijking dat je 'racisme ook niet voor de helft accepteert' is een valse analogie die een gezond dieet criminaliseert. Een bewuste omnivoor kiest voor balans, niet voor een ideologisch gedreven laboratorium-dieet.",
        points: ["Foot-in-the-door techniek", "Valse analogie (racisme/geweld)", "Kwaliteit boven kwantiteit", "Ideologisch eindstation vs. Biologische balans"]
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

    card.innerHTML = `
        <div class="logic-card-content">
            <span class="card-label">${data.id === 0 ? 'Introductie' : 'Fileer-Punt #' + data.id}</span>
            <h3 style="color:white; margin-bottom:10px;">${data.title}</h3>
            <p style="color:white; font-size:1.0rem; line-height:1.6; margin-top:1rem; margin-bottom:1.5rem;">${data.summary}</p>
            <div class="tag-container" style="display:flex; flex-wrap:wrap; gap:5px;">
                ${data.points.map(p => `<span class="logic-tag">${p}</span>`).join('')}
            </div>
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