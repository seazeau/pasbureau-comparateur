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
    metaTitle: 'Tapis de marche WalkingPad : Comparatif A1 Pro, Z1 & R2 (2026) | PasBureau',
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
    metaTitle: 'Tapis de marche Decathlon Domyos : W500B & Run500 (2026) | PasBureau',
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
    metaTitle: 'Tapis de marche Urevo : Comparatif 2-en-1 & Strol 2S Pro (2026) | PasBureau',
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
    metaTitle: 'Tapis de marche Sperax : Avis, Bruit & Inclinaison (2026) | PasBureau',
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
    metaTitle: 'Tapis de marche Sportstech sWalk : Avis & Fiche Technique | PasBureau',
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
    metaTitle: 'Tapis de marche Citysports WP2 : Avis & Meilleur Prix | PasBureau',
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
];

export function getBrandBySlug(slug: string): BrandHub | undefined {
  return brandHubs.find((b) => b.slug === slug);
}

export function getProductsForBrand(brand: BrandHub, allProducts: Product[]): Product[] {
  return allProducts
    .filter((p) => brand.matchBrands.includes(p.brand))
    .sort((a, b) => b.rating.overall - a.rating.overall);
}
