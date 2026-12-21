import type { Locale, LocalisedText } from "@/content/i18n";
import { CAPTAIN_PUBLICATION_PAUSED } from "@/lib/captain-publication";

export type PhotoTone = "sea" | "harbour" | "sand" | "dusk" | "olive" | "stone";

export type PhotoAsset = {
  src: string;
  alt: LocalisedText;
  objectPosition?: string;
};

export type Captain = {
  slug?: string;
  name: LocalisedText;
  location?: LocalisedText;
  languages?: LocalisedText;
  introduction?: LocalisedText;
  imageLabel: LocalisedText;
  image?: PhotoAsset;
  tone: PhotoTone;
};

export type Story = {
  title: LocalisedText;
  excerpt: LocalisedText;
  imageLabel: LocalisedText;
  image: PhotoAsset;
  tone: PhotoTone;
};

export type Destination = {
  slug: string;
  pilot?: boolean;
  name: LocalisedText;
  actionName?: LocalisedText;
  description: LocalisedText;
  fishingFocus: LocalisedText;
  fishingNote: LocalisedText;
  possibleCatch: Array<LocalisedText & { commonLengthCm: number }>;
  imageLabel: LocalisedText;
  image?: PhotoAsset;
  imageCredit?: { author: string; sourceUrl: string; license: string; licenseUrl: string };
  fwlOwned?: boolean;
  tone: PhotoTone;
};

export type SeaPractice = {
  title: LocalisedText;
  text: LocalisedText;
  imageLabel: LocalisedText;
  image: PhotoAsset;
  tone: PhotoTone;
};

