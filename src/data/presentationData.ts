export interface SlideMeta {
  id: number;
  slug: string;
  shortTitle: string;
  subtitle: string;
  theme: 'dark' | 'light';
  dayBadge?: string;
  thumbnail: string;
  thumbnailSource: 'ai' | 'real-photo' | 'real-painting';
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
  accent: 'copper' | 'teal' | 'terracotta' | 'slate';
  x: number; // SVG 0..760
  y: number; // SVG 0..410
  isBase?: boolean;
}

export interface ConnellesPhoto {
  id: string;
  title: string;
  caption: string;
  src: string;
  filename: string;
}

export interface MonetMood {
  id: string;
  emoji: string;
  frenchTitle: string;
  dutchLabel: string;
  year: string;
  museum: string;
  colors: string;
  description: string;
  image: string;
  glowColor: string;
  swatch: string[];
}

export interface DiningDayCard {
  id: string;
  dayLabel: string;
  subtitle: string;
  accent: 'copper' | 'teal' | 'terracotta';
  confirmedRestaurant: {
    name: string;
    time: string;
    location: string;
    desc: string;
  };
  extraStops: {
    time: string;
    label: string;
    name: string;
    note: string;
  }[];
}

export interface ChecklistItem {
  id: string;
  group: 'ouders' | 'gezin';
  title: string;
  note: string;
  defaultChecked?: boolean;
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

export const CONNELLES_REAL_PHOTOS: ConnellesPhoto[] = [
  {
    id: 'buitenkant',
    title: 'Het landhuis aan het water',
    caption: 'Karma Manoir des Deux Amants · De vakwerkgevel en houten brug in Connelles',
    src: './images/connelles/buitenkant.jpg',
    filename: 'buitenkant.jpg',
  },
  {
    id: 'zwembad',
    title: 'Eigen verwarmd binnenzwembad',
    caption: 'Elke dag gratis zwemmen (09:00–21:00) met uitzicht op het groen',
    src: './images/connelles/zwembad.jpg',
    filename: 'zwembad.jpg',
  },
  {
    id: 'appartement',
    title: 'Ruim 2-slaapkamerappartement',
    caption: 'De woon- en eetkamer waar we met z’n vijven heerlijk kunnen bijkomen',
    src: './images/connelles/appartement.jpg',
    filename: 'appartement.jpg',
  },
  {
    id: 'slaapkamer',
    title: 'Slaapkamer van het appartement',
    caption: 'Comfortabele bedden voor een fijne nachtrust na elke uitstap',
    src: './images/connelles/slaapkamer.jpg',
    filename: 'slaapkamer.jpg',
  },
];

export const MONET_MOODS: MonetMood[] = [
  {
    id: 'temps-gris',
    emoji: '☁️',
    frenchTitle: 'Temps gris',
    dutchLabel: 'Bewolkte decemberdag',
    year: '1894 · W1345',
    museum: 'Musée des Beaux-Arts de Rouen',
    colors: 'Koel grijs, zacht blauw & oker',
    description:
      'Zacht winters wolkendek over het gotische kalksteen — het echte doek hangt in het gratis Musée des Beaux-Arts in Rouen zelf!',
    image: './images/monet/temps-gris.jpg',
    glowColor: 'rgba(112, 134, 168, 0.34)',
    swatch: ['#7E8FA8', '#52627C', '#B6B9BE', '#9B8974'],
  },
  {
    id: 'effet-du-matin',
    emoji: '🌅',
    frenchTitle: 'Effet du matin',
    dutchLabel: 'Vroege ochtend',
    year: '1894 · W1348',
    museum: 'Musée d’Orsay / Museum of Fine Arts',
    colors: 'Mistig lila, koel blauw & zacht roze in de schaduwen',
    description:
      'De ochtendnevel hangt nog tussen de torens terwijl het eerste zachte licht de gevel in blauw en pastelroze laat oplichten.',
    image: './images/monet/effet-du-matin.jpg',
    glowColor: 'rgba(116, 139, 194, 0.36)',
    swatch: ['#5976B0', '#9AA9CE', '#E2D2C7', '#D6B6B0'],
  },
  {
    id: 'plein-soleil',
    emoji: '☀️',
    frenchTitle: 'Plein soleil',
    dutchLabel: 'Volle middagzon',
    year: '1894 · W1325',
    museum: 'Musée d’Orsay / National Gallery / Met',
    colors: 'Stralend wit, warm goudgeel & diepblauw in de stenen nissen',
    description:
      'In het felle middaglicht straalt het kalksteen als puur goud en ivoor, terwijl de diepe portalen tintelen van kobaltblauw.',
    image: './images/monet/plein-soleil.jpg',
    glowColor: 'rgba(214, 174, 108, 0.38)',
    swatch: ['#E8D6B5', '#C8A878', '#7385AA', '#8D7356'],
  },
  {
    id: 'soleil-couchant',
    emoji: '🌇',
    frenchTitle: 'Soleil couchant',
    dutchLabel: 'Zonsondergang',
    year: '1892–1894 · W1326',
    museum: 'Pushkin Museum / Serie Cathédrale de Rouen',
    colors: 'Vurig oranje, koperrood & dieppaars op het stenen kantwerk',
    description:
      'Als de zon laag zakt, verandert de hele gevel in gloeiend koper, oranje en warm violet voordat de schemering valt.',
    image: './images/monet/soleil-couchant.jpg',
    glowColor: 'rgba(214, 118, 66, 0.38)',
    swatch: ['#DF8F4B', '#C9663D', '#7689B4', '#6E607A'],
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
    thumbnailSource: 'ai',
  },
  {
    id: 2,
    slug: 'cijfers',
    shortTitle: 'Ons tripje in cijfers',
    subtitle: '4 dagen · 544 km · Elke dag zwemmen · 0× koken',
    theme: 'light',
    dayBadge: 'OVERZICHT',
    thumbnail: './images/normandy-roadtrip.jpg',
    thumbnailSource: 'ai',
  },
  {
    id: 3,
    slug: 'uitvalsbasis',
    shortTitle: 'Club Wyndham Normandy',
    subtitle: 'Echte foto’s van ons verblijf in Connelles',
    theme: 'light',
    dayBadge: 'RESORT',
    thumbnail: './images/connelles/buitenkant.jpg',
    thumbnailSource: 'real-photo',
  },
  {
    id: 4,
    slug: 'kaart',
    shortTitle: 'Interactieve Regiokaart',
    subtitle: '7 klikbare stops langs de Seine',
    theme: 'light',
    dayBadge: 'KAART',
    thumbnail: './images/chateau-gaillard.jpg',
    thumbnailSource: 'ai',
  },
  {
    id: 5,
    slug: 'vier-dagen',
    shortTitle: 'Het grote 4-dagenplan',
    subtitle: 'Definitieve planning & bevestigde etentjes',
    theme: 'light',
    dayBadge: 'PLANNING',
    thumbnail: './images/rouen-medieval.jpg',
    thumbnailSource: 'ai',
  },
  {
    id: 6,
    slug: 'dag-1',
    shortTitle: 'Dag 1 · Zo 27 dec',
    subtitle: 'Roadtrip, eerste duik & Auberge Les Canisses',
    theme: 'light',
    dayBadge: 'DAG 1',
    thumbnail: './images/normandy-roadtrip.jpg',
    thumbnailSource: 'ai',
  },
  {
    id: 7,
    slug: 'dag-2',
    shortTitle: 'Dag 2 · Ma 28 dec',
    subtitle: 'Kasteel Gaillard, Biotropica & BIG BEEF',
    theme: 'light',
    dayBadge: 'DAG 2',
    thumbnail: './images/chateau-gaillard.jpg',
    thumbnailSource: 'ai',
  },
  {
    id: 8,
    slug: 'dag-3',
    shortTitle: 'Dag 3 · Di 29 dec',
    subtitle: 'Kathedraal, Le Boom Boom & Oud Rouen',
    theme: 'light',
    dayBadge: 'DAG 3',
    thumbnail: './images/rouen-medieval.jpg',
    thumbnailSource: 'ai',
  },
  {
    id: 9,
    slug: 'monet',
    shortTitle: 'Claude Monet & de 30 Kathedralen',
    subtitle: 'Interactieve lichtschakelaar voor op het plein',
    theme: 'light',
    dayBadge: 'MONET',
    thumbnail: './images/monet/plein-soleil.jpg',
    thumbnailSource: 'real-painting',
  },
  {
    id: 10,
    slug: 'dag-4',
    shortTitle: 'Dag 4 · Wo 30 dec',
    subtitle: 'Ochtendduik, uitchecken & op tijd thuis',
    theme: 'light',
    dayBadge: 'DAG 4',
    thumbnail: './images/connelles/zwembad.jpg',
    thumbnailSource: 'real-photo',
  },
  {
    id: 11,
    slug: 'eetgids',
    shortTitle: 'De "0× Koken"-Eetgids',
    subtitle: '3 bevestigde reserveringen + favoriete adresjes',
    theme: 'light',
    dayBadge: 'CULINAIR',
    thumbnail: './images/normandy-dining.jpg',
    thumbnailSource: 'ai',
  },
  {
    id: 12,
    slug: 'checklist',
    shortTitle: 'Inpak- & Regelchecklist',
    subtitle: 'Reserveringen al afgevinkt · Klaar voor vertrek',
    theme: 'light',
    dayBadge: 'CHECKLIST',
    thumbnail: './images/connelles/appartement.jpg',
    thumbnailSource: 'real-photo',
  },
  {
    id: 13,
    slug: 'afsluiting',
    shortTitle: 'Op naar een heerlijke jaarafsluiting!',
    subtitle: 'Hilversum → Normandië · Tot snel',
    theme: 'dark',
    dayBadge: 'FINALE',
    thumbnail: './images/outro-seine-night.jpg',
    thumbnailSource: 'ai',
  },
];

export const MAP_LOCATIONS: MapLocation[] = [
  {
    id: 'hilversum',
    name: 'Hilversum',
    subtitle: 'Start & Finish · Onze roadtrip',
    driveTime: 'ca. 5u 35m rijtijd',
    distance: '544 km via A29',
    highlight: 'Vertrek op zondag 27 december om 08:30 met twee relaxte stops & lunch onderweg.',
    details: [
      'Heenreis via Antwerpen, Gent, Lille & Amiens (A29)',
      'Aankomst rond 15:30–16:00 bij ons verblijf aan de Seine',
      'Terugreis op woensdag 30 dec (10:00–17:30): op tijd thuis!',
    ],
    accent: 'slate',
    x: 656,
    y: 62,
  },
  {
    id: 'connelles',
    name: 'Connelles',
    subtitle: 'Club Wyndham Normandy · Thuisbasis',
    driveTime: '0 min · Direct aan de Seine',
    distance: 'Karma Manoir des Deux Amants',
    highlight: 'Onze groene thuisbasis met ruim 2-slaapkamerappartement, eigen verwarmd binnenzwembad & bubbelbad.',
    details: [
      '40B Route d’Amfreville-Sous-les-Monts',
      'Eigen binnenzwembad & bubbelbad elke dag open 09:00–21:00',
      'Games Room, gratis parkeren & optionele ontbijtservice',
    ],
    accent: 'copper',
    x: 368,
    y: 256,
    isBase: true,
  },
  {
    id: 'saint-pierre',
    name: 'Saint-Pierre-la-Garenne',
    subtitle: 'Auberge Les Canisses · Haardvuur-diner',
    driveTime: '33 min vanaf resort',
    distance: 'Zondagavond 19:00 · Bevestigd',
    highlight: 'Knus restaurant direct aan de Seine met gerechten gegrild op het open haardvuur.',
    details: [
      'Zondag 27 december om 19:00 — gereserveerd voor 5 personen',
      'Sfeervol tafelen bij het open haardvuur op avond 1',
      'Prachtige ligging pal aan de oevers van de Seine',
    ],
    accent: 'terracotta',
    x: 562,
    y: 342,
  },
  {
    id: 'les-andelys',
    name: 'Les Andelys',
    subtitle: 'Kasteel Gaillard & Le Fournil du Bord de Seine',
    driveTime: '29 min vanaf resort',
    distance: 'Maandagochtend',
    highlight: 'Kasteel Gaillard hoog 90 meter boven de Seine & verse broodjes bij Le Fournil du Bord de Seine.',
    details: [
      '09:30–12:15: Gratis buitenburcht & panoramisch uitzichtpunt',
      '12:15–13:15: Stokbrood, warme quiches & patisserie (open tot 13:30!)',
      'Daarna 45 min doorrijden naar de warme kas van Biotropica',
    ],
    accent: 'copper',
    x: 518,
    y: 258,
  },
  {
    id: 'val-de-reuil',
    name: 'Val-de-Reuil',
    subtitle: 'Biotropica Animal Gardens',
    driveTime: '23 min vanaf resort',
    distance: 'Maandagmiddag',
    highlight: 'Opwarmen in de tropische kas tussen krokodillen, luiaards, aapjes en kleurrijke lori’s.',
    details: [
      'Maandag 13:45–16:30 (open 10:00–17:30, kassa tot 16:00)',
      'Buitenpark met pinguïns en rode panda’s',
      'Geen vooraf boeken verplicht (kassa of biotropica.fr · parkeren € 6)',
    ],
    accent: 'teal',
    x: 266,
    y: 298,
  },
  {
    id: 'grand-quevilly',
    name: 'Le Grand-Quevilly',
    subtitle: 'BIG BEEF ROUEN · Cédric’s burgeravond',
    driveTime: '38 min vanaf resort',
    distance: 'Maandagavond 19:00 · Bevestigd',
    highlight: 'Dé burgeravond voor Cédric: ambachtelijke slagersburgers, verse friet & top-steaks voor de rest.',
    details: [
      'Maandag 28 december om 19:00 — gereserveerd voor 5 personen',
      'Eerst een uurtje zwemmen op ons eigen complex (17:00–18:00)',
      'Daarna op pad voor burgers & steaks',
    ],
    accent: 'terracotta',
    x: 118,
    y: 224,
  },
  {
    id: 'rouen',
    name: 'Rouen',
    subtitle: 'Artefact, Kathedraal & Monet, Le Boom Boom, Gros-Horloge & Dame Cakes',
    driveTime: '50 min vanaf resort',
    distance: 'Dinsdag 29 dec (en evt. zo-bonus)',
    highlight: 'Knus & historisch Rouen: koffie bij Artefact, Monet-lichtcheck bij de kathedraal, lunch bij Le Boom Boom en taart bij Dame Cakes.',
    details: [
      'Zondagbonus: kerstmarkt Rouen Givrée + gratis Musée des Beaux-Arts (Monet!)',
      'Dinsdag 12:00: Lunch bij Le Boom Boom (gereserveerd)',
      'Vergeet de Crit’Air-milieusticker niet!',
    ],
    accent: 'copper',
    x: 174,
    y: 126,
  },
];

export const DINING_DAYS: DiningDayCard[] = [
  {
    id: 'zondag-canisses',
    dayLabel: 'Zondag · 27 dec',
    subtitle: 'Eerste avond aan de Seine',
    accent: 'copper',
    confirmedRestaurant: {
      name: 'Auberge Les Canisses',
      time: '19:00 Diner',
      location: 'Saint-Pierre-la-Garenne · 33 min',
      desc: 'Knus restaurant direct aan de Seine met gerechten gegrild op het open haardvuur.',
    },
    extraStops: [
      {
        time: 'Onderweg',
        label: 'LUNCHSTOP',
        name: 'Relaxte roadtrip-lunch',
        note: 'Twee gezellige pauzes onderweg vanuit Hilversum richting Normandië.',
      },
      {
        time: 'Zo-bonus',
        label: 'OPTIONEEL',
        name: 'Kerstmarkt Rouen Givrée',
        note: 'Allerlaatste dag (11:00–20:00) + gratis Musée des Beaux-Arts (10:00–18:00).',
      },
    ],
  },
  {
    id: 'maandag-big-beef',
    dayLabel: 'Maandag · 28 dec',
    subtitle: 'Kasteel, jungle & burgers',
    accent: 'teal',
    confirmedRestaurant: {
      name: 'BIG BEEF ROUEN',
      time: '19:00 Diner',
      location: 'Le Grand-Quevilly · 38 min',
      desc: 'Dé burger- en steakavond voor Cédric! Ambachtelijke slagersburgers, verse friet & top-steaks.',
    },
    extraStops: [
      {
        time: '12:15',
        label: 'LUNCH (VÓÓR 13:30!)',
        name: 'Le Fournil du Bord de Seine',
        note: 'Les Andelys · Vers Frans stokbrood, belegde broodjes, warme quiches & patisserie.',
      },
      {
        time: '08:30',
        label: 'ONTBIJT',
        name: 'Resort-tray of Franse bakker',
        note: 'Ontbijttray (€ 7,50 p.p.) of verse croissants halen voor vertrek.',
      },
    ],
  },
  {
    id: 'dinsdag-boom-boom',
    dayLabel: 'Dinsdag · 29 dec',
    subtitle: 'Culinaire dag in Rouen',
    accent: 'terracotta',
    confirmedRestaurant: {
      name: 'Le Boom Boom',
      time: '12:00 Lunch',
      location: 'Rouen · Centrum',
      desc: 'Warme, knusse bistro met top bistro-gerechten en een heerlijk kindermenu.',
    },
    extraStops: [
      {
        time: '09:40',
        label: 'KOFFIE & GEBAK',
        name: 'Artefact',
        note: 'Le Fooding-favoriet op 2 min lopen van de kathedraal · topkoffie, smoothies & gebak.',
      },
      {
        time: '16:00',
        label: 'SALON DE THÉ / AFSLUITER',
        name: 'Dame Cakes (+ opt. La Régalière)',
        note: 'Bloemrijke salon de thé met huisgemaakte taart & warme chocomel (optioneel crêpes bij La Régalière).',
      },
    ],
  },
];

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'res-zondag',
    group: 'ouders',
    title: 'Zondagavond gereserveerd: Auberge Les Canisses',
    note: '19:00 voor 5 personen · Direct aan de Seine met open haardvuur',
    defaultChecked: true,
  },
  {
    id: 'res-maandag',
    group: 'ouders',
    title: 'Maandagavond gereserveerd: BIG BEEF ROUEN',
    note: '19:00 voor 5 personen · Cédric’s burger- en steakavond',
    defaultChecked: true,
  },
  {
    id: 'res-dinsdag',
    group: 'ouders',
    title: 'Dinsdaglunch gereserveerd: Le Boom Boom',
    note: '12:00 voor 5 personen · Knusse bistro in centrum Rouen',
    defaultChecked: true,
  },
  {
    id: 'critair',
    group: 'ouders',
    title: "Crit'Air milieusticker aanvragen/printen",
    note: 'Verplicht op de voorruit voor de milieuzone in Rouen!',
  },
  {
    id: 'tickets-ter-plaatse',
    group: 'ouders',
    title: 'Ter plaatse / optioneel: Biotropica & Historial',
    note: 'Geen vooraf boeken verplicht — tickets aan de kassa (of biotropica.fr)',
  },
  {
    id: 'zwemspullen',
    group: 'gezin',
    title: 'Zwemspullen & slippers bovenin de tas',
    note: 'Voor de eerste plons op dag 1 direct na het inchecken!',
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
    note: 'Voor Kasteel Gaillard & de wandelronde door middeleeuws Rouen',
  },
  {
    id: 'roadtrip',
    group: 'gezin',
    title: 'Roadtrip-entertainment & snacks',
    note: 'Voor onderweg tijdens onze gezellige rit naar Normandië',
  },
];
