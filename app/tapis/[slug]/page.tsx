import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Check,
  X,
  ArrowRight,
  Swords,
  ShieldCheck,
} from 'lucide-react';
import {
  products,
  getProductBySlug,
  getBestOffer,
  getCategoryLabel,
  getFoldingLabel,
  getInclineLabel,
} from '@/data/products';
import { duels } from '@/data/duels';
import { brandHubs } from '@/data/brands';
import { seoCategories, filterProductsForCategory } from '@/data/categories';
import { MerchantButton } from '@/components/MerchantButton';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { NoiseGauge } from '@/components/NoiseGauge';
import { SofaClearanceVisual } from '@/components/SofaClearanceVisual';
import { MobileStickyOfferBar } from '@/components/MobileStickyOfferBar';
import { PriceAlertBox } from '@/components/PriceAlertBox';
import { LAST_PRICE_CHECK_FULL } from '@/data/promos';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbJsonLd, buildProductJsonLd } from '@/lib/seo';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return {
    title: `${product.name} : Avis, Fiche Technique & Meilleur Prix | PasBureau`,
    description: `${product.name} (${product.price} €) — Note ${product.rating.overall}/10, bruit ${product.specs.noiseLevelDb} dB, hauteur pliée ${product.specs.foldedHeightCm} cm. Points forts, vrais défauts et offres multi-marchands.`,
    alternates: {
      canonical: `/tapis/${product.slug}`,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const sortedOffers = [...product.offers].sort((a, b) => a.price - b.price);
  const similarProducts = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const sameCatA = a.category === product.category ? 1 : 0;
      const sameCatB = b.category === product.category ? 1 : 0;
      if (sameCatA !== sameCatB) return sameCatB - sameCatA;
      return Math.abs(a.price - product.price) - Math.abs(b.price - product.price);
    })
    .slice(0, 3);

  const brandHub = brandHubs.find((b) => b.matchBrands.includes(product.brand));
  const matchingCategories = seoCategories.filter(
    (cat) => filterProductsForCategory(cat.slug, [product]).length > 0
  );
  const relatedDuels = duels.filter(
    (d) => d.productASlug === product.slug || d.productBSlug === product.slug
  );

  const subRatings = [
    { label: 'Silence', value: product.rating.silence },
    { label: 'Compacité', value: product.rating.compactness },
    { label: 'Confort de marche', value: product.rating.comfort },
    { label: 'Rapport qualité / prix', value: product.rating.valueForMoney },
  ];

  const techRows = [
    { label: 'Marque', value: product.brand },
    { label: 'Catégorie', value: getCategoryLabel(product.category) },
    { label: 'Système de pliage', value: getFoldingLabel(product.specs.foldingType) },
    { label: 'Hauteur pliée', value: `${product.specs.foldedHeightCm} cm` },
    { label: 'Dimensions pliées (L × l × H)', value: `${product.specs.foldedDimensionsCm} cm` },
    {
      label: 'Dimensions dépliées (L × l × H)',
      value: `${product.specs.unfoldedDimensionsCm} cm`,
    },
    {
      label: 'Surface de marche (bande)',
      value: `${product.specs.beltLengthCm} × ${product.specs.beltWidthCm} cm`,
    },
    { label: 'Vitesse maximale', value: `${product.specs.maxSpeedKmh} km/h` },
    {
      label: 'Inclinaison',
      value: getInclineLabel(product.specs.incline, product.specs.inclinePercent),
    },
    { label: 'Niveau sonore estimé', value: `${product.specs.noiseLevelDb} dB` },
    { label: 'Puissance moteur', value: `${product.specs.motorPowerHp} CV` },
    { label: 'Poids maximal utilisateur', value: `${product.specs.maxWeightKg} kg` },
    { label: 'Poids de l’appareil', value: `${product.specs.weightKg} kg` },
    { label: 'Pilotage / Connectivité', value: product.specs.remoteOrApp },
  ];

  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: 'Accueil', path: '/' },
      { name: product.name, path: `/tapis/${product.slug}` },
    ]),
    buildProductJsonLd(product),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Fil d'Ariane" className="text-xs text-zinc-500">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-zinc-900">
                Accueil
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/#comparateur" className="hover:text-zinc-900">
                Comparateur
              </Link>
            </li>
            <li>/</li>
            <li className="font-medium text-zinc-900">{product.name}</li>
          </ol>
        </nav>

        {/* Main 2-column layout with sticky offers sidebar */}
        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Content Column */}
          <div className="space-y-8 lg:col-span-8">
            {/* Product Header */}
            <header>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700">
                  {getCategoryLabel(product.category)}
                </span>
                <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                  Idéal pour : {product.bestFor}
                </span>
                {product.specs.foldedHeightCm < 14 && (
                  <span className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700">
                    Passe sous canapé (&lt; 14 cm)
                  </span>
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  {brandHub ? (
                    <Link
                      href={`/marque/${brandHub.slug}`}
                      className="text-sm font-medium text-emerald-800 hover:underline"
                    >
                      {product.brand}
                    </Link>
                  ) : (
                    <p className="text-sm font-medium text-zinc-500">{product.brand}</p>
                  )}
                  <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                    {product.name}
                  </h1>
                </div>
                <div className="flex items-baseline gap-1 rounded-xl bg-zinc-950 px-4 py-2 font-mono text-white tabular-nums">
                  <span className="text-2xl font-bold">{product.rating.overall.toFixed(1)}</span>
                  <span className="text-xs text-zinc-400">/10</span>
                </div>
              </div>

              <p className="mt-3 text-base leading-relaxed text-zinc-600">{product.tagline}</p>

              {/* Product Image */}
              <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>

              {/* Sub-ratings */}
              <div className="mt-6 grid gap-3 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5 sm:grid-cols-2">
                {subRatings.map((sub) => (
                  <div key={sub.label}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-zinc-700">{sub.label}</span>
                      <span className="font-mono font-bold text-zinc-950 tabular-nums">
                        {sub.value.toFixed(1)}/10
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200">
                      <div
                        className="h-full rounded-full bg-emerald-700"
                        style={{ width: `${(sub.value / 10) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Visual Acoustic & Sofa Clearance Gauges */}
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <NoiseGauge noiseDb={product.specs.noiseLevelDb} />
                <SofaClearanceVisual
                  foldedHeightCm={product.specs.foldedHeightCm}
                  foldingLabel={getFoldingLabel(product.specs.foldingType)}
                />
              </div>
            </header>

            {/* Pros & Cons */}
            <section className="grid gap-4 sm:grid-cols-2" aria-label="Points forts et points faibles">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
                <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-900">
                  Points forts
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm text-zinc-800">
                  {product.pros.map((pro, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
                <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900">
                  Vrais défauts
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm text-zinc-700">
                  {product.cons.map((con, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <X
                        className="mt-0.5 h-4 w-4 shrink-0 text-rose-600"
                        aria-hidden="true"
                      />
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Editorial Verdict */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6">
              <h2 className="text-lg font-bold tracking-tight text-zinc-950">
                Notre verdict sur le {product.name}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-700">{product.verdict}</p>

              {matchingCategories.length > 0 && (
                <div className="mt-5 border-t border-zinc-100 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Classé dans nos sélections
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {matchingCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/meilleur/${cat.slug}`}
                        className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-emerald-700 hover:text-emerald-800"
                      >
                        {cat.title}
                      </Link>
                    ))}
                    {brandHub && (
                      <Link
                        href={`/marque/${brandHub.slug}`}
                        className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-emerald-700 hover:text-emerald-800"
                      >
                        Tous les modèles {brandHub.name}
                      </Link>
                    )}
                  </div>
                </div>
              )}

              {relatedDuels.length > 0 && (
                <div className="mt-5 border-t border-zinc-100 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Duels face-à-face avec le {product.name}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {relatedDuels.map((duel) => (
                      <Link
                        key={duel.slug}
                        href={`/comparatif/${duel.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50/60 px-3 py-1.5 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100/70"
                      >
                        <Swords className="h-3.5 w-3.5" aria-hidden="true" />
                        {duel.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Full Technical Specs Table */}
            <section aria-labelledby="specs-heading">
              <h2
                id="specs-heading"
                className="text-lg font-bold tracking-tight text-zinc-950"
              >
                Fiche technique complète
              </h2>
              <div className="mt-4 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
                <table className="w-full border-collapse text-left text-sm">
                  <tbody className="divide-y divide-zinc-200">
                    {techRows.map((row) => (
                      <tr key={row.label} className="hover:bg-zinc-50/70">
                        <th className="w-1/2 px-4 py-3 font-medium text-zinc-600">
                          {row.label}
                        </th>
                        <td className="px-4 py-3 font-mono text-xs font-semibold text-zinc-950 sm:text-sm">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Right Sticky Multi-Merchant Offers Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs">
              <div className="flex items-baseline justify-between">
                <h2 className="text-sm font-bold text-zinc-950">Où l’acheter au meilleur prix</h2>
                <span className="font-mono text-lg font-bold text-emerald-800 tabular-nums">
                  {sortedOffers[0].price} €
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-500">
                {sortedOffers.length} marchand{sortedOffers.length > 1 ? 's' : ''} référencé
                {sortedOffers.length > 1 ? 's' : ''} ·{' '}
                <span className="font-mono text-zinc-600">relevé le {LAST_PRICE_CHECK_FULL}</span>
              </p>

              <div className="mt-4 space-y-3">
                {sortedOffers.map((offer, idx) => (
                  <MerchantButton
                    key={offer.merchant}
                    offer={offer}
                    productSlug={product.slug}
                    variant={idx === 0 ? 'primary' : 'secondary'}
                    showTrust
                    className="w-full"
                  />
                ))}
              </div>

              <div className="mt-5">
                <PriceAlertBox
                  productName={product.name}
                  currentPrice={sortedOffers[0].price}
                />
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-lg bg-zinc-50 p-3 text-xs text-zinc-600">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                <span>Prix indicatifs constatés. Vérifiez les frais de port sur le site marchand.</span>
              </div>

              <div className="mt-4">
                <AffiliateDisclosure compact />
              </div>
            </div>
          </aside>
        </div>

        {/* Similar Products */}
        <section className="mt-14 border-t border-zinc-200 pt-10" aria-labelledby="similar-heading">
          <h2 id="similar-heading" className="text-lg font-bold tracking-tight text-zinc-950">
            Alternatives similaires à comparer
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {similarProducts.map((sim) => {
              const bestOffer = getBestOffer(sim);
              return (
                <article
                  key={sim.id}
                  className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-500">{getCategoryLabel(sim.category)}</span>
                      <span className="font-mono font-bold text-zinc-950">
                        {sim.rating.overall.toFixed(1)}/10
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-bold text-zinc-950">
                      <Link href={`/tapis/${sim.slug}`} className="hover:text-emerald-800">
                        {sim.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500">
                      {sim.specs.foldedHeightCm} cm plié · {sim.specs.noiseLevelDb} dB ·{' '}
                      {sim.specs.maxSpeedKmh} km/h
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3">
                    <span className="font-mono text-sm font-bold text-emerald-800 tabular-nums">
                      {bestOffer.price} €
                    </span>
                    <Link
                      href={`/tapis/${sim.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 hover:text-emerald-800"
                    >
                      Comparer
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
      <div className="h-16 lg:hidden" aria-hidden="true" />
      <MobileStickyOfferBar productName={product.name} bestOffer={sortedOffers[0]} />
    </>
  );
}