export const homeCopy = {
  en: {
    skipLink: "Skip to content",
    navLabel: "Primary",
    mobileNavLabel: "Mobile",
    menu: "Menu",
    languageSwitcherLabel: "Choose language",
    logoHref: "/",
    nav: [
      ["Captains", "#captains"],
      ["Stories", "#stories"],
      ["Destinations", "#destinations"],
      ["The Sea", "#sea"],
    ],
    footer: {
      description:
        "Introductions to local captains who know their waters, their limits and the value of a quiet day at sea.",
      navLabel: "Footer",
      links: [
        ["Manifest", "/docs/Manifest.md"],
        ["How We Verify Captains", "#trust"],
        ["Editorial Principles", "/docs/Editorial_Style_Guide.md"],
        ["Contact", "mailto:hello@fishwithlocals.com"],
      ],
    },
    hero: {
      eyebrow: "Bar & Budva · Montenegro",
      heading: CAPTAIN_PUBLICATION_PAUSED ? "Meet the captains who know the sea." : "Choose the captain who knows the sea.",
      body: CAPTAIN_PUBLICATION_PAUSED ? "Meet local captains we know personally. Learn how they fish, teach, cook and care for these waters." : "Meet local captains we know personally. Learn how they fish, teach, cook and care for these waters—then speak with them directly.",
      primaryAction: "Meet the Captains",
      barAction: "Explore Bar",
      budvaAction: "Explore Budva",
      imageLabel:
        "Hero placeholder — a captain preparing gear beside a small boat in early natural light",
      image: {
        src: "/images/home/hero-svitanje-bar.jpg",
        alt: "Calm sea at dawn near Bar, seen from a small boat before the day begins.",
        objectPosition: "50% 52%",
      },
      imageNote:
        "Temporary photography slot. The final image will come from a real morning with a verified captain.",
    },
    trust: {
      eyebrow: "Trust before conversation",
      heading: "Known personally.\nRepresented honestly.",
      body: "A photograph of a boat tells very little about the captain at the helm. We meet every captain, check what matters and write each profile from a real conversation.",
      steps: [
        ["01", "We meet", "Time in the marina, on the boat and in conversation comes before publication."],
        ["02", "We verify", CAPTAIN_PUBLICATION_PAUSED ? "Identity, vessel, safety, experience and supporting documentation must be reviewed before offers are activated." : "Identity, vessel, safety, experience and public claims are checked and reviewed."],
        ["03", "You speak directly", CAPTAIN_PUBLICATION_PAUSED ? "Once offers are activated, FishWithLocals will make the introduction. Captain and guest will decide together what feels right." : "FishWithLocals makes the introduction. Captain and guest decide together what feels right."],
      ],
    },
    captains: {
      eyebrow: "Captains at the helm",
      heading: "Meet the captains",
      body: CAPTAIN_PUBLICATION_PAUSED ? "Discover the people, local knowledge and stories behind our captain profiles." : "Choose a captain whose temperament, knowledge and way of sharing the sea feel right for you.",
      note: "Prototype profiles: names, words and photographs will be replaced after real conversations and verification.",
      verified: "Verified profile",
      action: "Meet the Captain",
    },
    seasonalFishing: {
      eyebrow: "Fishing calendar · December",
      heading: "What can you catch in December?",
      body: "Winter changes the pace of fishing on the Adriatic. Shorter days, cooler water and weather windows make local knowledge especially important.",
      species: [
        { name: "Squid", method: "Eging · squid jigs · dusk and night", detail: "A familiar late-autumn and winter target, from suitable coastal spots or a small boat." },
        { name: "European seabass", method: "Inshore lures · suitable coastal water", detail: "A winter possibility when sea conditions and local restrictions allow." },
        { name: "Gilthead seabream", method: "Bottom fishing · appropriate bait", detail: "May be encountered over suitable bottoms, though activity varies with conditions." },
        { name: "White seabream", method: "Rocky areas · light bottom tackle", detail: "A possible coastal catch where access and fishing are permitted." },
        { name: "Cuttlefish", method: "Cuttlefish jigs · sheltered ground", detail: "Another cool-season possibility in areas with the right bottom and conditions." },
      ],
      otherHeading: "Other fish from our waters",
      otherIntro: "Found along our coast at different times of year, depending on habitat and conditions:",
      otherSpecies: [
        { name: "Black seabream", local: "Kantor", detail: "A seabream found around rocky bottoms and offshore banks." },
        { name: "Wrasse", local: "Smokvica", detail: "A local name used for a colourful wrasse; exact species identification matters." },
        { name: "Mackerel", local: "Skuša", detail: "A schooling fish, with sightings and catches varying through the season." },
        { name: "Barracuda", local: "Škarm", detail: "A coastal predator, also known as škaram. More typical in warmer months." },
      ],
      note: "A seasonal guide, not a real-time bite forecast or a promise of a catch. The captain checks weather, regulations and the safest route before any trip.",
    },
    stories: {
      eyebrow: "Things worth remembering",
      heading: "Stories from the water",
      body: "Not every story needs a large catch. Sometimes the moment that stays is a lesson, a change in weather, or the silence after something passes beneath the boat.",
      action: "Read the Story",
    },
    destinations: {
      eyebrow: "Six places · one Adriatic coast",
      heading: "Explore the coast",
      body: "From the open sea near Bar and Ulcinj to the sheltered waters of the Bay of Kotor, each place has its own way of living with the sea.",
      note: "Our first captain introductions focus on Bar and Budva. Other places are here to explore as we develop local connections.",
      pilotLabel: "Pilot area",
      guideLabel: "Coastal guide",
      fishingHeading: "Fishing here",
      catchHeading: "Fish you may catch",
      catchNote: "Examples of species in the surrounding waters, not guaranteed catches. What is available depends on season, habitat, conditions and local rules.",
      sizeNote: "Figures show commonly reported species lengths from FishBase, not the average catch here or legal minimum size. Species may grow much larger.",
      minimumSizeLabel: "Check Montenegro's legal minimum sizes",
      ethicEyebrow: "Care for the catch",
      ethicHeading: "Take only what you need.",
      ethicBody: "Keep only fish you can use, and only when the species, season, size and location allow it. Handle fish carefully and release them when appropriate and safe. A good day at sea isn't measured by how full the cooler is.",
      tableEyebrow: "From sea to plate",
      tableHeading: "A few ways to cook your catch",
      tableBody: "Simple ideas for fish that has been legally kept, chilled promptly and safely handled. Cooking is part of the story, not a reason to take more fish.",
      recipes: [
        {
          title: "Sea bream or seabass on the grill",
          fish: "Gilthead seabream · European seabass",
          steps: "Clean the fish, brush with olive oil, add lemon, parsley and a little salt. Grill on both sides until fully cooked. Serve with seasonal vegetables."
        },
        {
          title: "Red mullet and pandora in a pan",
          fish: "Red mullet · Common pandora",
          steps: "Dry the cleaned fish; dust lightly with flour if you like. Fry in olive oil until fully cooked, then finish with lemon and chopped parsley."
        },
        {
          title: "Baked Atlantic bonito",
          fish: "Atlantic bonito",
          steps: "Put portions in a baking dish with olive oil, tomato, garlic and lemon. Bake until cooked through, then serve with herbs and vegetables."
        },
      ],
      regulationNote: "Fishing methods depend on conditions, permits and local restrictions, including marine protected areas. Check current rules before setting out.",
      regulationAction: "Sea fishing permits and rules",
      action: "Explore",
    },
    sea: {
      eyebrow: "Respect in ordinary actions",
      heading: "The sea is not a backdrop.",
      body: "Responsible fishing is not a badge. It appears in what a captain keeps, what they release, what they bring back to shore and how much room they leave for others.",
    },
    seaLog: {
      title: "Sea Log",
      heading: "Seen something unusual at sea?",
      body: "Our captains and guests often notice changes while they are out on the water. Unusual or invasive species, marine litter, abandoned fishing gear, wildlife in distress and other unusual observations can all help us understand what is happening at sea.",
      action: "Report an observation",
      href: "/sea-log",
    },
    invitation: {
      eyebrow: "A conversation, not a checkout",
      heading: CAPTAIN_PUBLICATION_PAUSED ? "Meet the captains and hear their stories." : "Find the captain you would like to spend a day with.",
      body: CAPTAIN_PUBLICATION_PAUSED ? "Take your time. Read their stories and discover the local waters." : "Take your time. Read their stories. When a captain feels right, start a direct conversation about the day.",
      action: "Meet the Captains",
    },
  },
  cg: {
    skipLink: "Preskoči na sadržaj",
    navLabel: "Glavna navigacija",
    mobileNavLabel: "Mobilna navigacija",
    menu: "Meni",
    languageSwitcherLabel: "Izaberi jezik",
    logoHref: "/?lang=cg",
    nav: [
      ["Kapetani", "#captains"],
      ["Priče", "#stories"],
      ["Destinacije", "#destinations"],
      ["More", "#sea"],
    ],
    footer: {
      description:
        "Upoznavanje sa lokalnim kapetanima koji poznaju svoje more, njegove granice i vrijednost mirnog dana na vodi.",
      navLabel: "Podnožje",
      links: [
        ["Manifest", "/docs/Manifest.md"],
        ["Kako provjeravamo kapetane", "#trust"],
        ["Urednička načela", "/docs/Editorial_Style_Guide.md"],
        ["Kontakt", "mailto:hello@fishwithlocals.com"],
      ],
    },
    hero: {
      eyebrow: "Bar i Budva · Crna Gora",
      heading: CAPTAIN_PUBLICATION_PAUSED ? "Upoznaj kapetane koji poznaju more." : "Izaberi kapetana koji poznaje more.",
      body: CAPTAIN_PUBLICATION_PAUSED ? "Upoznaj lokalne kapetane koje lično poznajemo. Saznaj kako pecaju, prenose znanje, spremaju hranu i brinu o moru." : "Upoznaj lokalne kapetane koje lično poznajemo. Saznaj kako pecaju, prenose znanje, spremaju hranu i brinu o moru — a onda razgovaraj direktno sa njima.",
      primaryAction: "Upoznaj kapetane",
      barAction: "Istraži Bar",
      budvaAction: "Istraži Budvu",
      imageLabel:
        "Mjesto za fotografiju — kapetan priprema opremu pored malog broda u ranom prirodnom svjetlu",
      image: {
        src: "/images/home/hero-svitanje-bar.jpg",
        alt: "Mirno more u zoru kod Bara, viđeno sa malog broda prije početka dana.",
        objectPosition: "50% 52%",
      },
      imageNote:
        "Privremeno mjesto za fotografiju. Konačna slika doći će iz stvarnog jutra sa provjerenim kapetanom.",
    },
    trust: {
      eyebrow: "Povjerenje prije razgovora",
      heading: "Lično ih poznajemo.\nIskreno ih predstavljamo.",
      body: "Fotografija broda govori vrlo malo o osobi za kormilom. Upoznajemo svakog kapetana, provjeravamo ono što je važno i pišemo svaki profil iz stvarnog razgovora.",
      steps: [
        ["01", "Upoznajemo se", "Vrijeme u marini, na brodu i u razgovoru dolazi prije objavljivanja."],
        ["02", "Provjeravamo", CAPTAIN_PUBLICATION_PAUSED ? "Identitet, plovilo, bezbjednost, iskustvo i prateća dokumentacija moraju biti provjereni prije aktiviranja ponuda." : "Identitet, plovilo, sigurnost, iskustvo i javne tvrdnje provjeravaju se i pažljivo pregledaju."],
        ["03", "Razgovarate direktno", CAPTAIN_PUBLICATION_PAUSED ? "Nakon aktiviranja ponuda, FishWithLocals će omogućiti direktan kontakt. Kapetan i gost zajedno će odlučiti šta ima smisla za taj dan." : "FishWithLocals pravi uvod. Kapetan i gost zajedno odlučuju šta ima smisla za taj dan."],
      ],
    },
    captains: {
      eyebrow: "Ljudi za kormilom",
      heading: "Upoznaj kapetane",
      body: "Izaberi osobu čiji temperament, znanje i način dijeljenja mora odgovaraju onome što tražiš.",
      note: "Prototip profila: imena, tekst i fotografije biće zamijenjeni nakon stvarnih razgovora i provjere.",
      verified: "Provjeren profil",
      action: "Upoznaj kapetana",
    },
    seasonalFishing: {
      eyebrow: "Ribolovni kalendar · decembar",
      heading: "Šta se lovi u decembru?",
      body: "Zimi se mijenja ritam ribolova na Jadranu. Kraći dani, hladnije more i vremenski uslovi čine znanje lokalnog kapetana posebno važnim.",
      species: [
        { name: "Lignja", method: "Eging · peškafondo · sumrak i noć", detail: "Prepoznatljiva meta kasne jeseni i zime, sa odgovarajućih mjesta na obali ili iz barke." },
        { name: "Brancin", method: "Priobalne varalice · pogodan teren", detail: "Mogući zimski ulov kada more i lokalna ograničenja to dozvoljavaju." },
        { name: "Orada", method: "Ribolov na dnu · odgovarajuća ješka", detail: "Može se naći na odgovarajućem dnu, ali aktivnost zavisi od uslova." },
        { name: "Sarag", method: "Stjenoviti predjeli · lagani pribor", detail: "Mogući priobalni ulov na mjestima gdje je ribolov dozvoljen." },
        { name: "Sipa", method: "Skosavice · zaklonjeno dno", detail: "Još jedna mogućnost u hladnijem periodu, na odgovarajućem terenu." },
      ],
      otherHeading: "Druge ribe našeg mora",
      otherIntro: "I ove vrste se sreću na našem primorju, zavisno od doba godine, staništa i uslova:",
      otherSpecies: [
        { name: "Kantor", local: "Black seabream", detail: "Ljuskavka koja se sreće uz stjenovito dno i brakove." },
        { name: "Smokvica", local: "Wrasse", detail: "Lokalni naziv za usnaču; tačna vrsta zavisi od lokalnog imenovanja." },
        { name: "Skuša", local: "Mackerel", detail: "Riba koja se kreće u jatima; prisustvo i ulov zavise od sezone." },
        { name: "Škarm", local: "Barracuda", detail: "Priobalni grabljivac, poznat i kao škaram; češći u toplijem dijelu godine." },
      ],
      note: "Sezonski vodič, ne prognoza za određeni dan niti obećanje ulova. Kapetan prije izlaska provjerava vrijeme, propise i bezbjednu rutu.",
    },
    stories: {
      eyebrow: "Ono što se pamti",
      heading: "Priče sa mora",
      body: "Ne mora svaka priča imati veliki ulov. Ponekad ostane lekcija, promjena vremena ili tišina poslije nečega što je prošlo ispod broda.",
      action: "Pročitaj priču",
    },
    destinations: {
      eyebrow: "Šest mjesta · jedna jadranska obala",
      heading: "Istraži našu obalu",
      body: "Od otvorenog mora kod Bara i Ulcinja do mirnijih zaliva Boke, svako mjesto ima svoj način života uz more.",
      note: "Prva povezivanja sa kapetanima razvijamo u Baru i Budvi. Ostala mjesta predstavljamo dok gradimo lokalne kontakte.",
      pilotLabel: "Pilot područje",
      guideLabel: "Vodič kroz obalu",
      fishingHeading: "Ribolov ovdje",
      catchHeading: "Ribe koje možeš upecati",
      catchNote: "Primjeri vrsta iz okolnog akvatorijuma, ne garancija ulova. Sve zavisi od sezone, staništa, uslova na moru i važećih pravila.",
      sizeNote: "Brojevi su uobičajene dužine vrsta prema bazi FishBase, ne prosjek lokalnog ulova niti zakonska minimalna veličina. Ribe mogu narasti znatno veće.",
      minimumSizeLabel: "Provjeri zakonske minimalne veličine u Crnoj Gori",
      ethicEyebrow: "Poštuj svoj ulov",
      ethicHeading: "Ulovi samo koliko ti treba.",
      ethicBody: "Zadrži samo ribu koju možeš iskoristiti, i to kada vrsta, sezona, veličina i mjesto ribolova to dozvoljavaju. Sa ulovom postupaj pažljivo, a ribu koju ne zadržavaš pusti kada je to prikladno i bezbjedno. Dobar dan na moru ne mjeri se punom kašetom.",
      tableEyebrow: "Od mora do tanjira",
      tableHeading: "Nekoliko načina da spremiš ulov",
      tableBody: "Jednostavne ideje za ribu koja je zakonito zadržana, brzo rashlađena i pravilno čuvana. Priprema je dio doživljaja, a ne razlog da ulovimo više nego što nam treba.",
      recipes: [
        {
          title: "Orada ili brancin na gradele",
          fish: "Orada · brancin",
          steps: "Očišćenu ribu premaži maslinovim uljem, dodaj limun, peršun i malo soli. Ispeci na gradelama s obje strane, dok ne bude potpuno pečena. Posluži uz sezonsko povrće."
        },
        {
          title: "Barbun i arbun na tiganju",
          fish: "Barbun · arbun",
          steps: "Očišćenu ribu dobro posuši, po želji blago uvaljaj u brašno i isprži na maslinovom ulju dok ne bude potpuno pečena. Dodaj limun i svježi peršun."
        },
        {
          title: "Palamida iz rerne",
          fish: "Palamida",
          steps: "Komade palamide stavi u pleh sa maslinovim uljem, paradajzom, bijelim lukom i limunom. Peci dok riba ne bude potpuno pečena, pa posluži sa začinskim biljem i povrćem."
        },
      ],
      regulationNote: "Tehnike zavise od uslova na moru, dozvola i lokalnih ograničenja, uključujući zaštićena morska područja. Provjeri važeća pravila prije isplovljavanja.",
      regulationAction: "Dozvole i pravila za ribolov na moru",
      action: "Istraži",
    },
    sea: {
      eyebrow: "Poštovanje u običnim postupcima",
      heading: "More nije pozadina.",
      body: "Odgovoran ribolov nije značka. Vidi se u tome šta kapetan zadrži, šta pusti, šta vrati na obalu i koliko prostora ostavi drugima.",
    },
    seaLog: {
      title: "Dnevnik mora",
      heading: "Jesi li primijetio nešto neobično na moru?",
      body: "Naši kapetani i gosti često primijete promjene dok su na moru. Neuobičajene ili invazivne vrste, otpad u moru, napuštena ribarska oprema, životinje u nevolji i druga neobična opažanja mogu nam pomoći da bolje razumijemo šta se dešava u moru.",
      action: "Prijavi opažanje",
      href: "/sea-log?lang=cg",
    },
    invitation: {
      eyebrow: "Razgovor, ne plaćanje na brzinu",
      heading: CAPTAIN_PUBLICATION_PAUSED ? "Upoznaj kapetane i njihove priče." : "Pronađi kapetana sa kojim bi volio da provedeš dan.",
      body: CAPTAIN_PUBLICATION_PAUSED ? "Pročitaj njihove priče i upoznaj lokalne vode." : "Uzmi vrijeme. Pročitaj njihove priče. Kada pronađeš kapetana koji ti odgovara, razgovaraj direktno sa njim.",
      action: "Upoznaj kapetane",
    },
  },
} as const;

