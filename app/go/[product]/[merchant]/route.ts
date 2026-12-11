import { NextResponse } from 'next/server';
import { getProductBySlug } from '@/data/products';

interface GoRouteParams {
  params: Promise<{
    product: string;
    merchant: string;
  }>;
}

export async function GET(_request: Request, { params }: GoRouteParams) {
  const { product: productSlug, merchant: merchantParam } = await params;
  const product = getProductBySlug(productSlug);

  if (!product) {
    return NextResponse.redirect(new URL('/', 'https://pasbureau.fr'), { status: 307 });
  }

  const normalizedMerchant = merchantParam.toLowerCase();
  const matchedOffer =
    product.offers.find(
      (o) => o.merchant.toLowerCase().replace(/\s+/g, '') === normalizedMerchant
    ) ?? product.offers[0];

  if (!matchedOffer) {
    return NextResponse.redirect(new URL(`/tapis/${product.slug}`, 'https://pasbureau.fr'), {
      status: 307,
    });
  }

  const response = NextResponse.redirect(matchedOffer.affiliateUrl, { status: 307 });
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  response.headers.set('Cache-Control', 'no-store, max-age=0');
  return response;
}
