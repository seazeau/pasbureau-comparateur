import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { brandHubs, getBrandBySlug, getProductsForBrand } from '@/data/brands';
import {
  products,
  getBestOffer,
  getCategoryLabel,
  getFoldingLabel,
} from '@/data/products';
import { MerchantButton } from '@/components/MerchantButton';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

interface BrandPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return brandHubs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: BrandPageProps): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) return {};

  return {
    title: brand.metaTitle,
    description: brand.metaDescription,
    alternates: {
      canonical: `/marque/${brand.slug}`,
    },
  };
}

export default async function BrandHubPage({ params }: BrandPageProps) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  const brandProducts = getProductsForBrand(brand, products);
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: brand.name, path: `/marque/${brand.slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <nav aria-label="Fil d'Ariane" className="text-xs text-zinc-500">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-zinc-900">
                Accueil
              </Link>
            </li>
            <li>/</li>
            <li className="font-medium text-zinc-900">{brand.name}</li>
          </ol>
        </nav>

        <header className="mt-4 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
            Marque · {brandProducts.length} modèle{brandProducts.length > 1 ? 's' : ''} référencé
            {brandProducts.length > 1 ? 's' : ''}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Tapis de marche {brand.name} : comparatif & avis
          </h1>
          <p className="mt-3 text-base leading-relaxed text-zinc-600">{brand.tagline}</p>

          <div className="mt-5 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5">
            <ul className="space-y-2 text-sm text-zinc-800">
              {brand.strengths.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-center gap-2 border-t border-zinc-200 pt-3 text-xs text-zinc-600">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>{brand.savNote}</span>
            </p>
          </div>
        </header>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          {brandProducts.map((product) => {
            const bestOffer = getBestOffer(product);
            return (
              <article
                key={product.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-medium text-zinc-700">
                      {getCategoryLabel(product.category)}
                    </span>
                    <span className="font-mono font-bold text-zinc-950">
                      {product.rating.overall.toFixed(1)}/10
                    </span>
                  </div>

                  <div className="mt-4 flex gap-4">
                    <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="128px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-zinc-950">
                        <Link href={`/tapis/${product.slug}`} className="hover:text-emerald-800">
                          {product.name}
                        </Link>
                      </h2>
                      <p className="mt-1 text-xs text-zinc-600">{product.tagline}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-zinc-700">
                    <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1">
                      {product.specs.foldedHeightCm} cm · {getFoldingLabel(product.specs.foldingType)}
                    </span>
                    <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1">
                      {product.specs.noiseLevelDb} dB
                    </span>
                    <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1">
                      {product.specs.maxSpeedKmh} km/h
                    </span>
                  </div>
                </div>

                <div className="mt-5 space-y-2 border-t border-zinc-100 pt-4">
                  <MerchantButton
                    offer={bestOffer}
                    productSlug={product.slug}
                    variant="primary"
                    showTrust
                    className="w-full"
                  />
                  <Link
                    href={`/tapis/${product.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-700 hover:text-emerald-800"
                  >
                    Voir la fiche complète
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>

        <div className="mt-8">
          <AffiliateDisclosure />
        </div>

        <section className="mt-10 border-t border-zinc-200 pt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Autres marques comparées
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {brandHubs
              .filter((b) => b.slug !== brand.slug)
              .map((other) => (
                <Link
                  key={other.slug}
                  href={`/marque/${other.slug}`}
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:border-emerald-700 hover:text-emerald-800"
                >
                  {other.name}
                </Link>
              ))}
          </div>
        </section>
      </div>
    </>
  );
}
