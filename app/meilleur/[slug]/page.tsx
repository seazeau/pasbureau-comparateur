import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, Trophy, HelpCircle } from 'lucide-react';
import {
  products,
  getBestOffer,
  getCategoryLabel,
  getFoldingLabel,
  getInclineLabel,
} from '@/data/products';
import {
  seoCategories,
  getCategoryBySlug,
  filterProductsForCategory,
} from '@/data/categories';
import { MerchantButton } from '@/components/MerchantButton';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { JsonLd } from '@/components/JsonLd';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildItemListJsonLd,
} from '@/lib/seo';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return seoCategories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};

  return {
    title: category.metaTitle,
    description: category.metaDescription,
    alternates: {
      canonical: `/meilleur/${category.slug}`,
    },
  };
}

export default async function CategorySeoPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const matchedProducts = filterProductsForCategory(category.slug, products);
  const podium = matchedProducts.slice(0, 3);

  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: 'Accueil', path: '/' },
      { name: category.title, path: `/meilleur/${category.slug}` },
    ]),
    buildItemListJsonLd(category.h1, matchedProducts),
    buildFaqJsonLd(category.faq),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Breadcrumb */}
        <nav aria-label="Fil d'Ariane" className="text-xs text-zinc-500">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-zinc-900">
                Accueil
              </Link>
            </li>
            <li>/</li>
            <li className="font-medium text-zinc-900">{category.title}</li>
          </ol>
        </nav>

        {/* Header */}
        <header className="mt-4 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
            Sélection 2026 · {matchedProducts.length} modèles qualifiés
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            {category.h1}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-zinc-600">{category.intro}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-600">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            {category.criteriaNote}
          </p>
        </header>

        {/* Podium Top 3 */}
        <section className="mt-10" aria-labelledby="podium-heading">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            <h2 id="podium-heading" className="text-lg font-bold tracking-tight text-zinc-950">
              Podium Top {podium.length}
            </h2>
          </div>

          <div className="mt-4 grid gap-5 lg:grid-cols-3">
            {podium.map((product, idx) => {
              const bestOffer = getBestOffer(product);
              const rankLabel =
                idx === 0 ? 'N°1 · Meilleur choix' : idx === 1 ? 'N°2 · Dauphine' : 'N°3 · Outsider';
              return (
                <article
                  key={product.id}
                  className={`flex flex-col justify-between rounded-2xl border bg-white p-5 ${
                    idx === 0 ? 'border-emerald-700 shadow-md' : 'border-zinc-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                          idx === 0
                            ? 'bg-emerald-700 text-white'
                            : 'bg-zinc-100 text-zinc-800'
                        }`}
                      >
                        {rankLabel}
                      </span>
                      <span className="font-mono text-sm font-bold text-zinc-950 tabular-nums">
                        {product.rating.overall.toFixed(1)}/10
                      </span>
                    </div>

                    <div className="relative mt-4 h-36 w-full overflow-hidden rounded-xl border border-zinc-100 bg-zinc-100">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>

                    <p className="mt-4 text-xs font-medium text-zinc-500">
                      {product.brand} · {getCategoryLabel(product.category)}
                    </p>
                    <h3 className="mt-0.5 text-lg font-bold text-zinc-950">
                      <Link href={`/tapis/${product.slug}`} className="hover:text-emerald-800">
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                      {product.tagline}
                    </p>

                    <dl className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-zinc-50 p-2.5 text-xs">
                      <div>
                        <dt className="text-[10px] text-zinc-500">Plié</dt>
                        <dd className="font-mono font-semibold text-zinc-950 tabular-nums">
                          {product.specs.foldedHeightCm} cm
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] text-zinc-500">Bruit</dt>
                        <dd className="font-mono font-semibold text-zinc-950 tabular-nums">
                          {product.specs.noiseLevelDb} dB
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] text-zinc-500">Vitesse</dt>
                        <dd className="font-mono font-semibold text-zinc-950 tabular-nums">
                          {product.specs.maxSpeedKmh} km/h
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-5 space-y-2 border-t border-zinc-100 pt-4">
                    <MerchantButton offer={bestOffer} variant="primary" className="w-full" />
                    <Link
                      href={`/tapis/${product.slug}`}
                      className="inline-flex w-full items-center justify-center gap-1 py-1 text-xs font-semibold text-zinc-600 hover:text-emerald-800"
                    >
                      Voir la fiche détaillée
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Comparative Table */}
        <section className="mt-12" aria-labelledby="table-heading">
          <h2 id="table-heading" className="text-lg font-bold tracking-tight text-zinc-950">
            Tableau comparatif complet
          </h2>

          <div className="mt-4 overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  <th className="px-4 py-3.5">Modèle</th>
                  <th className="px-3 py-3.5">Note</th>
                  <th className="px-3 py-3.5">Pliage / Hauteur</th>
                  <th className="px-3 py-3.5">Bruit</th>
                  <th className="px-3 py-3.5">Bande</th>
                  <th className="px-3 py-3.5">Inclinaison</th>
                  <th className="px-3 py-3.5">Poids max</th>
                  <th className="px-4 py-3.5 text-right">Offre</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {matchedProducts.map((product) => {
                  const bestOffer = getBestOffer(product);
                  return (
                    <tr key={product.id} className="hover:bg-zinc-50/70">
                      <td className="px-4 py-3.5">
                        <Link
                          href={`/tapis/${product.slug}`}
                          className="font-semibold text-zinc-950 hover:text-emerald-800"
                        >
                          {product.name}
                        </Link>
                        <div className="text-xs text-zinc-500">{product.bestFor}</div>
                      </td>
                      <td className="px-3 py-3.5 font-mono font-bold text-zinc-950 tabular-nums">
                        {product.rating.overall.toFixed(1)}/10
                      </td>
                      <td className="px-3 py-3.5 text-xs text-zinc-700">
                        <div className="font-mono font-semibold text-zinc-950">
                          {product.specs.foldedHeightCm} cm
                        </div>
                        <div className="text-zinc-500">
                          {getFoldingLabel(product.specs.foldingType)}
                        </div>
                      </td>
                      <td className="px-3 py-3.5 font-mono text-xs font-medium text-zinc-800 tabular-nums">
                        {product.specs.noiseLevelDb} dB
                      </td>
                      <td className="px-3 py-3.5 font-mono text-xs text-zinc-700 tabular-nums">
                        {product.specs.beltLengthCm}×{product.specs.beltWidthCm} cm
                      </td>
                      <td className="px-3 py-3.5 text-xs text-zinc-700">
                        {getInclineLabel(product.specs.incline, product.specs.inclinePercent)}
                      </td>
                      <td className="px-3 py-3.5 font-mono text-xs text-zinc-700 tabular-nums">
                        {product.specs.maxWeightKg} kg
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <MerchantButton offer={bestOffer} variant="compact" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-4">
            <AffiliateDisclosure />
          </div>
        </section>

        {/* Structured Semantic Buying Guide for SEO */}
        <section
          className="mt-12 max-w-3xl space-y-5 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6"
          aria-labelledby="guide-cat-heading"
        >
          <h2 id="guide-cat-heading" className="text-lg font-bold tracking-tight text-zinc-950">
            Comment bien choisir son {category.title.toLowerCase()} ?
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-zinc-700">
            <p>
              Sur le segment <strong>{category.title.toLowerCase()}</strong>, ne vous fiez pas
              uniquement à la puissance moteur « pic » affichée sur les fiches marchands. Les
              vrais critères qui font la différence au bout de 6 mois d’utilisation sont le{' '}
              <strong>type de moteur (brushless)</strong>, la{' '}
              <strong>surface utile de la bande de marche</strong> (visez 115 à 125 cm si vous
              dépassez 1,78 m) et la qualité du <strong>SAV en France</strong>.
            </p>
            <p>
              Pour un usage en appartement ou en télétravail avec appels visio, privilégiez un
              appareil sous les 50 dB et glissez systématiquement un{' '}
              <strong>tapis de sol acoustique haute densité (6 à 10 mm)</strong> sous le châssis
              afin d’absorber les vibrations transmises au parquet. Enfin, une lubrification rapide
              à l’huile 100 % silicone toutes les 25 à 30 heures prolonge nettement la durée de
              vie du moteur et de la bande.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold">
            <Link href="/trouver-mon-tapis" className="text-emerald-800 hover:underline">
              Faire le quiz sélecteur (4 questions) →
            </Link>
            <Link href="/calculateur-pas" className="text-emerald-800 hover:underline">
              Estimer vos pas &amp; calories →
            </Link>
            <Link href="/comparatif" className="text-emerald-800 hover:underline">
              Voir tous nos duels face-à-face →
            </Link>
          </div>
        </section>

        {/* Structured FAQ */}
        <section className="mt-14 max-w-3xl" aria-labelledby="faq-heading">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            <h2 id="faq-heading" className="text-xl font-bold tracking-tight text-zinc-950">
              Questions fréquentes
            </h2>
          </div>

          <div className="mt-5 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white">
            {category.faq.map((item, idx) => (
              <div key={idx} className="p-5">
                <h3 className="text-sm font-semibold text-zinc-950">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Other Categories Cross-links */}
        <section className="mt-12 border-t border-zinc-200 pt-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Autres sélections
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {seoCategories
              .filter((c) => c.slug !== category.slug)
              .map((other) => (
                <Link
                  key={other.slug}
                  href={`/meilleur/${other.slug}`}
                  className="rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-emerald-700 hover:text-emerald-800"
                >
                  {other.title}
                </Link>
              ))}
          </div>
        </section>
      </div>
    </>
  );
}
