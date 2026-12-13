import { BuyingGuide } from './types';

export const guides: BuyingGuide[] = [
  {
    slug: 'quel-tapis-de-marche-choisir',
    title: 'Quel tapis de marche choisir en 2026 ? Le guide complet par profil',
    metaTitle: 'Quel tapis de marche choisir en 2026 ? Guide complet & Comparatif | QuelTapis',
    metaDescription:
      'Quel tapis de marche choisir selon votre taille, votre appartement et votre budget ? Tous les critères chiffrés (dB, bande, pliage 180°, inclinaison) + nos 6 choix par profil.',
    excerpt:
      'La méthode pas-à-pas pour choisir le bon tapis de marche (walking pad, 2-en-1 ou compact) sans erreur de taille, de bruit ni de budget.',
    readingTimeMin: 8,
    updatedAt: '2026-12-13',
    categoryLabel: 'Guide Pilier 2026',
    sections: [
      {
        heading: '1. Définir votre vrai usage : walking pad, 2-en-1 ou tapis de course compact ?',
        paragraphs: [
          'Avant de comparer les fiches techniques, posez-vous une seule question : allez-vous uniquement marcher sous un bureau assis-debout, ou aussi courir ? Le marché français se divise en trois familles bien distinctes.',
          'Le walking pad pur (sans rampe, 11 à 14 cm d’épaisseur, vitesse max 6 à 8 km/h) est pensé pour marcher 1 à 4 heures par jour en travaillant, puis disparaître sous un canapé. Le tapis 2-en-1 ajoute une rampe rabattable : abaissée, il passe sous le bureau (6 km/h) ; relevée, vous trottinez jusqu’à 10–12 km/h. Enfin, le tapis de course compact pliable (14 à 16 km/h, console fixe) vise le vrai running et ne passe pas sous un bureau.',
        ],
        tip: 'Si vous ne courez jamais en intérieur, évitez de payer 150 à 250 € de plus pour un 2-en-1 plus lourd : un bon walking pad dédié sera plus fin, plus léger et plus silencieux.',
      },
      {
        heading: '2. Choisir la longueur de bande selon votre taille (l’erreur n°1)',
        paragraphs: [
          'Sur un tapis de marche utilisé devant un écran, vous ne regardez pas vos pieds. Une bande trop courte oblige à raccourcir la foulée en permanence et provoque vite une sensation d’inconfort ou des chocs contre le capot moteur avant.',
          'Repères fiables : sous 1,75 m, une bande de 102 à 110 cm suffit (ex. Urevo E4, Sperax, Merach T12). Entre 1,75 m et 1,83 m, visez au moins 115 à 120 cm (FlexiSpot MotionX, WalkingPad A1 Pro, WalkingPad Z1). Au-delà d’1,83 m, privilégiez 120 à 130 cm de long et au moins 42–43 cm de large (Domyos W500B, Domyos W900B ou Run500).',
        ],
      },
      {
        heading: '3. Bruit en décibels et télétravail : rester sous les 50 dB',
        paragraphs: [
          'Si vous passez des appels Teams, Zoom ou Google Meet en marchant, le niveau sonore à 2,5–3 km/h est décisif. Un moteur brushless (sans balais) mesuré entre 46 et 49 dB produit un souffle régulier que les micros modernes filtrent totalement.',
          'Le bruit qui dérange le plus les voisins du dessous en appartement n’est pas le moteur, mais la résonance des pas sur le parquet. Glissez impérativement un tapis de sol haute densité en caoutchouc (6 à 10 mm d’épaisseur) sous l’appareil : cela coupe les vibrations basses fréquences et réduit le bruit perçu jusqu’à 5 dB.',
        ],
        tip: 'Pour la frappe au clavier, l’allure optimale se situe entre 1,8 et 2,5 km/h. Au-delà de 3 km/h, privilégiez la lecture, les présentations ou les appels audio.',
      },
      {
        heading: '4. Rangement en appartement : pliable à 180° ou plat rigide ?',
        paragraphs: [
          'Mesurez votre espace de rangement avant de commander. Deux solutions dominent : le châssis plat rigide (11 à 13,5 cm d’épaisseur, longueur 115 à 148 cm) qui glisse directement sous un canapé ou un lit, et le pliage breveté à 180° (WalkingPad A1 Pro, Z1, C2, R2, Z3 Hybrid+) qui divise la longueur par deux (~82 cm) pour se ranger dans un placard ou debout contre un mur.',
          'Pensez également au poids : entre 18 et 24 kg (Urevo E4, DeerRun Q1 Mini, WalkingPad Z1, FlexiSpot MotionX), vous le déplacez facilement chaque soir. Au-delà de 32 kg (WalkingPad R2, Domyos W500B), mieux vaut pouvoir le laisser glissé à proximité directe du bureau.',
        ],
      },
      {
        heading: '5. Inclinaison manuelle ou motorisée : utile ou gadget ?',
        paragraphs: [
          'Marcher en pente (5 à 14 %) augmente la dépense calorique de 30 à 60 % à vitesse égale — un atout redoutable si vous voulez maximiser vos résultats sans accélérer au-delà de 2,5 km/h devant votre ordinateur.',
          'L’inclinaison manuelle à cales (3 à 6 % sur Sperax, Urevo E3S ou Merach T12) coûte peu cher mais oblige à descendre pour régler la pente. L’inclinaison motorisée (Urevo CyberPad 14 %, Urevo Strol 2S Pro 9 %, Domyos Run500 10 %) se pilote en direct pendant la séance.',
        ],
      },
      {
        heading: '6. Moteur, poids maximal et SAV en France : éviter les pannes',
        paragraphs: [
          'Ne vous fiez pas uniquement aux chevaux « pic » (2,25 ou 2,5 CV) souvent mis en avant sur les marketplaces : regardez la charge maximale et gardez 15 à 20 kg de marge entre votre poids réel et le maximum indiqué pour éviter la surchauffe sur les longues sessions.',
          'Enfin, évaluez la réparabilité : Decathlon (Domyos W500B, W900B, Run100E, Run500) reste imbattable en France avec son SAV en magasin et 10 ans de disponibilité des pièces détachées. Sur les marques en ligne (KingSmith WalkingPad, FlexiSpot, Urevo), privilégiez les boutiques officielles UE ou Amazon expédié pour la garantie légale de 2 ans.',
        ],
      },
      {
        heading: '7. Quel budget prévoir en 2026 ?',
        paragraphs: [
          'Entre 159 € et 250 € (HomeFitnessCode Z3, Citysports WP2, DeerRun Q1 Mini, Urevo E4) : parfait pour tester la marche au bureau 45 à 60 min/jour sur un gabarit petit à moyen. Entre 260 € et 450 € (Sperax, Merach T12, WalkingPad Z1, Urevo CyberPad, FlexiSpot MotionX, Domyos W500B, WalkingPad A1 Pro) : c’est le cœur du marché, là où le silence, la fiabilité et le confort deviennent excellents.',
          'Au-delà de 500 € (WalkingPad Z3 Hybrid+, Domyos W900B, Domyos Run500, WalkingPad R2, X21), vous payez la polyvalence 2-en-1, la vraie course à pied ou les finitions premium pliables à 180°.',
        ],
      },
    ],
    recommendations: [
      {
        profile: 'Meilleur choix global & appartements',
        productSlug: 'walkingpad-a1-pro',
        why: 'Pliage 180° en 12,9 cm, moteur brushless 47 dB compatible visio et mode adaptatif au pied.',
      },
      {
        profile: 'Bureau assis-debout & frappe clavier',
        productSlug: 'flexispot-motionx-gp01',
        why: 'Démarre dès 0,5 km/h, ultra-silencieux (46 dB), 120 kg max et 80 € moins cher que l’A1 Pro.',
      },
      {
        profile: 'Grands gabarits (> 1,82 m / 100–130 kg) & SAV France',
        productSlug: 'domyos-w500b',
        why: 'Grande bande 125 × 43 cm, 130 kg max, 8 km/h et pièces détachées Decathlon garanties 10 ans.',
      },
      {
        profile: 'Meilleur tapis incliné 2026 (brûler plus de calories)',
        productSlug: 'urevo-cyberpad',
        why: 'Inclinaison motorisée jusqu’à 14 % pilotable en marchant, 48 dB et tarif contenu à 349 €.',
      },
      {
        profile: 'Double usage marche bureau + jogging',
        productSlug: 'walkingpad-z3-hybrid',
        why: 'Pliable à 180°, silencieux (49 dB) et rampe rabattable pour trottiner jusqu’à 10 km/h.',
      },
      {
        profile: 'Petit budget (< 260 €) fiable',
        productSlug: 'sperax-walking-pad-incline',
        why: '46 dB seulement, 11,8 cm d’épaisseur et inclinaison manuelle 6 % à 259 €.',
      },
    ],
    faq: [
      {
        question: 'Quel est le meilleur tapis de marche pour le télétravail en 2026 ?',
        answer:
          'Pour la majorité des télétravailleurs en appartement, le WalkingPad A1 Pro (pliable 180°, 47 dB) et le FlexiSpot MotionX (46 dB, démarrage 0,5 km/h) sont les deux références les plus équilibrées. Si vous mesurez plus d’1,82 m ou voulez le SAV Decathlon, le Domyos W500B s’impose.',
      },
      {
        question: 'Peut-on vraiment travailler sur ordinateur en marchant ?',
        answer:
          'Oui, après 2 à 3 jours d’adaptation. L’astuce est de rester entre 1,8 et 2,5 km/h pour taper au clavier ou coder, et de monter à 3–3,5 km/h uniquement pendant les réunions audio ou la lecture.',
      },
      {
        question: 'Quelle hauteur de bureau assis-debout faut-il avec un walking pad ?',
        answer:
          'Ajoutez 12 cm à votre hauteur de bureau debout habituelle (épaisseur du plateau du tapis). Par exemple, si vous mesurez 1,78 m, vérifiez que votre bureau monte au moins à 122–125 cm.',
      },
      {
        question: 'Combien de temps peut-on marcher d’affilée sur un walking pad ?',
        answer:
          'Sur un modèle d’entrée de gamme (< 220 €), faites une pause de 15 minutes après 60 minutes de marche continue. Sur un moteur brushless de milieu/haut de gamme (WalkingPad A1 Pro, Domyos W500B, FlexiSpot MotionX), des sessions de 2 heures d’affilée ne posent aucun souci si la bande est bien lubrifiée.',
      },
      {
        question: 'Faut-il un tapis de marche avec ou sans inclinaison ?',
        answer:
          'Si votre objectif principal est simplement de lutter contre la sédentarité et d’atteindre 8 000 à 10 000 pas par jour, un tapis plat suffit et reste plus fin (< 13 cm). Si vous visez aussi la perte de poids ou le cardio sans courir, un modèle incliné (Sperax 6 % ou Urevo CyberPad 14 %) fait une vraie différence.',
      },
    ],
  },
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
