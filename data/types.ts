export type ProductCategory = 'walking-pad' | '2-en-1' | 'tapis-de-course';

export type FoldingType = 'pliable-180' | 'plat-rigide' | 'pliable-vertical';

export type InclineType = 'aucune' | 'manuelle' | 'motorisee';

export type MerchantName = 'WalkingPad' | 'Decathlon' | 'Amazon' | 'FitnessBoutique';

export interface ProductSpecs {
  foldedHeightCm: number;
  foldingType: FoldingType;
  beltLengthCm: number;
  beltWidthCm: number;
  maxSpeedKmh: number;
  incline: InclineType;
  inclinePercent?: number;
  maxWeightKg: number;
  noiseLevelDb: number;
  motorPowerHp: number;
  weightKg: number;
  unfoldedDimensionsCm: string;
  foldedDimensionsCm: string;
  remoteOrApp: string;
}

export interface ProductRating {
  overall: number;
  silence: number;
  compactness: number;
  comfort: number;
  valueForMoney: number;
}

export interface ProductOffer {
  merchant: MerchantName;
  price: number;
  affiliateUrl: string;
  inStock: boolean;
  promoLabel?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  image: string;
  tagline: string;
  verdict: string;
  specs: ProductSpecs;
  rating: ProductRating;
  pros: [string, string, string];
  cons: [string, string];
  bestFor: string;
  offers: ProductOffer[];
}

export interface CategoryFAQ {
  question: string;
  answer: string;
}

export interface SeoCategory {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  criteriaNote: string;
  faq: CategoryFAQ[];
}

export interface DuelCriterion {
  label: string;
  productAValue: string;
  productBValue: string;
  winner: 'A' | 'B' | 'tie';
  note: string;
}

export interface ProductDuel {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  productASlug: string;
  productBSlug: string;
  intro: string;
  winnerSlug: string;
  verdictSummary: string;
  chooseAIf: string[];
  chooseBIf: string[];
  criteria: DuelCriterion[];
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  tip?: string;
}

export interface GuideRecommendation {
  profile: string;
  productSlug: string;
  why: string;
}

export interface GuideAccessoryCta {
  title: string;
  description: string;
  buttonLabel: string;
  url: string;
  priceHint: string;
}

export interface BuyingGuide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  readingTimeMin: number;
  updatedAt: string;
  categoryLabel: string;
  sections: GuideSection[];
  recommendations?: GuideRecommendation[];
  accessoryCta?: GuideAccessoryCta;
  faq?: CategoryFAQ[];
}
