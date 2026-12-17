export interface SlideMeta {
  id: number;
  slug: string;
  shortTitle: string;
  subtitle: string;
  theme: 'dark' | 'light';
  dayBadge?: string;
  thumbnail: string;
}

export interface FrenchTrack {
  id: string;
  title: string;
  subtitle: string;
  instruments: string;
  src: string;
}

export interface MapLocation {
  id: string;
  name: string;
  subtitle: string;
  driveTime: string;
  distance?: string;
  highlight: string;
  details: string[];
  accent: 'copper' | 'teal' | 'terracotta' | 'volvo';
  x: number; // SVG 0..760
  y: number; // SVG 0..420
  isBase?: boolean;
}

export interface RestaurantCardData {
  id: string;
  dayLabel: string;
  mealLabel: string;
  name: string;
  location: string;
  rating: string;
  accent: 'copper' | 'teal' | 'terracotta';
  dishes: string;
  whyGreat: string;
  alternatives: {
    name: string;
    note: string;
  }[];
  lunchPair?: {
    name: string;
    location: string;
    rating?: string;
    note: string;
  };
}

export interface ChecklistItem {
  id: string;
  group: 'ouders' | 'gezin';
  title: string;
  note: string;
}

export const FAMILY_MEMBERS = ['Volker', 'Rosanne', 'Elivia', 'Cédric', 'Mattís'];

export const DEPARTURE_ISO = '2026-12-27T08:30:00+01:00';

export const FRENCH_TRACKS: FrenchTrack[] = [
  {
    id: 'valse',
    title: 'Valse de Normandie',
    subtitle: 'Parijse musette-wals · 3/4',
    instruments: 'Franse accordeon, gitaar, contrabas & piano',
    src: './audio/valse-de-normandie.mp3',
  },
  {
    id: 'cafe',
    title: 'Café de Rouen',
    subtitle: 'Franse bistro-swing · Manouche',
    instruments: 'Accordeon, akoestische gitaren & contrabas',
    src: './audio/cafe-de-rouen.mp3',
  },
  {
    id: 'seine',
    title: 'Nuit sur la Seine',
    subtitle: 'Winterse avondnocturne · 3/4',
    instruments: 'Vleugel, accordeon, strijkers & celesta',
    src: './audio/nuit-sur-la-seine.mp3',
  },
];

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    slug: 'opening',
    shortTitle: 'Winteravontuur in Normandië',
    subtitle: '27 t/m 30 december 2026 · Aftelklok',
    theme: 'dark',
    dayBadge: 'START',
    thumbnail: './images/hero-manoir-seine.jpg',
  },
  {
    id: 2,
    slug: 'cijfers',
    shortTitle: 'Ons tripje in cijfers',
    subtitle: '4 dagen · 544 km · 3+ plonzen · 0× koken',
    theme: 'light',
    dayBadge: 'OVERZICHT',
    thumbnail: './images/volvo-v60-roadtrip.jpg',
  },
  {
    id: 3,
    slug: 'uitvalsbasis',
    shortTitle: 'Club Wyndham Normandy',
    subtitle: 'Karma Manoir des Deux Amants · Connelles',
    theme: 'light',
    dayBadge: 'RESORT',
    thumbnail: './images/resort-pool-manor.jpg',
  },
  {
    id: 4,
    slug: 'kaart',
    shortTitle: 'Interactieve Regiokaart',
    subtitle: 'Route met de rode Volvo V60 & uitjes',
    theme: 'light',
    dayBadge: 'KAART',
    thumbnail: './images/chateau-gaillard.jpg',
  },
  {
    id: 5,
    slug: 'vier-dagen',
    shortTitle: 'Het grote 4-dagenplan',
    subtitle: 'Van roadtrip tot Kasteel Gaillard',
    theme: 'light',
    dayBadge: 'PLANNING',
    thumbnail: './images/rouen-medieval.jpg',
  },
  {
    id: 6,
    slug: 'dag-1',
    shortTitle: 'Dag 1 · Zo 27 dec',
    subtitle: 'Roadtrip, inchecken & eerste duik',
    theme: 'light',
    dayBadge: 'DAG 1',
    thumbnail: './images/volvo-v60-roadtrip.jpg',
  },
  {
    id: 7,
    slug: 'dag-2',
    shortTitle: 'Dag 2 · Ma 28 dec',
    subtitle: 'Biotropica jungle & zwemcomplex Caséo',
    theme: 'light',
    dayBadge: 'DAG 2',
    thumbnail: './images/biotropica-jungle.jpg',
  },
  {
    id: 8,
    slug: 'dag-3',
    shortTitle: 'Dag 3 · Di 29 dec',
    subtitle: 'Middeleeuws Rouen & avondduik',
    theme: 'light',
    dayBadge: 'DAG 3',
    thumbnail: './images/rouen-medieval.jpg',
  },
  {
    id: 9,
    slug: 'dag-4',
    shortTitle: 'Dag 4 · Wo 30 dec',
    subtitle: 'Kasteel Gaillard & terugreis',
    theme: 'light',
    dayBadge: 'DAG 4',
    thumbnail: './images/chateau-gaillard.jpg',
  },
  {
    id: 10,
    slug: 'eetgids',
    shortTitle: 'De "0× Koken"-Eetgids',
    subtitle: 'Stem op je favoriete restaurants',
    theme: 'light',
    dayBadge: 'CULINAIR',
    thumbnail: './images/normandy-dining.jpg',
  },
  {
    id: 11,
    slug: 'checklist',
    shortTitle: 'Inpak- & Regelchecklist',
    subtitle: '8 punten voor vertrek op 27 dec',
    theme: 'light',
    dayBadge: 'CHECKLIST',
    thumbnail: './images/resort-pool-manor.jpg',
  },
  {
    id: 12,
    slug: 'afsluiting',
    shortTitle: 'Op naar een heerlijke jaarafsluiting!',
    subtitle: 'Hilversum → Normandië · Tot snel',
    theme: 'dark',
    dayBadge: 'FINALE',
    thumbnail: './images/outro-seine-night.jpg',
  },
];

