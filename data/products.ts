import { Product } from './types';

export const products: Product[] = [
  {
    id: 'wp-a1-pro',
    slug: 'walkingpad-a1-pro',
    name: 'WalkingPad A1 Pro',
    brand: 'KingSmith WalkingPad',
    category: 'walking-pad',
    price: 449,
    image: '/images/walking-pad.jpg',
    tagline: 'La référence du tapis de marche pliable 180° ultra-silencieux pour le télétravail.',
    verdict:
      'Le WalkingPad A1 Pro reste le choix le plus équilibré pour travailler debout au quotidien. Son moteur brushless descend sous les 48 dB, son pliage breveté en deux divise son encombrement et le mode adaptatif par zones de pression fonctionne sans télécommande.',
    specs: {
      foldedHeightCm: 12.9,
      foldingType: 'pliable-180',
      beltLengthCm: 120,
      beltWidthCm: 41.5,
      maxSpeedKmh: 6,
      incline: 'aucune',
      maxWeightKg: 105,
      noiseLevelDb: 47,
      motorPowerHp: 1.25,
      weightKg: 28,
      unfoldedDimensionsCm: '143 × 54,7 × 12,9',
      foldedDimensionsCm: '82,2 × 54,7 × 12,9',
      remoteOrApp: 'Télécommande + App KS Fit + Mode adaptatif',
    },
    rating: {
      overall: 9.1,
      silence: 9.4,
      compactness: 9.5,
      comfort: 8.6,
      valueForMoney: 8.8,
    },
    pros: [
      'Pliage à 180° ultra-fin (12,9 cm) qui glisse sous n’importe quel canapé',
      'Moteur brushless très discret (47 dB) compatible appels visio',
      'Mode automatique par capteurs de pression sans sortir la télécommande',
    ],
    cons: [
      'Absence d’inclinaison même manuelle',
      'Poids max limité à 105 kg et bande un peu juste au-delà d’1,85 m',
    ],
    bestFor: 'Télétravail & appartements',
    offers: [
      {
        merchant: 'WalkingPad',
        price: 449,
        affiliateUrl: 'https://www.walkingpad.com/fr/products/walkingpad-a1-pro?ref=pasbureau',
        inStock: true,
        promoLabel: 'Livraison UE incluse',
      },
      {
        merchant: 'Amazon',
        price: 469,
        affiliateUrl: 'https://www.amazon.fr/s?k=WalkingPad+A1+Pro&tag=pasbureau-21',
        inStock: true,
      },
      {
        merchant: 'Decathlon',
        price: 479,
        affiliateUrl: 'https://www.decathlon.fr/search?Ntt=WalkingPad+A1+Pro',
        inStock: true,
      },
    ],
  },
  {
    id: 'wp-z1',
    slug: 'walkingpad-z1',
    name: 'WalkingPad Z1',
    brand: 'KingSmith WalkingPad',
    category: 'walking-pad',
    price: 349,
    image: '/images/walking-pad.jpg',
    tagline: 'L’entrée de gamme pliable à 180° la plus légère et accessible de KingSmith.',
    verdict:
      'Avec ses 23 kg sur la balance et son tarif contenu sous les 350 €, le WalkingPad Z1 rend le pliage 180° accessible aux petits budgets. Moins sophistiqué que l’A1 Pro (pas de mode auto au pied), il reste silencieux et parfait pour 1 à 2 heures de marche quotidienne.',
    specs: {
      foldedHeightCm: 13.6,
      foldingType: 'pliable-180',
      beltLengthCm: 121,
      beltWidthCm: 40,
      maxSpeedKmh: 6,
      incline: 'aucune',
      maxWeightKg: 110,
      noiseLevelDb: 49,
      motorPowerHp: 1.0,
      weightKg: 23,
      unfoldedDimensionsCm: '142,5 × 56 × 10,6',
      foldedDimensionsCm: '81 × 56 × 13,6',
      remoteOrApp: 'Télécommande + App KS Fit',
    },
    rating: {
      overall: 8.6,
      silence: 8.8,
      compactness: 9.4,
      comfort: 8.0,
      valueForMoney: 9.1,
    },
    pros: [
      'Très léger (23 kg) et facile à déplacer seul après la journée',
      'Pliage en deux (13,6 cm de haut) pour un rangement sous lit ou placard',
      'Excellent rapport qualité/prix avec charge max portée à 110 kg',
    ],
    cons: [
      'Bande de marche de 40 cm un peu étroite pour les grandes foulées',
      'Pas de mode adaptatif par capteurs de pression',
    ],
    bestFor: 'Petits appartements',
    offers: [
      {
        merchant: 'WalkingPad',
        price: 349,
        affiliateUrl: 'https://www.walkingpad.com/fr/products/walkingpad-z1?ref=pasbureau',
        inStock: true,
        promoLabel: 'Meilleur prix',
      },
      {
        merchant: 'Amazon',
        price: 369,
        affiliateUrl: 'https://www.amazon.fr/s?k=WalkingPad+Z1&tag=pasbureau-21',
        inStock: true,
      },
    ],
  },
  {
    id: 'wp-r2',
    slug: 'walkingpad-r2',
    name: 'WalkingPad R2',
    brand: 'KingSmith WalkingPad',
    category: '2-en-1',
    price: 699,
    image: '/images/tapis-2en1.jpg',
    tagline: 'Le 2-en-1 premium pliable à 180° pour marcher sous le bureau et courir jusqu’à 12 km/h.',
    verdict:
      'Le WalkingPad R2 réussit le pari difficile de combiner un vrai tapis pliable en deux avec une vitesse de pointe à 12 km/h. Une fois la rampe rabattue, il passe en mode marche (6 km/h) sous un bureau assis-debout, puis se range verticalement contre un mur en 15 cm d’épaisseur.',
    specs: {
      foldedHeightCm: 15.0,
      foldingType: 'pliable-180',
      beltLengthCm: 120,
      beltWidthCm: 44,
      maxSpeedKmh: 12,
      incline: 'aucune',
      maxWeightKg: 110,
      noiseLevelDb: 54,
      motorPowerHp: 1.25,
      weightKg: 36,
      unfoldedDimensionsCm: '145,2 × 72 × 103,2',
      foldedDimensionsCm: '100 × 72 × 15',
      remoteOrApp: 'Télécommande + App KS Fit + Écran LED intégré',
    },
    rating: {
      overall: 8.9,
      silence: 8.3,
      compactness: 9.2,
      comfort: 8.9,
      valueForMoney: 8.2,
    },
    pros: [
      'Double usage réel : marche 6 km/h rampe pliée, course 12 km/h rampe levée',
      'Largeur de bande confortable (44 cm) avec bon amorti EVA',
      'Rangement vertical autonome contre un mur (15 cm d’épaisseur)',
    ],
    cons: [
      'Poids conséquent de 36 kg malgré les roulettes',
      'Tarif élevé et toujours aucune inclinaison proposée',
    ],
    bestFor: 'Marche + Jogging compact',
    offers: [
      {
        merchant: 'WalkingPad',
        price: 699,
        affiliateUrl: 'https://www.walkingpad.com/fr/products/walkingpad-r2?ref=pasbureau',
        inStock: true,
        promoLabel: 'Garantie 2 ans UE',
      },
      {
        merchant: 'Amazon',
        price: 729,
        affiliateUrl: 'https://www.amazon.fr/s?k=WalkingPad+R2&tag=pasbureau-21',
        inStock: true,
      },
      {
        merchant: 'FitnessBoutique',
        price: 749,
        affiliateUrl: 'https://www.fitnessboutique.fr/search?q=WalkingPad+R2',
        inStock: true,
      },
    ],
  },
  {
    id: 'domyos-w500b',
    slug: 'domyos-w500b',
    name: 'Domyos W500B',
    brand: 'Decathlon Domyos',
    category: 'walking-pad',
    price: 399,
    image: '/images/walking-pad-slim.jpg',
    tagline: 'Le tapis de marche Decathlon robuste avec SAV local et pièces détachées garanties 10 ans.',
    verdict:
      'Le Domyos W500B mise sur la fiabilité et la sérénité d’achat chez Decathlon. Sa bande de 125 × 43 cm offre un confort supérieur aux mini-tapis d’entrée de gamme et il supporte jusqu’à 130 kg. En contrepartie, son châssis plat rigide ne se plie pas en deux.',
    specs: {
      foldedHeightCm: 13.5,
      foldingType: 'plat-rigide',
      beltLengthCm: 125,
      beltWidthCm: 43,
      maxSpeedKmh: 8,
      incline: 'aucune',
      maxWeightKg: 130,
      noiseLevelDb: 51,
      motorPowerHp: 1.5,
      weightKg: 32,
      unfoldedDimensionsCm: '148 × 60 × 13,5',
      foldedDimensionsCm: '148 × 60 × 13,5',
      remoteOrApp: 'Télécommande + Bluetooth (Domyos E-Connected / Kinomap)',
    },
    rating: {
      overall: 8.8,
      silence: 8.5,
      compactness: 7.9,
      comfort: 9.1,
      valueForMoney: 9.2,
    },
    pros: [
      'Capacité de 130 kg et bande généreuse (125 × 43 cm) adaptée aux grands gabarits',
      'Vitesse jusqu’à 8 km/h et compatibilité Kinomap / E-Connected',
      'SAV Decathlon en magasin partout en France et pièces disponibles 10 ans',
    ],
    cons: [
      'Châssis rigide non pliable en deux (148 cm de long à glisser sous un lit)',
      'Un peu plus lourd (32 kg) à manipuler au quotidien',
    ],
    bestFor: 'Grands gabarits & SAV France',
    offers: [
      {
        merchant: 'Decathlon',
        price: 399,
        affiliateUrl: 'https://www.decathlon.fr/p/tapis-de-marche-w500b/_/R-p-341159',
        inStock: true,
        promoLabel: 'Retrait magasin gratuit',
      },
    ],
  },
  {
    id: 'urevo-2en1',
    slug: 'urevo-2-en-1',
    name: 'Urevo SpaceWalk 2-en-1',
    brand: 'Urevo',
    category: '2-en-1',
    price: 299,
    image: '/images/tapis-2en1-silver.jpg',
    tagline: 'Le 2-en-1 le plus vendu sur Amazon : moteur 2,25 CV et petit prix sous 300 €.',
    verdict:
      'L’Urevo 2-en-1 est difficile à battre sur le ratio performances/prix. Avec son moteur de 2,25 CV (pic), il passe de 6 km/h sous le bureau à 12 km/h pour un footing léger. Ses finitions sont plus plastiques qu’un WalkingPad R2, mais il coûte plus de deux fois moins cher.',
    specs: {
      foldedHeightCm: 13.8,
      foldingType: 'plat-rigide',
      beltLengthCm: 108,
      beltWidthCm: 42,
      maxSpeedKmh: 12,
      incline: 'aucune',
      maxWeightKg: 120,
      noiseLevelDb: 55,
      motorPowerHp: 2.25,
      weightKg: 27,
      unfoldedDimensionsCm: '136 × 66 × 106',
      foldedDimensionsCm: '136 × 66 × 13,8',
      remoteOrApp: 'Télécommande magnétique + Double écran LED',
    },
    rating: {
      overall: 8.4,
      silence: 7.9,
      compactness: 8.3,
      comfort: 8.0,
      valueForMoney: 9.4,
    },
    pros: [
      'Tarif très agressif sous les 300 € pour un vrai 2-en-1 jusqu’à 12 km/h',
      'Hauteur rampe rabattue de 13,8 cm permettant un rangement sous lit',
      'Moteur réactif de 2,25 CV supportant jusqu’à 120 kg',
    ],
    cons: [
      'Longueur de bande courte (108 cm) : à éviter pour courir si vous dépassez 1,78 m',
      'Bruit plus perceptible au-delà de 5 km/h (55 dB)',
    ],
    bestFor: 'Meilleur rapport qualité/prix 2-en-1',
    offers: [
      {
        merchant: 'Amazon',
        price: 299,
        affiliateUrl: 'https://www.amazon.fr/s?k=Urevo+tapis+2+en+1&tag=pasbureau-21',
        inStock: true,
        promoLabel: 'Livraison Prime',
      },
      {
        merchant: 'Decathlon',
        price: 319,
        affiliateUrl: 'https://www.decathlon.fr/search?Ntt=Urevo+2+en+1',
        inStock: true,
      },
    ],
  },
  {
    id: 'citysports-wp2',
    slug: 'citysports-wp2',
    name: 'Citysports WP2',
    brand: 'Citysports',
    category: 'walking-pad',
    price: 189,
    image: '/images/walking-pad-slim.jpg',
    tagline: 'Le tapis de marche sous bureau à moins de 200 € pour débuter sans se ruiner.',
    verdict:
      'Le Citysports WP2 est le modèle d’accès incontournable pour tester la marche au bureau avec un budget serré. Ultra-fin (12,5 cm) et léger, il fait le travail entre 2 et 4 km/h mais reste limité en longueur de bande et en amorti sur les très longues sessions.',
    specs: {
      foldedHeightCm: 12.5,
      foldingType: 'plat-rigide',
      beltLengthCm: 108,
      beltWidthCm: 40,
      maxSpeedKmh: 6,
      incline: 'aucune',
      maxWeightKg: 110,
      noiseLevelDb: 53,
      motorPowerHp: 1.0,
      weightKg: 22.5,
      unfoldedDimensionsCm: '134 × 59 × 12,5',
      foldedDimensionsCm: '134 × 59 × 12,5',
      remoteOrApp: 'Télécommande + Haut-parleur Bluetooth',
    },
    rating: {
      overall: 7.9,
      silence: 7.8,
      compactness: 8.7,
      comfort: 7.2,
      valueForMoney: 9.3,
    },
    pros: [
      'Prix plancher autour de 189 € régulièrement en promotion',
      'Ultra-fin (12,5 cm) et très léger (22,5 kg) à glisser sous un meuble',
      'Prêt à l’emploi dès la sortie du carton, zéro montage',
    ],
    cons: [
      'Amorti assez ferme et surface de marche réduite (108 × 40 cm)',
      'Moteur moins endurant : prévoir une pause après 60 à 90 minutes',
    ],
    bestFor: 'Budget serré',
    offers: [
      {
        merchant: 'Amazon',
        price: 189,
        affiliateUrl: 'https://www.amazon.fr/s?k=Citysports+WP2&tag=pasbureau-21',
        inStock: true,
        promoLabel: 'Sous 200 €',
      },
      {
        merchant: 'Decathlon',
        price: 209,
        affiliateUrl: 'https://www.decathlon.fr/search?Ntt=Citysports+WP2',
        inStock: true,
      },
    ],
  },
  {
    id: 'sperax-walking-pad',
    slug: 'sperax-walking-pad-incline',
    name: 'Sperax Walking Pad 3-en-1',
    brand: 'Sperax',
    category: 'walking-pad',
    price: 259,
    image: '/images/walking-pad-incline.jpg',
    tagline: 'Walking pad ultra-plat avec inclinaison manuelle et moteur silencieux 2,5 CV.',
    verdict:
      'Très populaire chez les télétravailleurs actifs, le Sperax se distingue des walking pads plats classiques par ses pieds d’inclinaison manuelle à 6 % qui boostent la dépense calorique sans augmenter la vitesse de marche.',
    specs: {
      foldedHeightCm: 11.8,
      foldingType: 'plat-rigide',
      beltLengthCm: 105,
      beltWidthCm: 40,
      maxSpeedKmh: 6.1,
      incline: 'manuelle',
      inclinePercent: 6,
      maxWeightKg: 140,
      noiseLevelDb: 46,
      motorPowerHp: 2.5,
      weightKg: 21,
      unfoldedDimensionsCm: '124 × 53 × 11,8',
      foldedDimensionsCm: '124 × 53 × 11,8',
      remoteOrApp: 'Télécommande + App Sperax Fitness',
    },
    rating: {
      overall: 8.5,
      silence: 9.2,
      compactness: 9.1,
      comfort: 7.8,
      valueForMoney: 9.2,
    },
    pros: [
      'Un des plus fins (11,8 cm) et silencieux (46 dB) de sa catégorie',
      'Inclinaison manuelle jusqu’à 6 % rare sur un walking pad sous 260 €',
      'Charge maximale annoncée élevée (140 kg) dans un format de 21 kg',
    ],
    cons: [
      'Bande de marche courte (105 cm) adaptée surtout aux tailles sous 1,80 m',
      'Inclinaison à régler manuellement avant la séance',
    ],
    bestFor: 'Silence + Inclinaison petit prix',
    offers: [
      {
        merchant: 'Amazon',
        price: 259,
        affiliateUrl: 'https://www.amazon.fr/s?k=Sperax+Walking+Pad&tag=pasbureau-21',
        inStock: true,
        promoLabel: 'Best-seller',
      },
    ],
  },
  {
    id: 'sportstech-swalk',
    slug: 'sportstech-swalk',
    name: 'Sportstech sWalk',
    brand: 'Sportstech',
    category: 'walking-pad',
    price: 379,
    image: '/images/walking-pad-slim.jpg',
    tagline: 'Design allemand soigné, bande extra-large et amorti 4 couches pour les longues sessions.',
    verdict:
      'Le Sportstech sWalk est conçu pour ceux qui marchent 3 à 4 heures par jour au bureau. Son système d’amorti actif et ses bandes LED latérales qui changent de couleur selon la vitesse en font un appareil rassurant et agréable sous le pied.',
    specs: {
      foldedHeightCm: 13.0,
      foldingType: 'plat-rigide',
      beltLengthCm: 112,
      beltWidthCm: 43,
      maxSpeedKmh: 6,
      incline: 'aucune',
      maxWeightKg: 120,
      noiseLevelDb: 48,
      motorPowerHp: 1.5,
      weightKg: 26,
      unfoldedDimensionsCm: '132 × 57 × 13',
      foldedDimensionsCm: '132 × 57 × 13',
      remoteOrApp: 'Télécommande + App Sportstech Live',
    },
    rating: {
      overall: 8.7,
      silence: 9.0,
      compactness: 8.6,
      comfort: 9.0,
      valueForMoney: 8.4,
    },
    pros: [
      'Amorti multicouche très doux pour les genoux sur les sessions de 2h+',
      'Fonctionnement discret (48 dB) et finitions au-dessus de la moyenne',
      'Largeur de bande confortable (43 cm) et hauteur de seulement 13 cm',
    ],
    cons: [
      'Application Sportstech Live poussant vers un abonnement optionnel',
      'Pas d’inclinaison ni de pliage en deux',
    ],
    bestFor: 'Confort articulaire longue durée',
    offers: [
      {
        merchant: 'Amazon',
        price: 379,
        affiliateUrl: 'https://www.amazon.fr/s?k=Sportstech+sWalk&tag=pasbureau-21',
        inStock: true,
      },
      {
        merchant: 'FitnessBoutique',
        price: 399,
        affiliateUrl: 'https://www.fitnessboutique.fr/search?q=Sportstech+sWalk',
        inStock: true,
      },
    ],
  },
  {
    id: 'urevo-strol-2s-pro',
    slug: 'urevo-strol-2s-pro',
    name: 'Urevo Strol 2S Pro',
    brand: 'Urevo',
    category: '2-en-1',
    price: 429,
    image: '/images/tapis-2en1-silver.jpg',
    tagline: 'L’un des rares tapis 2-en-1 compacts dotés d’une vraie inclinaison motorisée à 9 %.',
    verdict:
      'Si vous cherchez à brûler davantage de calories sans courir, l’Urevo Strol 2S Pro coche une case quasi unique : une inclinaison motorisée jusqu’à 9 % pilotable en marchant, dans un format 2-en-1 capable de monter à 12 km/h.',
    specs: {
      foldedHeightCm: 16.5,
      foldingType: 'plat-rigide',
      beltLengthCm: 115,
      beltWidthCm: 42,
      maxSpeedKmh: 12,
      incline: 'motorisee',
      inclinePercent: 9,
      maxWeightKg: 120,
      noiseLevelDb: 52,
      motorPowerHp: 2.5,
      weightKg: 31,
      unfoldedDimensionsCm: '134 × 63 × 104',
      foldedDimensionsCm: '134 × 63 × 16,5',
      remoteOrApp: 'Télécommande + App UREVO + Écran console',
    },
    rating: {
      overall: 8.8,
      silence: 8.2,
      compactness: 8.0,
      comfort: 8.7,
      valueForMoney: 9.0,
    },
    pros: [
      'Inclinaison motorisée automatique jusqu’à 9 % réglable en pleine séance',
      'Polyvalence marche sous bureau (6 km/h) et course (12 km/h)',
      'Moteur 2,5 CV fluide même en côte à 9 %',
    ],
    cons: [
      'Hauteur pliée de 16,5 cm : vérifiez le dégagement sous votre canapé',
      'Surface de 115 cm un peu courte pour les sprints soutenus',
    ],
    bestFor: 'Marche inclinée & perte de poids',
    offers: [
      {
        merchant: 'Amazon',
        price: 429,
        affiliateUrl: 'https://www.amazon.fr/s?k=Urevo+Strol+2S+Pro&tag=pasbureau-21',
        inStock: true,
        promoLabel: 'Inclinaison auto 9 %',
      },
    ],
  },
  {
    id: 'domyos-run500',
    slug: 'domyos-run500',
    name: 'Domyos Run500',
    brand: 'Decathlon Domyos',
    category: 'tapis-de-course',
    price: 599,
    image: '/images/tapis-course.jpg',
    tagline: 'Le tapis de course compact Decathlon avec inclinaison motorisée 10 % et 16 km/h.',
    verdict:
      'Pour ceux qui privilégient la vraie course à pied tout en manquant d’espace, le Domyos Run500 offre une grande bande de 130 × 45 cm, une inclinaison motorisée jusqu’à 10 % et un pliage vertical rapide. Il ne passe pas sous un bureau, mais surclasse tous les walking pads en running.',
    specs: {
      foldedHeightCm: 28.0,
      foldingType: 'pliable-vertical',
      beltLengthCm: 130,
      beltWidthCm: 45,
      maxSpeedKmh: 16,
      incline: 'motorisee',
      inclinePercent: 10,
      maxWeightKg: 130,
      noiseLevelDb: 58,
      motorPowerHp: 2.0,
      weightKg: 54,
      unfoldedDimensionsCm: '163 × 76 × 125',
      foldedDimensionsCm: '163 × 76 × 28',
      remoteOrApp: 'Console tactile + Bluetooth (Kinomap / Zwift / E-Connected)',
    },
    rating: {
      overall: 9.0,
      silence: 7.6,
      compactness: 7.4,
      comfort: 9.5,
      valueForMoney: 9.1,
    },
    pros: [
      'Vraie surface de course (130 × 45 cm) et vitesse jusqu’à 16 km/h',
      'Inclinaison motorisée jusqu’à 10 % + compatibilité Zwift et Kinomap',
      'Garantie Decathlon fiable avec montage en moins de 15 minutes',
    ],
    cons: [
      'Non conçu pour passer sous un bureau assis-debout',
      'Lourd (54 kg) et épaisseur pliée de 28 cm à ranger contre un mur',
    ],
    bestFor: 'Vrai running compact',
    offers: [
      {
        merchant: 'Decathlon',
        price: 599,
        affiliateUrl: 'https://www.decathlon.fr/p/tapis-de-course-compact-run500/_/R-p-324041',
        inStock: true,
        promoLabel: 'Livraison 48h',
      },
      {
        merchant: 'FitnessBoutique',
        price: 629,
        affiliateUrl: 'https://www.fitnessboutique.fr/search?q=tapis+course+compact+inclinaison',
        inStock: true,
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getBestOffer(product: Product) {
  const inStockOffers = product.offers.filter((o) => o.inStock);
  const pool = inStockOffers.length > 0 ? inStockOffers : product.offers;
  return [...pool].sort((a, b) => a.price - b.price)[0];
}

export function getCategoryLabel(category: Product['category']): string {
  switch (category) {
    case 'walking-pad':
      return 'Walking Pad';
    case '2-en-1':
      return '2-en-1';
    case 'tapis-de-course':
      return 'Tapis de course';
  }
}

export function getFoldingLabel(folding: Product['specs']['foldingType']): string {
  switch (folding) {
    case 'pliable-180':
      return 'Pliable à 180°';
    case 'plat-rigide':
      return 'Plat rigide';
    case 'pliable-vertical':
      return 'Pliable vertical';
  }
}

export function getInclineLabel(incline: Product['specs']['incline'], percent?: number): string {
  if (incline === 'aucune') return 'Aucune';
  if (incline === 'manuelle') return percent ? `Manuelle (${percent} %)` : 'Manuelle';
  return percent ? `Motorisée (${percent} %)` : 'Motorisée';
}
