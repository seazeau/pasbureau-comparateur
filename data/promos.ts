import { MerchantName } from './types';

export const LAST_PRICE_CHECK_SHORT = '11/12';
export const LAST_PRICE_CHECK_FULL = '11/12/2026';

export interface MerchantPromo {
  id: string;
  merchant: MerchantName;
  badge: string;
  title: string;
  detail: string;
  code?: string;
  validUntil: string;
  affiliateUrl: string;
}

export const merchantPromos: MerchantPromo[] = [
  {
    id: 'promo-walkingpad',
    merchant: 'WalkingPad',
    badge: '-5 % boutique officielle',
    title: 'Remise immédiate sur A1 Pro, Z1 et R2',
    detail: 'Cumulable avec la livraison UE incluse et garantie 2 ans.',
    code: 'QUELTAPIS5',
    validUntil: '31/12/2026',
    affiliateUrl: 'https://www.walkingpad.com/fr?ref=queltapis',
  },
  {
    id: 'promo-decathlon',
    merchant: 'Decathlon',
    badge: 'Retrait 1h offert',
    title: 'Domyos W500B à 399 € & Run500 à 599 €',
    detail: 'Pièces détachées garanties 10 ans et SAV magasin partout en France.',
    validUntil: '31/12/2026',
    affiliateUrl: 'https://www.decathlon.fr/search?Ntt=tapis+de+marche+domyos',
  },
  {
    id: 'promo-amazon',
    merchant: 'Amazon',
    badge: 'Offres flash Prime',
    title: 'Citysports WP2 dès 189 € & Sperax à 259 €',
    detail: 'Livraison 24h Prime et retour gratuit 30 jours sur les best-sellers.',
    validUntil: '31/12/2026',
    affiliateUrl: 'https://www.amazon.fr/s?k=walking+pad&tag=queltapis-21',
  },
  {
    id: 'promo-fitnessboutique',
    merchant: 'FitnessBoutique',
    badge: '3× sans frais',
    title: 'Sportstech sWalk & WalkingPad R2 en stock',
    detail: 'Spécialiste français du fitness avec paiement échelonné sans frais.',
    validUntil: '31/12/2026',
    affiliateUrl: 'https://www.fitnessboutique.fr/search?q=tapis+de+marche',
  },
];