export const captains: Captain[] = [
  {
    slug: "feta",
    name: { en: "Feta", cg: "Feta" },
    introduction: {
      en: "He begins with strong coffee, explains every knot without hurrying, and never pretends a quiet sea owes anyone a fish.",
      cg: "Počinje jakom kafom, objašnjava svaki čvor bez žurbe i nikad se ne ponaša kao da mirno more nekome duguje ribu.",
    },
    imageLabel: {
      en: "Feta temporary profile photograph",
      cg: "Fetina privremena profilna fotografija",
    },
    image: {
      src: "/images/home/captain-feta-ulov-5.webp",
      alt: {
        en: "Feta on board with a catch, used as a temporary profile photograph.",
        cg: "Feta na brodu sa ulovom, korišćeno kao privremena profilna fotografija.",
      },
      objectPosition: "50% 50%",
    },
    tone: "harbour",
  },
  {
    slug: "backo",
    name: { en: "Baćko — Petar Radulović", cg: "Baćko — Petar Radulović" },
    introduction: {
      en: "His FishWithLocals profile starts with what can be checked: the person, the boat, the fishing and the way he speaks about a day at sea.",
      cg: "Njegov FishWithLocals profil počinje od onoga što možemo provjeriti: čovjeka, broda, ribolova i načina na koji govori o danu na moru.",
    },
    imageLabel: {
      en: "Baćko — Petar Radulović with a tuna catch",
      cg: "Baćko — Petar Radulović sa ulovom tune",
    },
    image: {
      src: "/images/home/captain-backo-tuna.webp",
      alt: {
        en: "Baćko — Petar Radulović on a fishing boat beside a large tuna catch.",
        cg: "Baćko — Petar Radulović na ribarskom brodu pored velike tune.",
      },
      objectPosition: "50% 42%",
    },
    tone: "sea",
  },
  {
    name: { en: "Captain #3", cg: "Kapetan #3" },
    imageLabel: {
      en: "Neutral captain placeholder",
      cg: "Neutralno mjesto za kapetana",
    },
    tone: "dusk",
  },
];

