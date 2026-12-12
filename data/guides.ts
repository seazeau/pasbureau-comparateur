import { BuyingGuide } from './types';

export const guides: BuyingGuide[] = [
  {
    slug: 'choisir-tapis-de-marche-sous-bureau',
    title: 'Comment choisir son tapis de marche sous bureau en 2026 ?',
    metaTitle: 'Guide d’achat : Choisir un tapis de marche sous bureau | QuelTapis',
    metaDescription:
      'Taille de bande, bruit en décibels, moteur brushless, hauteur pliée et poids max : les 5 critères chiffrés pour éviter les erreurs d’achat.',
    excerpt:
      'Les 5 critères techniques qui comptent vraiment (et les arguments marketing à ignorer) avant d’acheter un walking pad.',
    readingTimeMin: 5,
    updatedAt: '2026-12-01',
    categoryLabel: 'Guide d’achat',
    sections: [
      {
        heading: '1. La taille de la bande selon votre taille',
        paragraphs: [
          'C’est l’erreur numéro 1 : acheter un mini-tapis de 100 à 105 cm de long quand on mesure plus d’1,78 m. En marchant devant un écran, votre regard est fixé sur le moniteur, pas sur vos pieds. Une bande trop courte oblige à raccourcir sa foulée en permanence.',
          'Sous 1,75 m, une bande de 105 à 115 cm suffit largement. Entre 1,75 m et 1,85 m, visez au moins 120 cm de long et 41 cm de large. Au-delà d’1,85 m, privilégiez 125 cm minimum (comme le Domyos W500B).',
        ],
        tip: 'Vérifiez toujours les dimensions utiles de la bande de marche, et non la longueur extérieure du châssis.',
      },
      {
        heading: '2. Le bruit réel en télétravail (et pour les voisins)',
        paragraphs: [
          'Un walking pad utilisé à 2,5 km/h doit rester sous les 50 dB pour ne pas perturber vos visioconférences. Les moteurs brushless (sans balais) sont plus silencieux et chauffent moins sur les longues sessions.',
          'N’oubliez pas le sol : sur du parquet flottant, glissez impérativement un tapis amortissant en caoutchouc de 6 à 10 mm pour couper les vibrations transmises aux voisins du dessous.',
        ],
      },
      {
        heading: '3. Marge sur le poids maximal utilisateur',
        paragraphs: [
          'La capacité annoncée par les fabricants est une limite mécanique maximale, pas une charge de confort continu. Pour préserver le moteur et la planche, gardez idéalement 15 à 20 kg de marge entre votre poids et le maximum indiqué.',
        ],
      },
    ],
  },
  {
    slug: 'bureau-assis-debout-et-walking-pad',
    title: 'Installer un walking pad sous un bureau assis-debout : les mesures clés',
    metaTitle: 'Bureau assis-debout + Walking Pad : Guide d’installation | QuelTapis',
    metaDescription:
      'Hauteur minimale du bureau, largeur entre les pieds, gestion des câbles et ergonomie écran : tout vérifier avant de commander.',
    excerpt:
      'Hauteur de plateau, largeur utile entre les pieds et posture idéale pour marcher 2 heures par jour sans douleur cervicale.',
    readingTimeMin: 4,
    updatedAt: '2026-11-20',
    categoryLabel: 'Ergonomie',
    sections: [
      {
        heading: '1. Calculez la hauteur maximale de votre bureau',
        paragraphs: [
          'Un walking pad vous surélève de 10 à 14 cm par rapport au sol. Si vous mesurez 1,80 m, vos coudes debout au sol se situent autour de 112 cm : sur le tapis, votre bureau devra donc monter à 124–126 cm pour garder les avant-bras à 90°.',
          'Vérifiez que votre bureau assis-debout atteint au moins 120 cm (125 cm si vous dépassez 1,80 m) avant d’acheter.',
        ],
        tip: 'Mesurez la largeur libre entre les deux pieds de votre bureau : il faut au moins 65 cm pour loger confortablement un walking pad et ses bords latéraux.',
      },
      {
        heading: '2. Quelle vitesse choisir pour taper au clavier ?',
        paragraphs: [
          'Pour rédiger des e-mails ou coder avec précision, la zone optimale se situe entre 1,8 et 2,5 km/h. Entre 2,8 et 3,5 km/h, la marche reste fluide pour lire, suivre une présentation ou passer des appels audio.',
        ],
      },
    ],
  },
  {
    slug: 'entretien-lubrification-walking-pad',
    title: 'Entretien et lubrification : faire durer son tapis de marche 5 ans',
    metaTitle: 'Entretien & Lubrification Walking Pad : Guide Pratique | QuelTapis',
    metaDescription:
      'Quand lubrifier la bande, comment la recentrer et quelle huile silicone utiliser pour éviter la surchauffe moteur de votre tapis de marche.',
    excerpt:
      'Les 3 gestes simples (5 minutes par mois) pour garder un moteur silencieux et éviter l’usure prématurée de la bande.',
    readingTimeMin: 3,
    updatedAt: '2026-11-10',
    categoryLabel: 'Entretien',
    sections: [
      {
        heading: '1. Lubrifier toutes les 25 à 30 heures de marche',
        paragraphs: [
          'Un tapis sec force sur le moteur, consomme plus et fait plus de bruit. Utilisez exclusivement de l’huile 100 % silicone pour tapis de course (jamais de WD-40). Appliquez un fin filet sous chaque côté de la bande puis faites tourner le tapis à 3 km/h pendant 3 minutes.',
        ],
      },
      {
        heading: '2. Recentrer une bande qui dévie',
        paragraphs: [
          'Si la bande frotte à gauche ou à droite, tournez d’un quart de tour seulement la vis arrière du côté où la bande se déporte (clé Allen fournie), puis laissez tourner 1 minute à 4 km/h pour vérifier l’alignement.',
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): BuyingGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
