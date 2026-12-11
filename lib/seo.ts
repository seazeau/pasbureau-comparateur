import { Product, CategoryFAQ } from '@/data/types';
import { getBestOffer } from '@/data/products';

export const SITE_NAME = 'PasBureau';
export const SITE_URL = 'https://pasbureau.fr';
export const SITE_DESCRIPTION =
  'Comparateur indépendant de tapis de marche sous bureau (walking pads) et tapis de course compacts pliables en France. Specs mesurées, quiz rapide et calculateur télétravail.';

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildProductJsonLd(product: Product) {
  const bestOffer = getBestOffer(product);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    description: product.tagline,
    image: `${SITE_URL}${product.image}`,
    sku: product.id,
    review: {
      '@type': 'Review',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: product.rating.overall,
        bestRating: 10,
        worstRating: 1,
      },
      author: {
        '@type': 'Organization',
        name: SITE_NAME,
      },
      reviewBody: product.verdict,
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'EUR',
      lowPrice: bestOffer.price,
      highPrice: Math.max(...product.offers.map((o) => o.price)),
      offerCount: product.offers.length,
      availability: product.offers.some((o) => o.inStock)
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  };
}

export function buildFaqJsonLd(faq: CategoryFAQ[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