export const stories: Story[] = [
  {
    title: { en: "The knot tied twice", cg: "Čvor vezan dvaput" },
    excerpt: {
      en: "A child forgets the first knot before the line reaches the water. The captain starts again, more slowly this time.",
      cg: "Dijete zaboravi prvi čvor prije nego što najlon dodirne vodu. Kapetan počinje ponovo, ovoga puta sporije.",
    },
    imageLabel: {
      en: "Story placeholder — hands teaching a simple fishing knot",
      cg: "Mjesto za priču — ruke pokazuju jednostavan ribarski čvor",
    },
    image: {
      src: "/images/home/story-zalazak-sunca-bar-2.jpg",
      alt: {
        en: "Evening light over the sea near Bar, seen from a small boat.",
        cg: "Večernje svjetlo nad morem kod Bara, viđeno sa malog broda.",
      },
      objectPosition: "50% 54%",
    },
    tone: "stone",
  },
  {
    title: { en: "A tuna, there for a second", cg: "Tuna, tu samo na sekund" },
    excerpt: {
      en: "No photograph, no catch. Just one dark shape breaking the surface and three people seeing it at the same time.",
      cg: "Bez fotografije, bez ulova. Samo tamna silueta koja probija površinu i troje ljudi koji je vide u istom trenutku.",
    },
    imageLabel: {
      en: "Story placeholder — quiet open water beyond the boat",
      cg: "Mjesto za priču — mirno otvoreno more iza broda",
    },
    image: {
      src: "/images/home/experience-bar-stap-penudlanje.jpg",
      alt: {
        en: "A fishing rod set over the water during a day out near Bar.",
        cg: "Ribarski štap postavljen iznad vode tokom dana na moru kod Bara.",
      },
      objectPosition: "52% 50%",
    },
    tone: "sea",
  },
  {
    title: { en: "Coffee before the harbour wakes", cg: "Kafa prije nego što se luka probudi" },
    excerpt: {
      en: "The rods can wait. First comes a small metal pot, two cups and the weather moving down from the hills.",
      cg: "Štapovi mogu da sačekaju. Prvo dolazi mala metalna džezva, dvije šoljice i vrijeme koje se spušta sa brda.",
    },
    imageLabel: {
      en: "Story placeholder — coffee beside rope on a working boat",
      cg: "Mjesto za priču — kafa pored konopa na radnom brodu",
    },
    image: {
      src: "/images/home/story-maljevik-bar.jpg",
      alt: {
        en: "A quiet coastal view at Maljevik, Bar.",
        cg: "Miran pogled na obalu kod Maljevika, Bar.",
      },
      objectPosition: "50% 50%",
    },
    tone: "sand",
  },
];

