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
  y: number; // SVG 0..410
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
  lunchHighlight?: {
    name: string;
    location: string;
    rating: string;
    note: string;
  };
  dishes: string;
  whyGreat: string;
  alternatives: {
    name: string;
    note: string;
  }[];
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
    subtitle: '4 dagen · 544 km · Elke dag zwemmen · 0× koken',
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
    subtitle: 'Van roadtrip tot relaxt naar huis',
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
    subtitle: 'Kasteel Gaillard & tropisch Biotropica',
    theme: 'light',
    dayBadge: 'DAG 2',
    thumbnail: './images/chateau-gaillard.jpg',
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
    subtitle: 'Ochtendduik, uitchecken & op tijd thuis',
    theme: 'light',
    dayBadge: 'DAG 4',
    thumbnail: './images/resort-pool-manor.jpg',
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
      'Terugreis op woensdag 30 dec (10:00–17:30): op tijd thuis!',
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
    highlight: 'Onze thuisbasis met eigen verwarmd binnenzwembad, bubbelbad & Le Moulin de Connelles op 150 m lopen.',
    details: [
      '40B Route d’Amfreville-Sous-les-Monts',
      'Eigen binnenzwembad & bubbelbad elke dag open 09:00–21:00',
      'Le Moulin de Connelles (4,7★) op slechts 150 meter wandelen',
    ],
    accent: 'copper',
    x: 356,
    y: 262,
    isBase: true,
  },
  {
    id: 'les-andelys',
    name: 'Les Andelys',
    subtitle: 'Kasteel Gaillard & Lm La Brasserie',
    driveTime: '29 min vanaf resort',
    distance: 'ca. 22 km',
    highlight: 'Maandagochtend bij daglicht: 12e-eeuwse kasteelruïne 90 meter boven de Seine-bocht & gezellige brasserielunch.',
    details: [
      'Buitenburcht & panoramisch uitzichtpunt gratis toegankelijk',
      'Lunch bij Lm La Brasserie (4,7★, maandag 08:00–16:00)',
      'Daarna 45 min doorrijden naar de warme kas van Biotropica',
    ],
    accent: 'copper',
    x: 496,
    y: 304,
  },
  {
    id: 'val-de-reuil',
    name: 'Val-de-Reuil',
    subtitle: 'Biotropica, Au Bureau, Le Comptoir du Malt & Le Sabaidee',
    driveTime: '17–23 min vanaf resort',
    distance: 'ca. 14 km',
    highlight: 'Tropische binnendierentuin Biotropica én onze gezelligste dineradressen op nog geen 20 minuten rijden.',
    details: [
      'Biotropica Animal Gardens: verwarmde kas + buitenpark (tot 17:30)',
      'Au Bureau (4,4★ · zo) & Le Comptoir du Malt (4,3★ · ma)',
      'Thais diner bij Le Sabaidee (4,7★) & croissants bij Aux 4 saisons',
    ],
    accent: 'teal',
    x: 238,
    y: 256,
  },
  {
    id: 'rouen',
    name: 'Rouen',
    subtitle: 'Middeleeuwse Hoofdstad van Normandië',
    driveTime: '50 min vanaf resort',
    distance: 'ca. 41 km',
    highlight: 'Historial Jeanne d’Arc, hoogste kathedraal van Frankrijk, Gros-Horloge & middeleeuwse vakwerkhuizen.',
    details: [
      'Bonus zo 27 dec: allerlaatste dag kerstmarkt Rouen Givrée!',
      'Di 29 dec: wandelronde 1,5 km + Les Fils à Maman / Crêperie',
      'Vergeet de Crit’Air-milieusticker op de rode Volvo V60 niet!',
    ],
    accent: 'terracotta',
    x: 168,
    y: 136,
  },
];