export const MAP_LOCATIONS: MapLocation[] = [
  {
    id: 'hilversum',
    name: 'Hilversum',
    subtitle: 'Start & Finish · Rode Volvo V60',
    driveTime: 'ca. 5u 35m rijtijd',
    distance: '544 km via A29',
    highlight: 'Vertrek op zondag 27 december om 08:30 met twee relaxte stops & lunch onderweg.',
    details: [
      'Volle tank, snacks & playlist klaar in de rode Volvo V60',
      'Heenreis via Antwerpen, Gent, Lille & Amiens (A29)',
      'Terugreis op woensdag 30 december: 545 km',
    ],
    accent: 'volvo',
    x: 648,
    y: 66,
  },
  {
    id: 'connelles',
    name: 'Connelles',
    subtitle: 'Club Wyndham Normandy · Thuisbasis',
    driveTime: '0 min · Direct aan de Seine',
    distance: 'Karma Manoir des Deux Amants',
    highlight: 'Ons ruime 2-slaapkamerappartement met eigen verwarmd binnenzwembad, bubbelbad & games room.',
    details: [
      '40B Route d’Amfreville-Sous-les-Monts',
      'Binnenzwembad elke dag open 09:00–21:00',
      'Gratis parkeren voor onze rode Volvo V60',
    ],
    accent: 'copper',
    x: 344,
    y: 256,
    isBase: true,
  },
  {
    id: 'val-de-reuil',
    name: 'Val-de-Reuil',
    subtitle: 'Biotropica, Au Bureau & The Factory',
    driveTime: '17–23 min vanaf resort',
    distance: 'ca. 14 km',
    highlight: 'Tropische binnendierentuin Biotropica én onze dinerplek op zondagavond (Au Bureau).',
    details: [
      'Biotropica Animal Gardens: verwarmde kas + buitenpark',
      'Au Bureau: gezellige brasserie-pub voor zondagavond',
      'The Factory Sports Café: maandaglunch na de jungle',
    ],
    accent: 'teal',
    x: 248,
    y: 238,
  },
  {
    id: 'louviers',
    name: 'Louviers',
    subtitle: 'Caséo Zwemcomplex & Culinaire Toppers',
    driveTime: '19–20 min vanaf resort',
    distance: 'ca. 16 km',
    highlight: 'Groot recreatiebad Caséo, toprestaurant 55 Signature (4,9★) en La Crêperie des Drapiers.',
    details: [
      'Complexe aquatique Caséo (kerstvakantie 09:30–20:00)',
      '55 Signature Restaurant (4,9★) op maandagavond',
      'La Crêperie des Drapiers of QENTINA op dinsdagavond',
    ],
    accent: 'teal',
    x: 232,
    y: 318,
  },
  {
    id: 'rouen',
    name: 'Rouen',
    subtitle: 'Middeleeuwse Hoofdstad van Normandië',
    driveTime: '50 min vanaf resort',
    distance: 'ca. 41 km',
    highlight: 'Historial Jeanne d’Arc, hoogste kathedraal van Frankrijk, Gros-Horloge & vakwerkhuizen.',
    details: [
      'Bonus zo 27 dec: allerlaatste dag kerstmarkt Rouen Givrée!',
      'Di 29 dec: compacte wandelronde van 1,5 km + Les Fils à Maman',
      'Vergeet de Crit’Air-milieusticker op de Volvo niet!',
    ],
    accent: 'terracotta',
    x: 168,
    y: 138,
  },
  {
    id: 'les-andelys',
    name: 'Les Andelys',
    subtitle: 'Kasteel Gaillard boven de Seine',
    driveTime: '29 min vanaf resort',
    distance: 'ca. 22 km',
    highlight: 'Spectaculaire burchtruïne op krijtrotsen, 90 meter hoog boven de beroemde Seine-bocht.',
    details: [
      'Woensdagochtend 30 december als avontuurlijke finale',
      'Gratis buitenburcht met panoramisch uitzicht',
      'Afscheidslunch bij Lm La Brasserie of La Table Normande',
    ],
    accent: 'copper',
    x: 472,
    y: 294,
  },
];

