import { Product } from './types';

export interface BrandHub {
  slug: string;
  name: string;
  matchBrands: string[];
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  savNote: string;
  strengths: string[];
}

export const brandHubs: BrandHub[] = [
  {
    slug: 'walkingpad',
    name: 'KingSmith WalkingPad',
    matchBrands: ['KingSmith WalkingPad'],
    metaTitle: 'Tapis de marche WalkingPad : Comparatif A1 Pro, Z1 & R2 (2026) | QuelTapis',
    metaDescription:
      'Quel modèle WalkingPad choisir en 2026 ? Comparatif complet des modèles pliables à 180° (A1 Pro, Z1, R2) : bruit, prix, taille de bande et avis.',
    tagline:
      'Le pionnier du tapis de marche pliable à 180° : design aluminium, moteurs brushless silencieux et compacité record.',
    savNote: 'Garantie 2 ans en Europe via boutique officielle WalkingPad, Amazon ou revendeurs FR.',
    strengths: [
      'Pliage breveté à 180° divisant la longueur par deux',
      'Moteurs brushless très discrets (47–49 dB sur A1 Pro et Z1)',
      'Finitions premium et mode adaptatif au pied sur l’A1 Pro',
    ],
  },
  {
    slug: 'domyos',
    name: 'Decathlon Domyos',
    matchBrands: ['Decathlon Domyos'],
    metaTitle: 'Tapis de marche Decathlon Domyos : W500B & Run500 (2026) | QuelTapis',
    metaDescription:
      'Comparatif des tapis compacts Decathlon Domyos (W500B et Run500) : robustesse 130 kg, compatibilité Kinomap/Zwift et SAV 10 ans en magasin.',
    tagline:
      'La référence française pour la sérénité d’achat : charge max 130 kg, grandes bandes et pièces détachées disponibles 10 ans.',
    savNote: 'SAV dans tous les magasins Decathlon France, retrait gratuit et pièces garanties 10 ans.',
    strengths: [
      'Capacité de 130 kg adaptée aux grands gabarits',
      'Grandes surfaces de marche/course (125 à 130 cm)',
      'Meilleur SAV local et réparabilité du marché français',
    ],
  },
  {
    slug: 'urevo',
    name: 'Urevo',
    matchBrands: ['Urevo'],
    metaTitle: 'Tapis de marche Urevo : Comparatif 2-en-1 & Strol 2S Pro (2026) | QuelTapis',
    metaDescription:
      'Avis et comparatif des tapis Urevo en France : SpaceWalk 2-en-1 sous 300 € et Strol 2S Pro avec inclinaison motorisée 9 %.',
    tagline:
      'Le champion du rapport performances/prix sur Amazon : moteurs 2,25–2,5 CV et inclinaison motorisée abordable.',
    savNote: 'Distribution rapide via Amazon Prime France avec retour 30 jours et garantie légale 2 ans.',
    strengths: [
      'Tarifs agressifs sur les modèles 2-en-1 jusqu’à 12 km/h',
      'Rare inclinaison motorisée 9 % sur le Strol 2S Pro',
      'Moteurs réactifs supportant 120 kg',
    ],
  },
  {
    slug: 'sperax',
    name: 'Sperax',
    matchBrands: ['Sperax'],
    metaTitle: 'Tapis de marche Sperax : Avis, Bruit & Inclinaison (2026) | QuelTapis',
    metaDescription:
      'Test et fiche complète du Sperax Walking Pad : 46 dB, 11,8 cm d’épaisseur et inclinaison manuelle 6 % sous 260 €.',
    tagline:
      'Le best-seller compact alliant silence (46 dB), finesse record (11,8 cm) et inclinaison manuelle à petit prix.',
    savNote: 'Vendu et expédié en France via Amazon avec garantie légale 2 ans.',
    strengths: [
      'Un des moteurs les plus silencieux du marché (46 dB)',
      'Inclinaison manuelle 6 % rare sous 260 €',
      'Poids plume (21 kg) et charge max annoncée de 140 kg',
    ],
  },
  {
    slug: 'sportstech',
    name: 'Sportstech',
    matchBrands: ['Sportstech'],
    metaTitle: 'Tapis de marche Sportstech sWalk : Avis & Fiche Technique | QuelTapis',
    metaDescription:
      'Avis indépendant sur le Sportstech sWalk : amorti 4 couches, silence 48 dB et confort pour les longues sessions de télétravail.',
    tagline:
      'Ingénierie allemande orientée confort articulaire : amorti multicouche et design soigné pour marcher 3h+ par jour.',
    savNote: 'Expédition européenne rapide via Amazon et FitnessBoutique.',
    strengths: [
      'Amorti doux pour les genoux sur longues sessions',
      'Fonctionnement feutré (48 dB) et largeur confortable (43 cm)',
    ],
  },
  {
    slug: 'citysports',
    name: 'Citysports',
    matchBrands: ['Citysports'],
    metaTitle: 'Tapis de marche Citysports WP2 : Avis & Meilleur Prix | QuelTapis',
    metaDescription:
      'Faut-il acheter le Citysports WP2 à moins de 200 € ? Analyse honnête, points forts, limites et alternatives.',
    tagline:
      'La porte d’entrée la plus économique (< 200 €) pour tester la marche au bureau sans gros investissement.',
    savNote: 'Disponible sur Amazon France et Decathlon Marketplace.',
    strengths: [
      'Prix plancher autour de 189 €',
      'Ultra-fin (12,5 cm) et léger (22,5 kg), prêt à l’emploi',
    ],
  },
  {
    slug: 'deerrun',
    name: 'DeerRun',
    matchBrands: ['DeerRun'],
    metaTitle: 'Tapis de marche DeerRun Q1 Mini : Avis & Test (2026) | QuelTapis',
    metaDescription:
      'Que vaut le DeerRun Q1 Mini à moins de 200 € ? Épaisseur 11 cm, bruit 49 dB, application PitPat et alternatives.',
    tagline:
      'Le mini walking pad ultra-plat (11 cm) très populaire sur Amazon pour les petits espaces et budgets serrés.',
    savNote: 'Vendu sur Amazon France avec garantie légale 2 ans et retour 30 jours.',
    strengths: [
      'Épaisseur record de 11 cm et 19 kg seulement',
      'Tarif sous 200 € avec charge max de 120 kg',
    ],
  },
  {
    slug: 'mobvoi',
    name: 'Mobvoi',
    matchBrands: ['Mobvoi'],
    metaTitle: 'Tapis de marche Mobvoi Home Treadmill Pro : Avis & Comparatif | QuelTapis',
    metaDescription:
      'Test du Mobvoi Home Treadmill Pro 2-en-1 : compatibilité Wear OS / Apple Watch, 12 km/h et rangement 13 cm.',
    tagline:
      'Le spécialiste des objets connectés propose des tapis 2-en-1 bien construits et synchronisés avec les montres.',
    savNote: 'Distribué en France via Amazon avec garantie 2 ans.',
    strengths: [
      'Intégration native Wear OS et Apple Watch',
      'Format 2-en-1 jusqu’à 12 km/h sous 330 €',
    ],
  },
  {
    slug: 'merach',
    name: 'Merach',
    matchBrands: ['Merach'],
    metaTitle: 'Tapis de marche Merach T12 : Avis, Inclinaison 6 % & Prix | QuelTapis',
    metaDescription:
      'Avis complet sur le Merach T12 Walking Pad : inclinaison 6 %, 48 dB, bande 110 cm et application gratuite.',
    tagline:
      'Marque fitness montante offrant des walking pads inclinés silencieux avec une application 100 % gratuite.',
    savNote: 'Disponible en France via Amazon Prime avec retour 30 jours.',
    strengths: [
      'Inclinaison manuelle 6 % et silence 48 dB sous 280 €',
      'Application Merach gratuite sans abonnement requis',
    ],
  },
  {
    slug: 'fitfiu',
    name: 'Fitfiu Fitness',
    matchBrands: ['Fitfiu Fitness'],
    metaTitle: 'Tapis de course Fitfiu MC-100 : Avis & Limites (2026) | QuelTapis',
    metaDescription:
      'Notre avis honnête sur le Fitfiu MC-100 à 229 € : pour qui est fait ce tapis pliable premier prix ?',
    tagline:
      'Marque espagnole spécialisée dans les appareils de fitness d’entrée de gamme à prix plancher.',
    savNote: 'Disponible sur Amazon France et Decathlon Marketplace.',
    strengths: [
      'Tapis pliable avec guidon le plus abordable sous 230 €',
      'Léger (20 kg) et équipé de 12 programmes intégrés',
    ],
  },
  {
    slug: 'flexispot',
    name: 'FlexiSpot',
    matchBrands: ['FlexiSpot'],
    metaTitle: 'Tapis de marche FlexiSpot MotionX : Avis & Test Bureau | QuelTapis',
    metaDescription:
      'Avis complet sur le walking pad FlexiSpot MotionX (GP01) : démarrage 0,5 km/h, 46 dB et compatibilité bureau assis-debout.',
    tagline:
      'Le spécialiste mondial du bureau assis-debout décline son expertise ergonomique sur le walking pad silencieux.',
    savNote: 'Garantie 2 ans en Europe avec support client francophone.',
    strengths: [
      'Conçu nativement pour la frappe au clavier dès 0,5 km/h',
      'Moteur très silencieux (46 dB) et finesse de 12,2 cm',
    ],
  },
  {
    slug: 'homefitnesscode',
    name: 'HomeFitnessCode',
    matchBrands: ['HomeFitnessCode'],
    metaTitle: 'Tapis de marche HomeFitnessCode Z3 : Avis & Meilleur Prix | QuelTapis',
    metaDescription:
      'Que vaut le tapis de marche HomeFitnessCode à moins de 160 € sur Decathlon ? Test, inclinaison 5 % et limites.',
    tagline:
      'La marque ultra-accessible qui popularise le walking pad incliné sous la barre des 160 € en France.',
    savNote: 'Disponible en France via Decathlon Marketplace et Amazon.',
    strengths: [
      'Prix d’accès imbattable avec inclinaison manuelle 5 %',
      'Format ultra-léger (19,5 kg) facile à ranger',
    ],
  },
];

export function getBrandBySlug(slug: string): BrandHub | undefined {
  return brandHubs.find((b) => b.slug === slug);
}

export function getProductsForBrand(brand: BrandHub, allProducts: Product[]): Product[] {
  return allProducts
    .filter((p) => brand.matchBrands.includes(p.brand))
    .sort((a, b) => b.rating.overall - a.rating.overall);
}
