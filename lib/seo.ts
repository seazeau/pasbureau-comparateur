import { Product, CategoryFAQ } from '@/data/types';
import { getBestOffer } from '@/data/products';

export const SITE_NAME = 'QuelTapis';
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://queltapis.fr'
).replace(/\/$/, '');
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
  const priceValidUntil = '2026-12-31';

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
    url: `${SITE_URL}/tapis/${product.slug}`,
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
      offers: product.offers.map((o) => ({
        '@type': 'Offer',
        priceCurrency: 'EUR',
        price: o.price,
        priceValidUntil,
        itemCondition: 'https://schema.org/NewCondition',
        availability: o.inStock
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
        seller: {
          '@type': 'Organization',
          name: o.merchant,
        },
        url: `${SITE_URL}/tapis/${product.slug}`,
      })),
    },
  };
}

export function buildItemListJsonLd(name: string, items: Product[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: product.name,
      url: `${SITE_URL}/tapis/${product.slug}`,
    })),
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
