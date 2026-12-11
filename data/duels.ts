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
      { label: 'Niveau sonore', productAValue: '47 dB (brushless)', productBValue: '51 dB', winner: 'A', note: 'L’A1 Pro est nettement plus discret en appel visio.' },
      { label: 'Compacité & rangement', productAValue: 'Pliable 180° (82 × 55 × 12,9 cm)', productBValue: 'Plat rigide (148 × 60 × 13,5 cm)', winner: 'A', note: 'Deux fois moins long une fois plié pour l’A1 Pro.' },
      { label: 'Prix indicatif', productAValue: '449 €', productBValue: '399 €', winner: 'B', note: '50 € d’économie directe chez Decathlon.' },
      { label: 'Vitesse maximale', productAValue: '6 km/h', productBValue: '8 km/h', winner: 'B', note: 'Le W500B permet une marche très rapide voire un léger trot.' },
      { label: 'Surface de marche', productAValue: '120 × 41,5 cm', productBValue: '125 × 43 cm', winner: 'B', note: 'Plus de marge pour les grandes foulées sur le Domyos.' },
      { label: 'Poids max utilisateur', productAValue: '105 kg', productBValue: '130 kg', winner: 'B', note: 'Net avantage robustesse pour le W500B.' },
    ],
  },
  {
    slug: 'walkingpad-a1-pro-vs-walkingpad-z1',
    title: 'WalkingPad A1 Pro vs WalkingPad Z1',
    metaTitle: 'WalkingPad A1 Pro vs Z1 : Les 100 € d’écart sont-ils justifiés ? | PasBureau',
    metaDescription:
      'Faut-il acheter le WalkingPad A1 Pro (449 €) ou le WalkingPad Z1 (349 €) ? Bruit, mode adaptatif, poids, bande de marche et verdict.',
    productASlug: 'walkingpad-a1-pro',
    productBSlug: 'walkingpad-z1',
    intro:
      'Ces deux modèles KingSmith partagent le même pliage breveté à 180°, mais 100 € les séparent. Voici ce qui distingue vraiment le best-seller A1 Pro du Z1 plus récent et plus léger.',
    winnerSlug: 'walkingpad-a1-pro',
    verdictSummary:
      'Si vous marchez plus de 2 heures par jour en visioconférence, l’A1 Pro justifie ses 100 € supplémentaires par son moteur brushless légèrement plus silencieux (47 vs 49 dB), sa bande un peu plus large et surtout son mode automatique au pied. Pour un budget serré ou un besoin de légèreté (23 kg), le Z1 est remarquable.',
    chooseAIf: [
      'Vous voulez le mode adaptatif qui ajuste la vitesse sans sortir la télécommande',
      'Vous privilégiez le silence absolu (47 dB) et une finition supérieure',
      'Vous marchez intensément chaque jour (moteur 1,25 CV)',
    ],
    chooseBIf: [
      'Vous voulez économiser 100 € tout en gardant le pliage 180°',
      'Vous déplacez souvent votre tapis (23 kg seulement contre 28 kg)',
      'Vous pesez entre 100 et 110 kg (charge max 110 kg sur le Z1)',
    ],
    criteria: [
      { label: 'Prix indicatif', productAValue: '449 €', productBValue: '349 €', winner: 'B', note: '100 € d’économie immédiate sur le Z1.' },
      { label: 'Mode adaptatif auto', productAValue: 'Oui (capteurs pression)', productBValue: 'Non (télécommande / app)', winner: 'A', note: 'Confort unique sur l’A1 Pro au bureau.' },
      { label: 'Niveau sonore', productAValue: '47 dB', productBValue: '49 dB', winner: 'A', note: 'Légèrement plus feutré sur l’A1 Pro.' },
      { label: 'Poids de l’appareil', productAValue: '28 kg', productBValue: '23 kg', winner: 'B', note: '5 kg de moins à soulever pour le Z1.' },
      { label: 'Surface de marche', productAValue: '120 × 41,5 cm', productBValue: '121 × 40 cm', winner: 'A', note: '1,5 cm de largeur en plus, appréciable en télétravail.' },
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
      { label: 'Prix indicatif', productAValue: '699 €', productBValue: '299 €', winner: 'B', note: 'L’Urevo coûte plus de deux fois moins cher.' },
      { label: 'Compacité pliée', productAValue: 'Pliable 180° (100 cm) + debout', productBValue: 'Plat rigide (136 cm)', winner: 'A', note: 'Le R2 libère réellement l’espace au sol.' },
      { label: 'Surface de course', productAValue: '120 × 44 cm', productBValue: '108 × 42 cm', winner: 'A', note: '12 cm de longueur en plus : décisif au-delà de 9 km/h.' },
      { label: 'Vitesse maximale', productAValue: '12 km/h', productBValue: '12 km/h', winner: 'tie', note: 'Même vitesse de pointe sur les deux appareils.' },
      { label: 'Niveau sonore', productAValue: '54 dB', productBValue: '55 dB', winner: 'A', note: 'Légèrement mieux maîtrisé sur le R2.' },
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
      { label: 'Prix indicatif', productAValue: '349 €', productBValue: '189 €', winner: 'B', note: '160 € d’écart en faveur du Citysports.' },
      { label: 'Niveau sonore', productAValue: '49 dB', productBValue: '53 dB', winner: 'A', note: 'Moteur brushless plus doux sur le Z1.' },
      { label: 'Longueur de bande', productAValue: '121 cm', productBValue: '108 cm', winner: 'A', note: '13 cm de plus, nettement plus serein sans regarder ses pieds.' },
      { label: 'Pliage', productAValue: 'Pliable à 180° (81 cm)', productBValue: 'Plat rigide (134 cm)', winner: 'A', note: 'Le Z1 se range dans un espace beaucoup plus réduit.' },
    ],
  },
  {
    slug: 'walkingpad-r2-vs-domyos-run500',
    title: 'WalkingPad R2 vs Domyos Run500',
    metaTitle: 'WalkingPad R2 vs Domyos Run500 : 2-en-1 bureau ou vrai tapis de course ? | PasBureau',
    metaDescription:
      'Match à 600–700 € : WalkingPad R2 (pliable 180°, passe sous bureau) contre Decathlon Domyos Run500 (16 km/h, inclinaison 10 %). Lequel choisir ?',
    productASlug: 'walkingpad-r2',
    productBSlug: 'domyos-run500',
    intro:
      'Pour un budget similaire autour de 600 à 700 €, ces deux tapis compacts incarnent deux philosophies opposées : la polyvalence télétravail + jogging du WalkingPad R2 face aux vraies performances running du Domyos Run500.',
    winnerSlug: 'domyos-run500',
    verdictSummary:
      'Si vous ne comptez PAS marcher sous votre bureau, le Domyos Run500 écrase le R2 : 100 € moins cher, 16 km/h, inclinaison motorisée 10 %, grande bande de 130 × 45 cm et SAV Decathlon. Le WalkingPad R2 ne s’impose que si le double usage sous bureau assis-debout est indispensable.',
    chooseAIf: [
      'Vous voulez absolument marcher sous votre bureau la journée (rampe rabattue)',
      'Vous avez besoin d’un rangement ultra-fin (15 cm d’épaisseur contre 28 cm)',
    ],
    chooseBIf: [
      'Votre priorité est la vraie course à pied (16 km/h, fractionné, Zwift/Kinomap)',
      'Vous voulez une inclinaison motorisée jusqu’à 10 % pour 100 € de moins',
      'Vous cherchez le meilleur confort articulaire (130 × 45 cm)',
    ],
    criteria: [
      { label: 'Usage sous bureau', productAValue: 'Oui (rampe pliée, 6 km/h)', productBValue: 'Non (console fixe)', winner: 'A', note: 'Seul le R2 est compatible bureau assis-debout.' },
      { label: 'Vitesse & Inclinaison', productAValue: '12 km/h · 0 %', productBValue: '16 km/h · 10 % motorisée', winner: 'B', note: 'Un autre monde en running sur le Run500.' },
      { label: 'Surface de course', productAValue: '120 × 44 cm', productBValue: '130 × 45 cm', winner: 'B', note: '10 cm de longueur en plus pour courir libéré.' },
      { label: 'Prix indicatif', productAValue: '699 €', productBValue: '599 €', winner: 'B', note: '100 € d’économie sur le Decathlon.' },
      { label: 'Épaisseur pliée', productAValue: '15 cm', productBValue: '28 cm', winner: 'A', note: 'Le R2 reste presque deux fois plus fin.' },
    ],
  },
  {
    slug: 'sperax-vs-citysports-wp2',
    title: 'Sperax Walking Pad vs Citysports WP2',
    metaTitle: 'Sperax Walking Pad vs Citysports WP2 : Meilleur tapis pas cher ? | PasBureau',
    metaDescription:
      'Duel des best-sellers Amazon sous 260 € : Sperax (46 dB, inclinaison 6 %) contre Citysports WP2 (189 €). Notre verdict pour petit budget.',
    productASlug: 'sperax-walking-pad-incline',
    productBSlug: 'citysports-wp2',
    intro:
      'Ce sont les deux walking pads abordables les plus vendus sur Amazon France. Pour 70 € d’écart, le Sperax apporte un silence bluffant et une inclinaison manuelle.',
    winnerSlug: 'sperax-walking-pad-incline',
    verdictSummary:
      'Pour 70 € de plus, le Sperax surclasse nettement le Citysports WP2 : 7 dB plus silencieux (46 vs 53 dB), inclinaison manuelle 6 % et capacité de 140 kg. Le Citysports WP2 garde pour lui son prix plancher sous 190 €.',
    chooseAIf: [
      'Vous faites des appels visio et voulez un moteur sous 47 dB',
      'Vous voulez pouvoir marcher en pente (6 %) pour brûler plus de calories',
      'Vous voulez une capacité de charge supérieure (140 kg max)',
    ],
    chooseBIf: [
      'Votre budget est strictement plafonné sous les 200 €',
      'Vous cherchez un appareil d’appoint pour 30 à 45 minutes par jour',
    ],
    criteria: [
      { label: 'Niveau sonore', productAValue: '46 dB', productBValue: '53 dB', winner: 'A', note: 'Écart sonore très net en faveur du Sperax.' },
      { label: 'Inclinaison', productAValue: 'Manuelle (6 %)', productBValue: 'Aucune', winner: 'A', note: 'Un vrai plus pour varier l’intensité.' },
      { label: 'Prix indicatif', productAValue: '259 €', productBValue: '189 €', winner: 'B', note: '70 € moins cher pour le Citysports.' },
      { label: 'Épaisseur', productAValue: '11,8 cm', productBValue: '12,5 cm', winner: 'A', note: 'Deux modèles ultra-fins, avantage Sperax.' },
      { label: 'Poids max utilisateur', productAValue: '140 kg', productBValue: '110 kg', winner: 'A', note: 'Marge mécanique nettement supérieure sur le Sperax.' },
    ],
  },
  {
    slug: 'domyos-w500b-vs-sportstech-swalk',
    title: 'Domyos W500B vs Sportstech sWalk',
    metaTitle: 'Domyos W500B vs Sportstech sWalk : Confort & fiabilité à 380–400 € | PasBureau',
    metaDescription:
      'Comparatif à moins de 400 € : Decathlon Domyos W500B (130 kg, 8 km/h) face au Sportstech sWalk (48 dB, amorti 4 couches). Lequel acheter ?',
    productASlug: 'domyos-w500b',
    productBSlug: 'sportstech-swalk',
    intro:
      'À 20 € d’écart, le Domyos W500B et le Sportstech sWalk sont deux tapis plats rigides haut de gamme conçus pour les télétravailleurs exigeants. Le choix se joue entre silence/amorti et taille de bande/SAV.',
    winnerSlug: 'domyos-w500b',
    verdictSummary:
      'Le Domyos W500B l’emporte d’une courte tête grâce à sa bande plus longue de 13 cm (125 vs 112 cm), sa vitesse jusqu’à 8 km/h et le SAV Decathlon en magasin. Le Sportstech sWalk reste préférable si vous mesurez moins d’1,78 m et cherchez le silence (48 dB) avec un amorti très souple.',
    chooseAIf: [
      'Vous mesurez plus d’1,78 m (bande 125 cm très rassurante)',
      'Vous voulez la sérénité du SAV Decathlon et des pièces 10 ans',
      'Vous voulez pouvoir monter à 8 km/h',
    ],
    chooseBIf: [
      'Vous privilégiez un fonctionnement très feutré (48 dB)',
      'Vous cherchez un appareil plus léger (26 kg vs 32 kg) et plus compact (132 cm)',
    ],
    criteria: [
      { label: 'Surface de marche', productAValue: '125 × 43 cm', productBValue: '112 × 43 cm', winner: 'A', note: '13 cm de longueur en plus sur le Domyos.' },
      { label: 'Niveau sonore', productAValue: '51 dB', productBValue: '48 dB', winner: 'B', note: 'Le sWalk est plus discret en visio.' },
      { label: 'Vitesse maximale', productAValue: '8 km/h', productBValue: '6 km/h', winner: 'A', note: 'Plus de polyvalence sur le W500B.' },
      { label: 'Poids max / SAV', productAValue: '130 kg · SAV Decathlon', productBValue: '120 kg · SAV en ligne', winner: 'A', note: 'Avantage tranquillité en France pour Decathlon.' },
      { label: 'Prix indicatif', productAValue: '399 €', productBValue: '379 €', winner: 'B', note: '20 € d’écart en faveur du Sportstech.' },
    ],
  },
  {
    slug: 'urevo-strol-2s-pro-vs-walkingpad-r2',
    title: 'Urevo Strol 2S Pro vs WalkingPad R2',
    metaTitle: 'Urevo Strol 2S Pro vs WalkingPad R2 : Inclinaison 9 % ou pliage 180° ? | PasBureau',
    metaDescription:
      'Comparatif des tapis 2-en-1 : Urevo Strol 2S Pro (429 €, inclinaison motorisée 9 %) face au WalkingPad R2 (699 €, pliable 180°).',
    productASlug: 'urevo-strol-2s-pro',
    productBSlug: 'walkingpad-r2',
    intro:
      'Deux tapis 2-en-1 capables de monter à 12 km/h : l’Urevo Strol 2S Pro mise sur une rare inclinaison motorisée à 9 % pour 270 € de moins, tandis que le WalkingPad R2 offre le pliage en deux à 180°.',
    winnerSlug: 'urevo-strol-2s-pro',
    verdictSummary:
      'En rapport prestations/prix, l’Urevo Strol 2S Pro frappe très fort : inclinaison motorisée 9 %, moteur 2,5 CV et 270 € d’économie. Le WalkingPad R2 reste unique uniquement si vous devez impérativement le plier en deux (100 cm) et le ranger debout.',
    chooseAIf: [
      'Vous voulez une vraie inclinaison motorisée à 9 % pour brûler plus en marchant',
      'Vous voulez économiser 270 € sans sacrifier la polyvalence 2-en-1',
    ],
    chooseBIf: [
      'Vous avez besoin du pliage 180° et du rangement vertical contre un mur',
      'Vous courez souvent et voulez une bande plus large (44 cm) et longue (120 cm)',
    ],
    criteria: [
      { label: 'Inclinaison', productAValue: 'Motorisée (9 %)', productBValue: 'Aucune', winner: 'A', note: 'Gros avantage entraînement et dépense calorique.' },
      { label: 'Prix indicatif', productAValue: '429 €', productBValue: '699 €', winner: 'A', note: '270 € moins cher pour l’Urevo.' },
      { label: 'Pliage & Compacité', productAValue: 'Plat rigide (134 × 63 × 16,5 cm)', productBValue: 'Pliable 180° (100 × 72 × 15 cm)', winner: 'B', note: 'Le R2 est bien plus simple à ranger en studio.' },
      { label: 'Surface de bande', productAValue: '115 × 42 cm', productBValue: '120 × 44 cm', winner: 'B', note: 'Plus spacieux sur le R2 pour courir.' },
    ],
  },
  {
    slug: 'urevo-strol-2s-pro-vs-sperax',
    title: 'Urevo Strol 2S Pro vs Sperax Walking Pad',
    metaTitle: 'Urevo Strol 2S Pro vs Sperax : Quel tapis incliné choisir ? | PasBureau',
    metaDescription:
      'Inclinaison motorisée 9 % + 2-en-1 (Urevo Strol 2S Pro) contre inclinaison manuelle 6 % ultra-plate (Sperax). Comparatif complet.',
    productASlug: 'urevo-strol-2s-pro',
    productBSlug: 'sperax-walking-pad-incline',
    intro:
      'Si vous voulez marcher en pente pour accélérer vos résultats, ces deux modèles s’imposent dans deux budgets différents (259 € vs 429 €).',
    winnerSlug: 'urevo-strol-2s-pro',
    verdictSummary:
      'L’Urevo Strol 2S Pro est nettement plus complet (inclinaison motorisée 9 % pilotable en marchant, mode course 12 km/h, bande 115 cm). Le Sperax reste imbattable si vous cherchez avant tout un modèle ultra-plat (11,8 cm), très silencieux (46 dB) et sous 260 €.',
    chooseAIf: [
      'Vous voulez changer la pente en direct sans descendre du tapis (motorisé 9 %)',
      'Vous souhaitez aussi courir jusqu’à 12 km/h',
    ],
    chooseBIf: [
      'Vous voulez un silence maximal en visio (46 dB) et 11,8 cm d’épaisseur',
      'Votre budget tourne autour de 250 €',
    ],
    criteria: [
      { label: 'Type d’inclinaison', productAValue: 'Motorisée 9 %', productBValue: 'Manuelle 6 %', winner: 'A', note: 'Réglage en direct bien plus pratique sur l’Urevo.' },
      { label: 'Vitesse max', productAValue: '12 km/h (2-en-1)', productBValue: '6,1 km/h', winner: 'A', note: 'Le Strol 2S Pro permet aussi le jogging.' },
      { label: 'Silence & Épaisseur', productAValue: '52 dB · 16,5 cm', productBValue: '46 dB · 11,8 cm', winner: 'B', note: 'Le Sperax est beaucoup plus discret et fin.' },
      { label: 'Prix indicatif', productAValue: '429 €', productBValue: '259 €', winner: 'B', note: '170 € d’économie sur le Sperax.' },
    ],
  },
  {
    slug: 'domyos-w500b-vs-domyos-run500',
    title: 'Domyos W500B vs Domyos Run500',
    metaTitle: 'Decathlon Domyos W500B vs Run500 : Marche bureau ou course ? | PasBureau',
    metaDescription:
      'Duel 100 % Decathlon : le tapis de marche sous bureau W500B (399 €) face au tapis de course compact Run500 (599 €). Comment choisir ?',
    productASlug: 'domyos-w500b',
    productBSlug: 'domyos-run500',
    intro:
      'Vous voulez absolument acheter chez Decathlon pour le SAV et la garantie pièces 10 ans ? Voici la différence exacte entre le W500B et le Run500.',
    winnerSlug: 'domyos-w500b',
    verdictSummary:
      'Pour le télétravail sous un bureau assis-debout, seul le Domyos W500B (13,5 cm sans console haute) fonctionne. Pour de vraies séances de course à pied à la maison avec inclinaison motorisée 10 % et 16 km/h, choisissez le Domyos Run500.',
    chooseAIf: [
      'Vous voulez marcher sous un bureau assis-debout pendant vos journées de travail',
      'Vous voulez le glisser sous un lit (13,5 cm) pour 200 € de moins',
    ],
    chooseBIf: [
      'Vous cherchez un vrai tapis de course (16 km/h, inclinaison 10 %, Zwift)',
      'Vous n’avez pas besoin de le mettre sous un bureau',
    ],
    criteria: [
      { label: 'Compatible bureau debout', productAValue: 'Oui (13,5 cm)', productBValue: 'Non (console fixe)', winner: 'A', note: 'Critère décisif selon votre usage.' },
      { label: 'Vitesse & Inclinaison', productAValue: '8 km/h · 0 %', productBValue: '16 km/h · 10 % motorisée', winner: 'B', note: 'Le Run500 est un vrai appareil de running.' },
      { label: 'Bruit & Encombrement', productAValue: '51 dB · 32 kg', productBValue: '58 dB · 54 kg', winner: 'A', note: 'Le W500B est plus léger et discret.' },
      { label: 'Prix Decathlon', productAValue: '399 €', productBValue: '599 €', winner: 'A', note: '200 € de différence.' },
    ],
  },
  {
    slug: 'walkingpad-a1-pro-vs-walkingpad-c2',
    title: 'WalkingPad A1 Pro vs WalkingPad C2',
    metaTitle: 'WalkingPad A1 Pro vs C2 : Lequel choisir en 2026 ? | PasBureau',
    metaDescription:
      'Duel 100 % KingSmith : WalkingPad A1 Pro (449 €) contre WalkingPad C2 (499 €). Poids, largeur de bande, silence et design.',
    productASlug: 'walkingpad-a1-pro',
    productBSlug: 'walkingpad-c2',
    intro:
      'Ces deux walking pads pliables à 180° se ressemblent beaucoup, mais le C2 coûte 50 € de plus pour un format légèrement plus léger et coloré. Lequel offre le meilleur équilibre ?',
    winnerSlug: 'walkingpad-a1-pro',
    verdictSummary:
      'Le WalkingPad A1 Pro reste le choix le plus rationnel : 50 € moins cher, bande plus large (41,5 vs 40 cm), charge max supérieure (105 vs 100 kg) et moteur légèrement plus silencieux (47 dB). Le C2 ne s’impose que si vous voulez gagner 3 kg à porter et un look plus travaillé.',
    chooseAIf: [
      'Vous voulez le meilleur rapport confort/prix chez KingSmith (50 € de moins)',
      'Vous appréciez les 41,5 cm de largeur et les 47 dB en visio',
    ],
    chooseBIf: [
      'Vous privilégiez la légèreté (25 kg) et un design qui se fond dans le salon',
    ],
    criteria: [
      { label: 'Prix indicatif', productAValue: '449 €', productBValue: '499 €', winner: 'A', note: '50 € d’économie sur l’A1 Pro.' },
      { label: 'Largeur de bande', productAValue: '41,5 cm', productBValue: '40 cm', winner: 'A', note: 'Plus d’aisance sur l’A1 Pro.' },
      { label: 'Poids de l’appareil', productAValue: '28 kg', productBValue: '25 kg', winner: 'B', note: '3 kg plus facile à déplacer sur le C2.' },
      { label: 'Niveau sonore', productAValue: '47 dB', productBValue: '48 dB', winner: 'A', note: 'Deux champions du silence, léger avantage A1 Pro.' },
    ],
  },
  {
    slug: 'deerrun-q1-mini-vs-urevo-spacewalk-e4',
    title: 'DeerRun Q1 Mini vs Urevo SpaceWalk E4',
    metaTitle: 'DeerRun Q1 Mini vs Urevo E4 : Quel walking pad ultra-fin ? | PasBureau',
    metaDescription:
      'Comparatif des mini walking pads ultra-plats (11 cm) autour de 200 € : DeerRun Q1 Mini contre Urevo SpaceWalk E4.',
    productASlug: 'deerrun-q1-mini',
    productBSlug: 'urevo-spacewalk-e4',
    intro:
      'Deux poids plumes ultra-fins autour de 200 € conçus pour passer sous les canapés les plus bas. Voici comment trancher entre le viral DeerRun Q1 Mini et l’Urevo E4.',
    winnerSlug: 'urevo-spacewalk-e4',
    verdictSummary:
      'L’Urevo SpaceWalk E4 l’emporte d’une courte tête pour sa mise en route sans contrainte (pas d’application obligatoire comme PitPat sur DeerRun) et son fonctionnement légèrement plus discret (48 dB). Le DeerRun Q1 Mini reste un bon choix si vous le trouvez en promo sous 190 €.',
    chooseAIf: [
      'Vous voulez payer sous la barre des 200 € et aimez les défis sur l’app PitPat',
      'Vous avez besoin d’un châssis très court (115 cm)',
    ],
    chooseBIf: [
      'Vous voulez brancher et marcher immédiatement sans créer de compte sur une app',
      'Vous cherchez l’appareil le plus léger (18,5 kg) et discret (48 dB)',
    ],
    criteria: [
      { label: 'Épaisseur', productAValue: '11,0 cm', productBValue: '11,4 cm', winner: 'A', note: 'Les deux passent sous presque tous les canapés.' },
      { label: 'Poids', productAValue: '19 kg', productBValue: '18,5 kg', winner: 'B', note: 'Ultra-maniables tous les deux.' },
      { label: 'Simplicité d’usage', productAValue: 'App PitPat requise', productBValue: 'Télécommande directe', winner: 'B', note: 'Net avantage ergonomie pour Urevo.' },
      { label: 'Prix indicatif', productAValue: '199 €', productBValue: '219 €', winner: 'A', note: '20 € moins cher sur le DeerRun.' },
    ],
  },
  {
    slug: 'sperax-vs-merach-t12',
    title: 'Sperax Walking Pad vs Merach T12',
    metaTitle: 'Sperax vs Merach T12 : Meilleur walking pad incliné 6 % ? | PasBureau',
    metaDescription:
      'Duel des walking pads inclinés manuellement à 6 % sous 280 € : Sperax (46 dB) face au Merach T12 (bande 110 cm).',
    productASlug: 'sperax-walking-pad-incline',
    productBSlug: 'merach-t12',
    intro:
      'Vous voulez marcher en pente à 6 % sous votre bureau sans dépasser 280 € ? Le Sperax et le Merach T12 dominent ce créneau avec deux atouts différents.',
    winnerSlug: 'sperax-walking-pad-incline',
    verdictSummary:
      'Le Sperax garde un léger avantage grâce à son silence record (46 dB), sa finesse (11,8 cm) et son prix 20 € inférieur. En revanche, si vous mesurez entre 1,75 m et 1,82 m, les 5 cm de bande supplémentaires du Merach T12 (110 cm) font une vraie différence.',
    chooseAIf: [
      'Vous cherchez le moteur le plus silencieux possible (46 dB) et 11,8 cm d’épaisseur',
      'Vous mesurez moins d’1,76 m',
    ],
    chooseBIf: [
      'Vous voulez une bande plus longue (110 cm vs 105 cm) et une app gratuite complète',
    ],
    criteria: [
      { label: 'Niveau sonore', productAValue: '46 dB', productBValue: '48 dB', winner: 'A', note: 'Le Sperax est le plus silencieux du comparatif.' },
      { label: 'Longueur de bande', productAValue: '105 cm', productBValue: '110 cm', winner: 'B', note: '5 cm de marge bienvenus sur le Merach.' },
      { label: 'Inclinaison', productAValue: 'Manuelle 6 %', productBValue: 'Manuelle 6 %', winner: 'tie', note: 'Même pente efficace sur les deux modèles.' },
      { label: 'Prix indicatif', productAValue: '259 €', productBValue: '279 €', winner: 'A', note: '20 € d’économie sur le Sperax.' },
    ],
  },
  {
    slug: 'domyos-run100e-vs-domyos-run500',
    title: 'Domyos Run100E vs Domyos Run500',
    metaTitle: 'Decathlon Domyos Run100E vs Run500 : Faut-il ajouter 100 € ? | PasBureau',
    metaDescription:
      'Comparatif des tapis de course compacts Decathlon : Run100E (499 €) contre Run500 (599 €). Inclinaison 3 % vs 10 %, 14 vs 16 km/h et bande.',
    productASlug: 'domyos-run100e',
    productBSlug: 'domyos-run500',
    intro:
      '100 € séparent les deux tapis de course compacts phares de Decathlon. Voici si l’investissement supplémentaire vers le Run500 vaut le coup pour vos entraînements.',
    winnerSlug: 'domyos-run500',
    verdictSummary:
      'Pour 100 € de plus, le Domyos Run500 apporte une inclinaison motorisée à 10 % (contre seulement 3 % sur le Run100E), 10 cm de longueur de bande en plus (130 cm) et 16 km/h. Si vous courez régulièrement ou faites de la marche en côte, le Run500 est nettement supérieur.',
    chooseAIf: [
      'Votre budget est bloqué sous 500 € et vous courez sur le plat jusqu’à 12–13 km/h',
    ],
    chooseBIf: [
      'Vous voulez une vraie inclinaison motorisée (10 %), 130 cm de bande et 16 km/h',
    ],
    criteria: [
      { label: 'Inclinaison motorisée', productAValue: '3 % max', productBValue: '10 % max', winner: 'B', note: 'Écart majeur pour le cardio et la marche inclinée.' },
      { label: 'Surface de course', productAValue: '120 × 45 cm', productBValue: '130 × 45 cm', winner: 'B', note: '10 cm plus confortable pour les grandes foulées.' },
      { label: 'Vitesse maximale', productAValue: '14 km/h', productBValue: '16 km/h', winner: 'B', note: 'Mieux adapté au fractionné sur le Run500.' },
      { label: 'Prix Decathlon', productAValue: '499 €', productBValue: '599 €', winner: 'A', note: '100 € d’économie sur le Run100E.' },
    ],
  },
  {
    slug: 'urevo-2-en-1-vs-mobvoi-home-treadmill-pro',
    title: 'Urevo SpaceWalk 2-en-1 vs Mobvoi Home Treadmill Pro',
    metaTitle: 'Urevo 2-en-1 vs Mobvoi Pro : Quel 2-en-1 autour de 300 € ? | PasBureau',
    metaDescription:
      'Duel des tapis 2-en-1 abordables (12 km/h) : Urevo SpaceWalk 2-en-1 (299 €) contre Mobvoi Home Treadmill Pro (329 €).',
    productASlug: 'urevo-2-en-1',
    productBSlug: 'mobvoi-home-treadmill-pro',
    intro:
      'Deux tapis 2-en-1 autour de 300 € capables de monter à 12 km/h. L’Urevo mise sur une bande plus longue et un poids plus léger, Mobvoi sur l’écosystème montres connectées.',
    winnerSlug: 'urevo-2-en-1',
    verdictSummary:
      'L’Urevo SpaceWalk 2-en-1 reste plus équilibré : 30 € moins cher, 7 kg plus léger (27 vs 34 kg) et une bande plus longue de 6 cm (108 vs 102 cm). Le Mobvoi Pro n’a l’avantage que si vous tenez à la synchronisation native avec votre montre Wear OS / Apple Watch.',
    chooseAIf: [
      'Vous voulez le plus léger (27 kg), le moins cher (299 €) et 6 cm de bande en plus',
    ],
    chooseBIf: [
      'Vous utilisez une montre Wear OS ou Apple Watch et voulez une synchro directe',
    ],
    criteria: [
      { label: 'Longueur de bande', productAValue: '108 × 42 cm', productBValue: '102 × 42 cm', winner: 'A', note: '6 cm de confort en plus sur l’Urevo.' },
      { label: 'Poids', productAValue: '27 kg', productBValue: '34 kg', winner: 'A', note: 'Plus facile à déplacer pour l’Urevo.' },
      { label: 'Connectivité montre', productAValue: 'Basique', productBValue: 'Wear OS / Apple Watch', winner: 'B', note: 'Point fort unique de Mobvoi.' },
      { label: 'Prix indicatif', productAValue: '299 €', productBValue: '329 €', winner: 'A', note: '30 € de moins sur l’Urevo.' },
    ],
  },
  {
    slug: 'walkingpad-r2-vs-walkingpad-x21',
    title: 'WalkingPad R2 vs WalkingPad X21',
    metaTitle: 'WalkingPad R2 vs X21 : Quel tapis pliable 180° haut de gamme ? | PasBureau',
    metaDescription:
      'Comparatif des deux fleurons pliables 180° KingSmith : WalkingPad R2 (699 €) face au WalkingPad X21 (899 €).',
    productASlug: 'walkingpad-r2',
    productBSlug: 'walkingpad-x21',
    intro:
      'Le R2 et le X21 représentent le haut de gamme pliable 180° de KingSmith jusqu’à 12 km/h. Faut-il dépenser 200 € de plus pour le X21 ?',
    winnerSlug: 'walkingpad-r2',
    verdictSummary:
      'Pour un télétravailleur qui veut marcher sous son bureau ET courir le soir, le WalkingPad R2 est bien meilleur car sa rampe se rabat à plat (6 km/h sous bureau) pour 200 € de moins. Le X21 est un pur tapis de course design (bande 46 cm, écran OLED, NFC) qui ne passe pas sous un bureau.',
    chooseAIf: [
      'Vous voulez le vrai double usage marche sous bureau + course pour 200 € de moins',
      'Vous cherchez une épaisseur pliée plus fine (15 cm vs 22,6 cm)',
    ],
    chooseBIf: [
      'Vous ne marchez pas sous un bureau et voulez la bande la plus large (46 cm) + écran OLED',
    ],
    criteria: [
      { label: 'Usage sous bureau', productAValue: 'Oui (rampe rabattue)', productBValue: 'Non', winner: 'A', note: 'Le R2 est un vrai 2-en-1.' },
      { label: 'Largeur de bande', productAValue: '44 cm', productBValue: '46 cm', winner: 'B', note: 'Confort royal en course sur le X21.' },
      { label: 'Épaisseur pliée', productAValue: '15 cm', productBValue: '22,6 cm', winner: 'A', note: 'Le R2 est plus fin contre un mur.' },
      { label: 'Prix indicatif', productAValue: '699 €', productBValue: '899 €', winner: 'A', note: '200 € d’écart en faveur du R2.' },
    ],
  },
  {
    slug: 'walkingpad-z3-hybrid-vs-walkingpad-a1-pro',
    title: 'WalkingPad Z3 Hybrid+ vs WalkingPad A1 Pro',
    metaTitle: 'WalkingPad Z3 Hybrid+ vs A1 Pro : Faut-il choisir la nouveauté 2026 ? | PasBureau',
    metaDescription:
      'Duel KingSmith 2026 : WalkingPad Z3 Hybrid+ (549 €, 10 km/h) face au best-seller WalkingPad A1 Pro (449 €, 47 dB).',
    productASlug: 'walkingpad-z3-hybrid',
    productBSlug: 'walkingpad-a1-pro',
    intro:
      'Le nouveau WalkingPad Z3 Hybrid+ ajoute une rampe et monte à 10 km/h pour 100 € de plus que l’A1 Pro. Voici lequel correspond le mieux à votre usage.',
    winnerSlug: 'walkingpad-a1-pro',
    verdictSummary:
      'Si vous achetez votre tapis uniquement pour marcher sous un bureau assis-debout, l’A1 Pro reste 100 € moins cher, plus fin (12,9 cm) et légèrement plus silencieux (47 dB). En revanche, si vous voulez aussi trottiner à 8–10 km/h le soir, le Z3 Hybrid+ est le meilleur 2-en-1 pliable de 2026.',
    chooseAIf: [
      'Vous voulez marcher sous le bureau ET faire du jogging léger jusqu’à 10 km/h',
      'Vous appréciez la sécurité d’une rampe rabattable sans payer les 699 € du R2',
    ],
    chooseBIf: [
      'Vous ne comptez jamais courir et voulez le silence maximal (47 dB) + 100 € d’économie',
      'Vous avez besoin d’une épaisseur sous 13 cm pour passer sous un canapé',
    ],
    criteria: [
      { label: 'Vitesse maximale', productAValue: '10 km/h (2-en-1)', productBValue: '6 km/h (marche)', winner: 'A', note: 'Le Z3 Hybrid+ ouvre le jogging léger.' },
      { label: 'Niveau sonore', productAValue: '49 dB', productBValue: '47 dB', winner: 'B', note: 'L’A1 Pro reste la référence en visioconférence.' },
      { label: 'Épaisseur pliée', productAValue: '14,5 cm', productBValue: '12,9 cm', winner: 'B', note: 'L’A1 Pro glisse sous plus de canapés.' },
      { label: 'Prix indicatif', productAValue: '549 €', productBValue: '449 €', winner: 'B', note: '100 € moins cher sur l’A1 Pro.' },
    ],
  },
  {
    slug: 'flexispot-motionx-vs-walkingpad-a1-pro',
    title: 'FlexiSpot MotionX vs WalkingPad A1 Pro',
    metaTitle: 'FlexiSpot MotionX vs WalkingPad A1 Pro : Meilleur tapis de bureau 2026 ? | PasBureau',
    metaDescription:
      'Match des rois du télétravail : FlexiSpot MotionX (369 €, 46 dB, dès 0,5 km/h) contre WalkingPad A1 Pro (449 €, pliable 180°).',
    productASlug: 'flexispot-motionx-gp01',
    productBSlug: 'walkingpad-a1-pro',
    intro:
      'Deux des meilleurs tapis dédiés au bureau assis-debout en 2026 : d’un côté le silence et la progressivité dès 0,5 km/h de FlexiSpot, de l’autre le pliage en deux à 180° de KingSmith.',
    winnerSlug: 'walkingpad-a1-pro',
    verdictSummary:
      'Match extrêmement serré ! Si vous laissez le tapis à plat sous votre bureau ou sous un lit, le FlexiSpot MotionX est une pépite : 80 € moins cher, 46 dB, 120 kg max et démarrage dès 0,5 km/h. Si vous devez le plier en deux chaque soir pour libérer le salon, l’A1 Pro garde l’avantage.',
    chooseAIf: [
      'Vous travaillez souvent au clavier et voulez un démarrage doux dès 0,5 km/h',
      'Vous voulez économiser 80 € avec 120 kg de charge max et 46 dB',
    ],
    chooseBIf: [
      'Vous avez besoin du pliage à 180° (82 cm) pour le ranger dans un placard',
      'Vous mesurez plus d’1,80 m (bande 120 cm vs 115 cm)',
    ],
    criteria: [
      { label: 'Niveau sonore', productAValue: '46 dB', productBValue: '47 dB', winner: 'A', note: 'Silence exceptionnel sur les deux, micro-avantage FlexiSpot.' },
      { label: 'Pliage', productAValue: 'Plat rigide (131 cm)', productBValue: 'Pliable 180° (82 cm)', winner: 'B', note: 'Gros avantage rangement pour l’A1 Pro.' },
      { label: 'Prix indicatif', productAValue: '369 €', productBValue: '449 €', winner: 'A', note: '80 € d’économie sur le FlexiSpot.' },
      { label: 'Poids max utilisateur', productAValue: '120 kg', productBValue: '105 kg', winner: 'A', note: 'Plus de marge mécanique sur le MotionX.' },
    ],
  },
  {
    slug: 'urevo-cyberpad-vs-urevo-strol-2s-pro',
    title: 'Urevo CyberPad vs Urevo Strol 2S Pro',
    metaTitle: 'Urevo CyberPad (14 %) vs Strol 2S Pro (9 %) : Quel tapis incliné ? | PasBureau',
    metaDescription:
      'Duel des meilleurs tapis inclinés motorisés Urevo : CyberPad (349 €, 14 %, 48 dB) face au Strol 2S Pro (429 €, 2-en-1 12 km/h).',
    productASlug: 'urevo-cyberpad',
    productBSlug: 'urevo-strol-2s-pro',
    intro:
      'Deux tapis compacts à inclinaison motorisée signés Urevo : le CyberPad grimpe jusqu’à 14 % sous un bureau, tandis que le Strol 2S Pro s’arrête à 9 % mais ajoute une rampe pour courir à 12 km/h.',
    winnerSlug: 'urevo-cyberpad',
    verdictSummary:
      'Pour 80 € de moins, l’Urevo CyberPad est plus silencieux (48 vs 52 dB), plus léger (26 vs 31 kg) et grimpe jusqu’à 14 % : c’est le meilleur choix si vous marchez en côte. Choisissez le Strol 2S Pro uniquement si vous voulez aussi courir jusqu’à 12 km/h.',
    chooseAIf: [
      'Vous voulez la pente la plus forte (14 %) dans un format silencieux sous bureau',
      'Vous voulez économiser 80 € et 5 kg sur la balance',
    ],
    chooseBIf: [
      'Vous voulez aussi faire du jogging jusqu’à 12 km/h avec rampe de sécurité',
    ],
    criteria: [
      { label: 'Inclinaison motorisée', productAValue: '14 % max', productBValue: '9 % max', winner: 'A', note: 'Le CyberPad est la référence marche inclinée 2026.' },
      { label: 'Vitesse maximale', productAValue: '6,4 km/h', productBValue: '12 km/h (2-en-1)', winner: 'B', note: 'Seul le Strol 2S Pro permet de courir.' },
      { label: 'Niveau sonore', productAValue: '48 dB', productBValue: '52 dB', winner: 'A', note: 'Nettement plus discret sur le CyberPad.' },
      { label: 'Prix indicatif', productAValue: '349 €', productBValue: '429 €', winner: 'A', note: '80 € moins cher sur le CyberPad.' },
    ],
  },
  {
    slug: 'domyos-w500b-vs-domyos-w900b',
    title: 'Domyos W500B vs Domyos W900B',
    metaTitle: 'Decathlon Domyos W500B vs W900B : Quel tapis de marche choisir ? | PasBureau',
    metaDescription:
      'Comparatif 100 % Decathlon : Domyos W500B (399 €, sous bureau 13,5 cm) face au Domyos W900B (549 €, inclinaison motorisée 10 %, 10 km/h).',
    productASlug: 'domyos-w500b',
    productBSlug: 'domyos-w900b',
    intro:
      'Chez Decathlon, le W500B et le W900B partagent la charge de 130 kg et le SAV 10 ans, mais répondent à deux besoins distincts : télétravail discret vs marche sportive inclinée.',
    winnerSlug: 'domyos-w500b',
    verdictSummary:
      'Pour marcher sous un bureau assis-debout et ranger le tapis sous un lit (13,5 cm), seul le W500B convient, pour 150 € de moins. Le W900B est en revanche bien supérieur pour de la marche sportive intense grâce à son inclinaison motorisée à 10 % et sa bande de 130 × 45 cm.',
    chooseAIf: [
      'Vous voulez un tapis sous bureau facile à glisser sous un lit (13,5 cm) sous 400 €',
    ],
    chooseBIf: [
      'Vous privilégiez la marche sportive avec pente motorisée 10 % et grande bande 130 × 45 cm',
    ],
    criteria: [
      { label: 'Usage sous bureau', productAValue: 'Oui (13,5 cm)', productBValue: 'Non (console / 22 cm)', winner: 'A', note: 'Critère décisif pour le télétravail.' },
      { label: 'Inclinaison motorisée', productAValue: 'Aucune', productBValue: '10 % motorisée', winner: 'B', note: 'Gros plus cardio sur le W900B.' },
      { label: 'Vitesse & Bande', productAValue: '8 km/h · 125×43 cm', productBValue: '10 km/h · 130×45 cm', winner: 'B', note: 'Plus spacieux et rapide sur le W900B.' },
      { label: 'Prix Decathlon', productAValue: '399 €', productBValue: '549 €', winner: 'A', note: '150 € d’écart.' },
    ],
  },
];

export function getDuelBySlug(slug: string): ProductDuel | undefined {
  return duels.find((d) => d.slug === slug);
}
