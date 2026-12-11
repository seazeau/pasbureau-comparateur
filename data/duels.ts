import { ProductDuel } from './types';

export const duels: ProductDuel[] = [
  {
    slug: 'walkingpad-a1-pro-vs-domyos-w500b',
    title: 'WalkingPad A1 Pro vs Domyos W500B',
    metaTitle: 'WalkingPad A1 Pro vs Domyos W500B : Lequel choisir ? | PasBureau',
    metaDescription:
      'Comparatif détaillé WalkingPad A1 Pro contre Decathlon Domyos W500B : bruit, compacité, taille de bande, prix et SAV. Notre verdict clair pour trancher.',
    productASlug: 'walkingpad-a1-pro',
    productBSlug: 'domyos-w500b',
    intro:
      'C’est le duel le plus fréquent chez les télétravailleurs français : d’un côté le pionnier pliable à 180° ultra-silencieux (WalkingPad A1 Pro), de l’autre la valeur sûre de Decathlon au châssis rigide mais plus grand et moins cher (Domyos W500B).',
    winnerSlug: 'walkingpad-a1-pro',
    verdictSummary:
      'Le WalkingPad A1 Pro l’emporte de peu grâce à son silence remarquable (47 dB) et son pliage en deux qui change vraiment la vie en appartement. En revanche, si vous pesez plus de 100 kg, mesurez plus d’1,85 m ou voulez le SAV Decathlon en magasin à 50 € de moins, le Domyos W500B est un achat plus rationnel.',
    chooseAIf: [
      'Vous manquez de place et voulez le plier en deux (82 cm) derrière un meuble',
      'Vous enchaînez les réunions visio et voulez le moteur le plus silencieux (47 dB)',
      'Vous aimez le mode adaptatif qui ajuste la vitesse automatiquement à votre pas',
    ],
    chooseBIf: [
      'Vous mesurez plus d’1,82 m ou pesez entre 100 et 130 kg',
      'Vous voulez un tarif sous 400 € avec SAV Decathlon et pièces garanties 10 ans',
      'Vous avez déjà un espace sous un lit de 150 cm pour le ranger à plat',
    ],
    criteria: [
      {
        label: 'Niveau sonore',
        productAValue: '47 dB (brushless)',
        productBValue: '51 dB',
        winner: 'A',
        note: 'L’A1 Pro est nettement plus discret en appel visio.',
      },
      {
        label: 'Compacité & rangement',
        productAValue: 'Pliable 180° (82 × 55 × 12,9 cm)',
        productBValue: 'Plat rigide (148 × 60 × 13,5 cm)',
        winner: 'A',
        note: 'Deux fois moins long une fois plié pour l’A1 Pro.',
      },
      {
        label: 'Prix indicatif',
        productAValue: '449 €',
        productBValue: '399 €',
        winner: 'B',
        note: '50 € d’économie directe chez Decathlon.',
      },
      {
        label: 'Vitesse maximale',
        productAValue: '6 km/h',
        productBValue: '8 km/h',
        winner: 'B',
        note: 'Le W500B permet une marche très rapide voire un léger trot.',
      },
      {
        label: 'Surface de marche',
        productAValue: '120 × 41,5 cm',
        productBValue: '125 × 43 cm',
        winner: 'B',
        note: 'Plus de marge pour les grandes foulées sur le Domyos.',
      },
      {
        label: 'Poids max utilisateur',
        productAValue: '105 kg',
        productBValue: '130 kg',
        winner: 'B',
        note: 'Net avantage robustesse pour le W500B.',
      },
    ],
  },
  {
    slug: 'walkingpad-r2-vs-urevo-2-en-1',
    title: 'WalkingPad R2 vs Urevo SpaceWalk 2-en-1',
    metaTitle: 'WalkingPad R2 vs Urevo 2-en-1 : Faut-il payer le double ? | PasBureau',
    metaDescription:
      'Match des tapis 2-en-1 : WalkingPad R2 (699 €) face à l’Urevo SpaceWalk 2-en-1 (299 €). Compacité, confort de course et rapport qualité/prix.',
    productASlug: 'walkingpad-r2',
    productBSlug: 'urevo-2-en-1',
    intro:
      'Ces deux tapis 2-en-1 montent à 12 km/h et passent sous un bureau une fois la rampe pliée, mais 400 € les séparent. Voici ce que vous gagnez réellement en optant pour le WalkingPad R2.',
    winnerSlug: 'walkingpad-r2',
    verdictSummary:
      'Le WalkingPad R2 domine sur le confort de course (120 × 44 cm) et la compacité (pliable 180° et rangement vertical). L’Urevo 2-en-1 reste toutefois imbattable si votre budget est bloqué sous les 300 € et que vous mesurez moins d’1,78 m.',
    chooseAIf: [
      'Vous comptez courir 2 à 3 fois par semaine avec une vraie bande de 120 × 44 cm',
      'Vous voulez le plier en deux et le ranger debout contre un mur (15 cm)',
      'Vous privilégiez la finition aluminium et la durabilité sur plusieurs années',
    ],
    chooseBIf: [
      'Votre budget maximum est de 300 €',
      'Vous courez occasionnellement et utilisez surtout le mode marche sous bureau',
      'Vous mesurez moins d’1,78 m (bande de 108 cm)',
    ],
    criteria: [
      {
        label: 'Prix indicatif',
        productAValue: '699 €',
        productBValue: '299 €',
        winner: 'B',
        note: 'L’Urevo coûte plus de deux fois moins cher.',
      },
      {
        label: 'Compacité pliée',
        productAValue: 'Pliable 180° (100 cm) + debout',
        productBValue: 'Plat rigide (136 cm)',
        winner: 'A',
        note: 'Le R2 libère réellement l’espace au sol.',
      },
      {
        label: 'Surface de course',
        productAValue: '120 × 44 cm',
        productBValue: '108 × 42 cm',
        winner: 'A',
        note: '12 cm de longueur en plus : décisif au-delà de 9 km/h.',
      },
      {
        label: 'Vitesse maximale',
        productAValue: '12 km/h',
        productBValue: '12 km/h',
        winner: 'tie',
        note: 'Même vitesse de pointe sur les deux appareils.',
      },
      {
        label: 'Niveau sonore',
        productAValue: '54 dB',
        productBValue: '55 dB',
        winner: 'A',
        note: 'Légèrement mieux maîtrisé sur le R2.',
      },
    ],
  },
  {
    slug: 'walkingpad-z1-vs-citysports-wp2',
    title: 'WalkingPad Z1 vs Citysports WP2',
    metaTitle: 'WalkingPad Z1 vs Citysports WP2 : Quel tapis abordable ? | PasBureau',
    metaDescription:
      'Comparatif entre le WalkingPad Z1 pliable à 180° et le Citysports WP2 à moins de 200 €. Bruit, pliage, bande de marche et fiabilité.',
    productASlug: 'walkingpad-z1',
    productBSlug: 'citysports-wp2',
    intro:
      'Vous hésitez entre le tapis le moins cher du marché (Citysports WP2 à 189 €) et l’entrée de gamme pliable de KingSmith (WalkingPad Z1 à 349 €) ? Voici l’écart réel à l’usage.',
    winnerSlug: 'walkingpad-z1',
    verdictSummary:
      'Si vous comptez marcher chaque jour en télétravail, les 160 € supplémentaires du WalkingPad Z1 sont vite rentabilisés par sa bande plus longue (121 cm), son silence (49 dB) et son pliage en deux. Le Citysports WP2 reste pertinent pour un usage occasionnel ou un premier test à petit budget.',
    chooseAIf: [
      'Vous voulez marcher plus d’une heure par jour dans le calme (49 dB)',
      'Vous avez besoin du pliage à 180° pour le ranger dans un placard',
      'Vous mesurez plus d’1,75 m (bande de 121 cm vs 108 cm)',
    ],
    chooseBIf: [
      'Vous voulez dépenser moins de 200 € pour découvrir la marche au bureau',
      'Vous cherchez un appareil ultra-fin (12,5 cm) à laisser sous un lit',
    ],
    criteria: [
      {
        label: 'Prix indicatif',
        productAValue: '349 €',
        productBValue: '189 €',
        winner: 'B',
        note: '160 € d’écart en faveur du Citysports.',
      },
      {
        label: 'Niveau sonore',
        productAValue: '49 dB',
        productBValue: '53 dB',
        winner: 'A',
        note: 'Moteur brushless plus doux sur le Z1.',
      },
      {
        label: 'Longueur de bande',
        productAValue: '121 cm',
        productBValue: '108 cm',
        winner: 'A',
        note: '13 cm de plus, nettement plus serein sans regarder ses pieds.',
      },
      {
        label: 'Pliage',
        productAValue: 'Pliable à 180° (81 cm)',
        productBValue: 'Plat rigide (134 cm)',
        winner: 'A',
        note: 'Le Z1 se range dans un espace beaucoup plus réduit.',
      },
    ],
  },
];

export function getDuelBySlug(slug: string): ProductDuel | undefined {
  return duels.find((d) => d.slug === slug);
}