export const RESTAURANTS: RestaurantCardData[] = [
  {
    id: 'au-bureau',
    dayLabel: 'Zondagavond · 27 dec',
    mealLabel: 'Diner na de roadtrip',
    name: 'Au Bureau',
    location: 'Val-de-Reuil · 17 min',
    rating: '4,4★',
    accent: 'copper',
    dishes: 'Burgers, fish & chips, pasta, flammekueche & kindermenu’s',
    whyGreat: 'Gezellige brasserie-pub met informele sfeer — ideaal na 5,5 uur rijden en de eerste plons.',
    alternatives: [
      { name: 'Le Moulin de Connelles', note: 'Op slechts 150 m lopen van ons resort (chiquer)' },
      { name: 'Pizza afhalen in Louviers', note: 'Relaxt op de bank in het appartement als iedereen moe is' },
    ],
  },
  {
    id: '55-signature',
    dayLabel: 'Maandag · 28 dec',
    mealLabel: 'Diner na jungle & zwemmen',
    name: '55 Signature Restaurant',
    location: 'Louviers · 19 min',
    rating: '4,9★',
    accent: 'teal',
    dishes: 'Verfijnde moderne Franse bistro-keuken met topbeoordelingen',
    whyGreat: 'De hoogst beoordeelde parel van Louviers — heerlijk bijkomen na Biotropica en zwemcomplex Caséo.',
    lunchPair: {
      name: 'The Factory Sports Café',
      location: 'Val-de-Reuil · 13:15',
      note: 'Burgers, croques & frisse salades tussen Biotropica en Caséo',
    },
    alternatives: [
      { name: 'PIZZA FACTORY', note: 'Lekkere pizza’s afhalen als de kinderen rozig zijn van het zwemmen' },
      { name: 'Boulangerie aux 4 saisons', note: 'Ochtendtip: verse warme croissants als alternatief voor de ontbijttray' },
    ],
  },
  {
    id: 'creperie-drapiers',
    dayLabel: 'Dinsdag · 29 dec',
    mealLabel: 'Normandisch afsluitingsdiner',
    name: 'La Crêperie des Drapiers',
    location: 'Louviers · 19 min',
    rating: '4,7★',
    accent: 'terracotta',
    dishes: 'Authentieke hartige boekweit-galettes & zoete Normandische crêpes',
    whyGreat: 'Echt Frans genieten op onze laatste avond, na een magische dag in Rouen en het bubbelbad.',
    lunchPair: {
      name: 'Les Fils à Maman',
      location: 'Rouen · 12:00',
      rating: '4,5★',
      note: 'Huisgemaakte cordon bleu, burgers, krokante kroketjes & grote desserts (alt: Brasserie Chéri)',
    },
    alternatives: [
      { name: 'QENTINA (4,9★)', note: 'Ambachtelijke houtovenpizza’s in Louviers — topalternatief voor de hele familie!' },
      { name: 'Café crème (4,8★)', note: 'Ochtendoptie in Rouen voor een luxe ontbijt of brunch' },
    ],
  },
];

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'critair',
    group: 'ouders',
    title: "Crit'Air milieusticker",
    note: 'Aanvragen/printen voor de rode Volvo V60 — verplicht voor milieuzone Rouen!',
  },
  {
    id: 'res-lunch',
    group: 'ouders',
    title: 'Dinsdaglunch reserveren',
    note: 'Les Fils à Maman in Rouen voor 5 personen (12:00)',
  },
  {
    id: 'res-diner',
    group: 'ouders',
    title: 'Dinsdagdiner reserveren',
    note: 'La Crêperie des Drapiers of QENTINA voor 5 personen (19:00)',
  },
  {
    id: 'annuleercheck',
    group: 'ouders',
    title: 'Gratis annuleercheck onthouden',
    note: 'Uiterlijk woensdag 23 december 23:59 controleren',
  },
  {
    id: 'zwemspullen',
    group: 'gezin',
    title: 'Zwemspullen bovenin de tas',
    note: 'Voor de eerste plons op dag 1 direct na het inchecken!',
  },
  {
    id: 'strakke-zwembroek',
    group: 'gezin',
    title: 'Strakke zwembroeken inpakken',
    note: 'Voor Volker, Cédric & Mattís — streng verplicht bij zwemcomplex Caséo!',
  },
  {
    id: 'winterkleding',
    group: 'gezin',
    title: 'Warme winterjassen, mutsen & wandelschoenen',
    note: 'Voor het slenteren door Rouen & op de krijtrotsen van Kasteel Gaillard',
  },
  {
    id: 'roadtrip',
    group: 'gezin',
    title: 'Roadtrip-entertainment & snacks',
    note: 'Voor 5,5 uur gezellig rijden in de rode Volvo V60',
  },
];