export const RESTAURANTS: RestaurantCardData[] = [
  {
    id: 'zondag-au-bureau',
    dayLabel: 'Zondag · 27 dec',
    mealLabel: 'Diner na de roadtrip',
    name: 'Au Bureau',
    location: 'Val-de-Reuil · 17 min',
    rating: '4,4★',
    accent: 'copper',
    dishes: 'Burgers, fish & chips, pasta, flammekueche & kindermenu’s',
    whyGreat: 'Zondag doorlopend open (11:30–23:00) — relaxte brasserie-pub na 5,5 uur rijden en de eerste plons.',
    alternatives: [
      {
        name: 'Le Moulin de Connelles (4,7★)',
        note: 'Plan B op slechts 150 m lopen van ons resort als niemand meer wil rijden',
      },
    ],
  },
  {
    id: 'maandag-comptoir-du-malt',
    dayLabel: 'Maandag · 28 dec',
    mealLabel: 'Diner na kasteel & jungle',
    name: 'Le Comptoir du Malt',
    location: 'Val-de-Reuil · 18 min',
    rating: '4,3★',
    accent: 'teal',
    lunchHighlight: {
      name: 'Lm La Brasserie',
      location: 'Les Andelys',
      rating: '4,7★',
      note: 'Sfeervolle brasserielunch na Kasteel Gaillard (ma 08:00–16:00)',
    },
    dishes: 'Gezellige gezinsbrasserie met ribs, burgers & kindermenu’s',
    whyGreat: 'Maandagavond open (18:00–22:30) — lekker uitgebreid eten na onze duik in het eigen zwembad.',
    alternatives: [
      {
        name: 'Le Moulin de Connelles (4,7★)',
        note: 'Op 150 m lopen van het resort als sfeervol alternatief dichtbij',
      },
      {
        name: 'Boulangerie aux 4 saisons',
        note: 'Ochtendtip in Val-de-Reuil voor warme verse croissants',
      },
    ],
  },
  {
    id: 'dinsdag-afsluiting',
    dayLabel: 'Dinsdag · 29 dec',
    mealLabel: 'Feestelijk afsluitingsdiner',
    name: 'Le Moulin de Connelles',
    location: 'Connelles · 150 m lopen',
    rating: '4,7★',
    accent: 'terracotta',
    lunchHighlight: {
      name: 'Les Fils à Maman',
      location: 'Rouen',
      rating: '4,5★',
      note: 'Comfort food & grote desserts (of brunch bij Café crème, 4,8★)',
    },
    dishes: 'Verfijnd Normandisch dineren direct aan de Seine — op 2 minuten wandelen',
    whyGreat: 'Heerlijk dichtbij na het zwemmen, óf kies op de avond zelf voor Thais of crêpes in Rouen!',
    alternatives: [
      {
        name: 'Le Sabaidee (4,7★ · Val-de-Reuil)',
        note: 'Uitstekend Thais restaurant op 18 min rijden na het zwemmen',
      },
      {
        name: 'La Régalière / Crêperie Rouennaise (4,7★)',
        note: 'Normandische crêpes in Rouen (17:30 of 19:00) + daarna avondduik tot 21:00',
      },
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
    title: 'Maandag-/dinsdagdiner reserveren',
    note: 'Le Comptoir du Malt / Le Moulin de Connelles / Crêperie Rouennaise (5 pers.)',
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
    title: 'Zwemspullen & slippers bovenin de tas',
    note: 'Voor de plons op dag 1 direct na het inchecken!',
  },
  {
    id: 'badlakens',
    group: 'gezin',
    title: 'Extra badlakens / badjassen',
    note: 'Lekker warm teruglopen van ons eigen verwarmde zwembad',
  },
  {
    id: 'winterkleding',
    group: 'gezin',
    title: 'Warme winterjassen, mutsen & fijne wandelschoenen',
    note: 'Voor de klim bij Kasteel Gaillard & het slenteren door Rouen',
  },
  {
    id: 'roadtrip',
    group: 'gezin',
    title: 'Roadtrip-entertainment & snacks',
    note: 'Voor de gezellige autorit in de rode Volvo V60',
  },
];