export const destinations: Destination[] = [
  {
    slug: "bar",
    pilot: true,
    name: { en: "Bar", cg: "Bar" },
    description: {
      en: "A working port and a coastline facing the open Adriatic. Early departures, the marina and the rhythm of fishing remain part of everyday life.",
      cg: "Radna luka i obala okrenuta otvorenom Jadranu. Rana isplovljavanja, marina i ribarski ritam dio su svakodnevice.",
    },
    fishingFocus: { en: "Open sea · trolling · bottom fishing", cg: "Otvoreno more · panula · kačanica" },
    fishingNote: {
      en: "Beyond the sheltered harbour, boat fishing opens onto the Adriatic. Sea conditions and the captain's knowledge determine the technique, depth and location.",
      cg: "U barskom akvatorijumu izlazak van zaklonjene luke otvara mogućnosti za ribolov sa broda. Izbor tehnike, dubine i lokacije diktiraju more i kapetan.",
    },
    possibleCatch: [
      { en: "Atlantic bonito", cg: "Palamida", commonLengthCm: 50 },
      { en: "Common dentex", cg: "Zubatac", commonLengthCm: 50 },
      { en: "Greater amberjack", cg: "Gof", commonLengthCm: 100 },
      { en: "Common pandora", cg: "Arbun", commonLengthCm: 25 },
    ],
    imageLabel: {
      en: "Bar's coastal silos, photographed from the sea by FishWithLocals",
      cg: "Barski silosi, fotografisani sa mora — FishWithLocals",
    },
    image: {
      src: "https://static.metricool.com/planner/202612/8595706-file-8209849862384829499.jpeg",
      alt: {
        en: "Authentic FishWithLocals photograph of Bar's coastal silos and surrounding shore seen from the sea.",
        cg: "Autentična FishWithLocals fotografija barskih silosa i obale, snimljena sa mora.",
      },
      objectPosition: "50% 58%",
    },
    fwlOwned: true,
    tone: "harbour",
  },
  {
    slug: "budva",
    pilot: true,
    name: { en: "Budva", cg: "Budva" },
    description: {
      en: "Beyond the old town and summer crowds, the waterfront has quieter hours, small boats and a coast best understood from the water.",
      cg: "Iza Starog grada i ljetnje gužve ostaju mirniji sati, mali brodovi i obala koju je vrijedno upoznati sa mora.",
    },
    fishingFocus: { en: "Rocky coast · islands · jigging", cg: "Stjenovita obala · ostrva · džigovanje" },
    fishingNote: {
      en: "Headlands and the waters around Sveti Nikola have varied seabeds. Boat trips may use bottom rigs, trolling or jigging where permitted.",
      cg: "Rtovi i akvatorijum oko ostrva Sveti Nikola nude različite tipove dna. Ribolov iz barke može uključiti kačanicu, panulu ili džigovanje, gdje je dozvoljeno.",
    },
    possibleCatch: [
      { en: "Common dentex", cg: "Zubatac", commonLengthCm: 50 },
      { en: "Gilthead seabream", cg: "Orada", commonLengthCm: 35 },
      { en: "White seabream", cg: "Sarag", commonLengthCm: 22 },
      { en: "Common pandora", cg: "Arbun", commonLengthCm: 25 },
    ],
    imageLabel: { en: "Licensed photo of Old Town Budva, Montenegro", cg: "Licencirana fotografija: Stari grad Budva" },
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Old_Town_Budva%2C_Montenegro.jpg/960px-Old_Town_Budva%2C_Montenegro.jpg", alt: { en: "Old Town Budva, Montenegro", cg: "Stari grad Budva" }, objectPosition: "50% 50%" },
    imageCredit: { author: "otrow_photography", sourceUrl: "https://commons.wikimedia.org/wiki/File:Old_Town_Budva,_Montenegro.jpg", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    tone: "dusk",
  },
  {
    slug: "ulcinj",
    name: { en: "Ulcinj", cg: "Ulcinj" },
    description: {
      en: "A southern coastline of long sandy stretches, rocky edges and open horizons. The character of the sea changes towards the mouth of the Bojana.",
      cg: "Južna obala dugih pješčanih plaža, stjenovitih djelova i širokog horizonta. More mijenja karakter prema ušću Bojane.",
    },
    fishingFocus: { en: "Sandy bottom · exposed coast", cg: "Pješčano dno · otvorena obala" },
    fishingNote: {
      en: "Long beaches and waters towards the Bojana differ from the rocky north. Methods depend on the seabed and weather; fishing in estuaries or restricted areas is not assumed.",
      cg: "Duga pješčana obala i područje prema Bojani razlikuju se od stjenovitog sjevera. Tehnika se bira prema dnu i vremenu; ne podrazumijeva ribolov u ušću ili zaštićenim zonama.",
    },
    possibleCatch: [
      { en: "European seabass", cg: "Brancin", commonLengthCm: 50 },
      { en: "Gilthead seabream", cg: "Orada", commonLengthCm: 35 },
      { en: "Flathead grey mullet", cg: "Cipal", commonLengthCm: 50 },
      { en: "Red mullet", cg: "Barbun", commonLengthCm: 20 },
    ],
    imageLabel: { en: "Ada Bojana at sunrise, photographed from a fishing boat", cg: "Svitanje na Adi Bojani, snimljeno iz ribarske barke" },
    image: {
      src: "/images/home/destination-ulcinj-ada-bojana.webp",
      alt: {
        en: "An authentic early morning on the sea off Ada Bojana, with a fishing rod and landing net aboard.",
        cg: "Autentično svitanje na moru kod Ade Bojane, sa ribarskim štapom i meredovom na barci.",
      },
      objectPosition: "50% 55%",
    },
    fwlOwned: true,
    tone: "sand",
  },
  {
    slug: "petrovac",
    name: { en: "Petrovac", cg: "Petrovac" },
    description: {
      en: "A smaller bay framed by a waterfront promenade and two islets offshore. A place to slow down and notice how the coast meets the open sea.",
      cg: "Manji zaliv uz šetalište i dva ostrvca pred obalom. Mjesto u kojem se lako primijeti susret zaliva i otvorenog mora.",
    },
    fishingFocus: { en: "Coves · rocky bottom · light tackle", cg: "Uvale · stjenovito dno · lagani pribor" },
    fishingNote: {
      en: "Small-boat fishing may focus on coves and nearby rocky stretches. The Katič marine protected area makes checking boundaries and permitted methods essential.",
      cg: "Ribolov iz malog broda može biti vezan za uvale i obližnje stjenovite djelove obale. Blizina zaštićenog područja Katič znači da se granice i dozvoljene tehnike moraju provjeriti.",
    },
    possibleCatch: [
      { en: "Common pandora", cg: "Arbun", commonLengthCm: 25 },
      { en: "Common dentex", cg: "Zubatac", commonLengthCm: 50 },
      { en: "White seabream", cg: "Sarag", commonLengthCm: 22 },
      { en: "Gilthead seabream", cg: "Orada", commonLengthCm: 35 },
    ],
    imageLabel: { en: "Licensed photo of Petrovac waterfront and pier", cg: "Licencirana fotografija: Petrovačka obala i ponta" },
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Petrovac.jpg/1280px-Petrovac.jpg", alt: { en: "Petrovac waterfront and pier", cg: "Petrovačka obala i ponta" }, objectPosition: "50% 50%" },
    imageCredit: { author: "Raymond Zoller", sourceUrl: "https://commons.wikimedia.org/wiki/File:Petrovac.jpg", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/" },
    tone: "olive",
  },
  {
    slug: "tivat",
    name: { en: "Tivat", cg: "Tivat" },
    description: {
      en: "Inside the Bay of Kotor, Tivat brings together local shores, working boats and modern marinas against a mountain backdrop.",
      cg: "U Bokokotorskom zalivu Tivat povezuje lokalnu obalu, radne barke i savremene marine, sa planinama u pozadini.",
    },
    fishingFocus: { en: "Bay waters · inshore fishing", cg: "Bokokotorski zaliv · priobalni ribolov" },
    fishingNote: {
      en: "Sheltered parts of the bay offer an introduction to inshore techniques with a local captain. Navigation lanes, sensitive habitats and restrictions need extra care.",
      cg: "Zaklonjeniji dio Boke pogodan je za upoznavanje priobalnih tehnika uz lokalnog kapetana. Posebnu pažnju zahtijevaju plovni putevi, osjetljiva staništa i zabrane.",
    },
    possibleCatch: [
      { en: "European seabass", cg: "Brancin", commonLengthCm: 50 },
      { en: "Gilthead seabream", cg: "Orada", commonLengthCm: 35 },
      { en: "Red mullet", cg: "Barbun", commonLengthCm: 20 },
      { en: "Mediterranean horse mackerel", cg: "Šarun", commonLengthCm: 30 },
    ],
    imageLabel: { en: "Licensed photo of Tivat, Montenegro", cg: "Licencirana fotografija: Tivat, Crna Gora" },
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Montenegro._Tivat_04.jpg/960px-Montenegro._Tivat_04.jpg", alt: { en: "Tivat, Montenegro", cg: "Tivat, Crna Gora" }, objectPosition: "50% 50%" },
    imageCredit: { author: "Oktoober", sourceUrl: "https://commons.wikimedia.org/wiki/File:Montenegro._Tivat_04.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    tone: "sea",
  },
  {
    slug: "kotor",
    name: { en: "Kotor", cg: "Kotor" },
    description: {
      en: "Stone quays, steep mountains and enclosed waters give this part of the bay a pace unlike the open Adriatic.",
      cg: "Kamene ponte, strme planine i zatvorene vode daju ovom dijelu Boke ritam drugačiji od otvorenog Jadrana.",
    },
    fishingFocus: { en: "Inner bay · small boats · inshore", cg: "Unutrašnji zaliv · male barke · priobalje" },
    fishingNote: {
      en: "Currents, vessel traffic and the steep shoreline affect where and how fishing is allowed. Local restrictions come before any proposed fishing spot.",
      cg: "U unutrašnjem zalivu struje, saobraćaj i reljef obale određuju gdje i kako se smije pecati. Poštovanje lokalnih zabrana važnije je od unaprijed obećanog ribolovnog mjesta.",
    },
    possibleCatch: [
      { en: "European seabass", cg: "Brancin", commonLengthCm: 50 },
      { en: "Gilthead seabream", cg: "Orada", commonLengthCm: 35 },
      { en: "White seabream", cg: "Sarag", commonLengthCm: 22 },
      { en: "Bogue", cg: "Bukva", commonLengthCm: 20 },
    ],
    imageLabel: { en: "Licensed photo of Kotor and the Bay of Kotor", cg: "Licencirana fotografija: Kotor i Bokokotorski zaliv" },
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Kotor%2C_Montenegro_%28Unsplash%29.jpg/960px-Kotor%2C_Montenegro_%28Unsplash%29.jpg", alt: { en: "Kotor and the Bay of Kotor", cg: "Kotor i Bokokotorski zaliv" }, objectPosition: "50% 50%" },
    imageCredit: { author: "photo-nic.co.uk / nic", sourceUrl: "https://commons.wikimedia.org/wiki/File:Kotor,_Montenegro_(Unsplash).jpg", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    tone: "stone",
  },
];

export const seaPractices: SeaPractice[] = [
  {
    title: { en: "Bring back what does not belong", cg: "Vrati ono što ne pripada moru" },
    text: {
      en: "A rubbish bag travels on every boat. Floating plastic comes ashore when it can be collected safely.",
      cg: "Kesa za otpad ide na svaki brod. Plastika koja pluta vraća se na obalu kada se može bezbjedno pokupiti.",
    },
    imageLabel: {
      en: "Photography placeholder — hands collecting floating plastic",
      cg: "Mjesto za fotografiju — ruke skupljaju plastiku koja pluta",
    },
    image: {
      src: "/images/home/sea-respect-dobre-vode-bar.jpg",
      alt: {
        en: "Calm sea looking towards Dobre Vode, Bar.",
        cg: "Mirno more prema Dobrim Vodama, Bar.",
      },
      objectPosition: "50% 50%",
    },
    tone: "olive",
  },
  {
    title: { en: "Leave room on the water", cg: "Ostavi prostor na vodi" },
    text: {
      en: "Other boats, working lines and quiet fishing grounds are given the space they need.",
      cg: "Drugim brodovima, postavljenim najlonima i tihim ribarskim mjestima ostavlja se prostor koji im treba.",
    },
    imageLabel: {
      en: "Photography placeholder — two working boats with clear water between them",
      cg: "Mjesto za fotografiju — dva radna broda sa čistim morem između njih",
    },
    image: {
      src: "/images/home/sea-respect-ratac-bar.jpg",
      alt: {
        en: "Calm water and coast near Ratac, Bar.",
        cg: "Mirno more i obala kod Ratca, Bar.",
      },
      objectPosition: "50% 50%",
    },
    tone: "sea",
  },
  {
    title: { en: "Take only what will be used", cg: "Uzmi samo ono što će se iskoristiti" },
    text: {
      en: "Fish are handled with care, released when appropriate, and never kept merely to make a photograph.",
      cg: "Riba se drži pažljivo, pušta kada je to ispravno i nikada se ne zadržava samo zbog fotografije.",
    },
    imageLabel: {
      en: "Photography placeholder — careful release beside a small boat",
      cg: "Mjesto za fotografiju — pažljivo puštanje ribe pored malog broda",
    },
    image: {
      src: "/images/home/destination-bar-panorama.jpg",
      alt: {
        en: "The Bar coast seen quietly from the water.",
        cg: "Barska obala mirno viđena sa mora.",
      },
      objectPosition: "50% 50%",
    },
    tone: "stone",
  },
];

export function getHomeCopy(locale: Locale) {
  return homeCopy[locale];
}