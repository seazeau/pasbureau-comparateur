import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Trophy, Check, ArrowRight } from 'lucide-react';
import { duels, getDuelBySlug } from '@/data/duels';
import { getProductBySlug, getBestOffer } from '@/data/products';
import { MerchantButton } from '@/components/MerchantButton';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

interface DuelPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return duels.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: DuelPageProps): Promise<Metadata> {
  const { slug } = await params;
  const duel = getDuelBySlug(slug);
  if (!duel) return {};

  return {
    title: duel.metaTitle,
    description: duel.metaDescription,
    alternates: {
      canonical: `/comparatif/${duel.slug}`,
    },
  };
}

export default async function DuelPage({ params }: DuelPageProps) {
  const { slug } = await params;
  const duel = getDuelBySlug(slug);

  if (!duel) {
    notFound();
  }

  const productA = getProductBySlug(duel.productASlug);
  const productB = getProductBySlug(duel.productBSlug);

  if (!productA || !productB) {
    notFound();
  }

  const offerA = getBestOffer(productA);
  const offerB = getBestOffer(productB);
  const winnerProduct = duel.winnerSlug === productA.slug ? productA : productB;

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: duel.title, path: `/comparatif/${duel.slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Breadcrumb */}
        <nav aria-label="Fil d'Ariane" className="text-xs text-zinc-500">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-zinc-900">
                Accueil
              </Link>
            </li>
            <li>/</li>
            <li className="font-medium text-zinc-900">{duel.title}</li>
          </ol>
        </nav>

        <header className="mt-4 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
            Duel face-à-face
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            {duel.title} : lequel acheter ?
          </h1>
          <p className="mt-3 text-base leading-relaxed text-zinc-600">{duel.intro}</p>
        </header>

        {/* Head-to-head Summary Cards */}
        <section className="mt-8 grid gap-5 md:grid-cols-2">
          {[
            { product: productA, offer: offerA, isWinner: duel.winnerSlug === productA.slug },
            { product: productB, offer: offerB, isWinner: duel.winnerSlug === productB.slug },
          ].map(({ product, offer, isWinner }) => (
            <div
              key={product.id}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-5 ${
                isWinner ? 'border-emerald-700 shadow-sm' : 'border-zinc-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  {isWinner ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-700 px-2.5 py-1 text-xs font-semibold text-white">
                      <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                      Gagnant du duel
                    </span>
                  ) : (
                    <span className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700">
                      Challenger
                    </span>
                  )}
                  <span className="font-mono text-base font-bold text-zinc-950 tabular-nums">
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
                    <p className="text-xs text-zinc-500">{product.brand}</p>
                    <h2 className="text-lg font-bold text-zinc-950">
                      <Link href={`/tapis/${product.slug}`} className="hover:text-emerald-800">
                        {product.name}
                      </Link>
                    </h2>
                    <p className="mt-1 text-xs font-medium text-emerald-800">
                      Idéal : {product.bestFor}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2 border-t border-zinc-100 pt-4">
                <MerchantButton
                  offer={offer}
                  variant={isWinner ? 'primary' : 'secondary'}
                  className="w-full"
                />
                <Link
                  href={`/tapis/${product.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-zinc-900"
                >
                  Fiche complète <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </section>

        {/* Side-by-side Criteria Table */}
        <section className="mt-10" aria-labelledby="duel-table-heading">
          <h2 id="duel-table-heading" className="text-lg font-bold tracking-tight text-zinc-950">
            Comparatif critère par critère
          </h2>

          <div className="mt-4 overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  <th className="px-4 py-3.5">Critère</th>
                  <th className="px-4 py-3.5">{productA.name}</th>
                  <th className="px-4 py-3.5">{productB.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {duel.criteria.map((row) => (
                  <tr key={row.label}>
                    <td className="px-4 py-4 align-top">
                      <div className="font-semibold text-zinc-950">{row.label}</div>
                      <div className="mt-0.5 text-xs text-zinc-500">{row.note}</div>
                    </td>
                    <td
                      className={`px-4 py-4 align-top font-mono text-xs sm:text-sm ${
                        row.winner === 'A'
                          ? 'bg-emerald-50/70 font-bold text-emerald-950'
                          : 'text-zinc-700'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        {row.winner === 'A' && (
                          <Check className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                        )}
                        <span>{row.productAValue}</span>
                      </div>
                    </td>
                    <td
                      className={`px-4 py-4 align-top font-mono text-xs sm:text-sm ${
                        row.winner === 'B'
                          ? 'bg-emerald-50/70 font-bold text-emerald-950'
                          : 'text-zinc-700'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        {row.winner === 'B' && (
                          <Check className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                        )}
                        <span>{row.productBValue}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Final Verdict */}
        <section className="mt-10 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-emerald-700" aria-hidden="true" />
            <h2 className="text-xl font-bold tracking-tight text-zinc-950">
              Verdict final : {winnerProduct.name}
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700">{duel.verdictSummary}</p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-zinc-200 bg-white p-4">
              <h3 className="text-sm font-bold text-zinc-950">
                Choisissez le {productA.name} si…
              </h3>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-zinc-700">
                {duel.chooseAIf.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-4">
              <h3 className="text-sm font-bold text-zinc-950">
                Choisissez le {productB.name} si…
              </h3>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-zinc-700">
                {duel.chooseBIf.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="mt-6">
          <AffiliateDisclosure />
        </div>
      </div>
    </>
  );
}
