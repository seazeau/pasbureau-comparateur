import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Lightbulb, Award, HelpCircle, ExternalLink } from 'lucide-react';
import { guides, getGuideBySlug } from '@/data/guides';
import { getProductBySlug, getBestOffer } from '@/data/products';
import { MerchantButton } from '@/components/MerchantButton';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { JsonLd } from '@/components/JsonLd';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  SITE_NAME,
  SITE_URL,
} from '@/lib/seo';

interface GuideDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: GuideDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
  };
}

export default async function GuideDetailPage({ params }: GuideDetailPageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const jsonLd: Record<string, unknown>[] = [
    buildBreadcrumbJsonLd([
      { name: 'Accueil', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: guide.title, path: `/guides/${guide.slug}` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.metaDescription,
      dateModified: guide.updatedAt,
      datePublished: guide.updatedAt,
      author: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
      },
      mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
    },
  ];

  if (guide.faq && guide.faq.length > 0) {
    jsonLd.push(buildFaqJsonLd(guide.faq));
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <nav aria-label="Fil d'Ariane" className="text-xs text-zinc-500">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-zinc-900">
                Accueil
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/guides" className="hover:text-zinc-900">
                Guides
              </Link>
            </li>
            <li>/</li>
            <li className="truncate font-medium text-zinc-900">{guide.categoryLabel}</li>
          </ol>
        </nav>

        <header className="mt-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
            {guide.categoryLabel} · {guide.readingTimeMin} min de lecture · Mis à jour le{' '}
            {guide.updatedAt}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            {guide.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-zinc-600">{guide.excerpt}</p>
        </header>

        {/* Quick Table of Contents for long pillar guides */}
        {guide.sections.length >= 4 && (
          <nav
            aria-label="Sommaire du guide"
            className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Sommaire
            </p>
            <ol className="mt-2.5 space-y-1.5 text-xs font-medium text-zinc-700">
              {guide.sections.map((section, idx) => (
                <li key={section.heading}>
                  <a href={`#section-${idx + 1}`} className="hover:text-emerald-800 hover:underline">
                    {section.heading}
                  </a>
                </li>
              ))}
              {guide.recommendations && guide.recommendations.length > 0 && (
                <li>
                  <a href="#recommandations" className="font-semibold text-emerald-800 hover:underline">
                    Nos choix recommandés par profil →
                  </a>
                </li>
              )}
            </ol>
          </nav>
        )}

        <div className="mt-8 space-y-8 border-t border-zinc-200 pt-8">
          {guide.sections.map((section, idx) => (
            <section key={section.heading} id={`section-${idx + 1}`} className="scroll-mt-24">
              <h2 className="text-xl font-bold tracking-tight text-zinc-950">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-700 sm:text-base">
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
              {section.tip && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-sm text-emerald-950">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <p>{section.tip}</p>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Optional Accessory Affiliate CTA (acoustic mats, silicone lubricant, etc.) */}
        {guide.accessoryCta && (
          <section className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-xs font-semibold text-emerald-800">
                  Accessoire recommandé · {guide.accessoryCta.priceHint}
                </span>
                <h2 className="mt-1 text-base font-bold text-zinc-950">
                  {guide.accessoryCta.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                  {guide.accessoryCta.description}
                </p>
              </div>
              <a
                href={guide.accessoryCta.url}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-800 whitespace-nowrap"
              >
                {guide.accessoryCta.buttonLabel}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-3">
              <AffiliateDisclosure compact />
            </div>
          </section>
        )}

        {/* Profile-based Product Recommendations */}
        {guide.recommendations && guide.recommendations.length > 0 && (
          <section id="recommandations" className="mt-12 scroll-mt-24 border-t border-zinc-200 pt-10">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-emerald-700" aria-hidden="true" />
              <h2 className="text-xl font-bold tracking-tight text-zinc-950">
                Quel modèle choisir selon votre profil ?
              </h2>
            </div>
            <p className="mt-1.5 text-sm text-zinc-600">
              Notre synthèse directe issue de nos 27 modèles comparés en France.
            </p>

            <div className="mt-5 space-y-3">
              {guide.recommendations.map((rec) => {
                const product = getProductBySlug(rec.productSlug);
                if (!product) return null;
                const bestOffer = getBestOffer(product);
                return (
                  <div
                    key={rec.productSlug}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                        {rec.profile}
                      </span>
                      <h3 className="mt-1 text-base font-bold text-zinc-950">
                        <Link href={`/tapis/${product.slug}`} className="hover:text-emerald-800">
                          {product.name}
                        </Link>{' '}
                        <span className="font-mono text-xs font-semibold text-zinc-500">
                          ({product.rating.overall.toFixed(1)}/10)
                        </span>
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600">{rec.why}</p>
                    </div>

                    <div className="flex shrink-0 flex-col items-stretch gap-1.5 sm:items-end">
                      <MerchantButton
                        offer={bestOffer}
                        productSlug={product.slug}
                        variant="primary"
                        className="min-w-[175px]"
                      />
                      <Link
                        href={`/tapis/${product.slug}`}
                        className="text-center text-xs font-semibold text-zinc-600 hover:text-emerald-800 sm:text-right"
                      >
                        Voir la fiche complète →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4">
              <AffiliateDisclosure compact />
            </div>
          </section>
        )}

        {/* Structured FAQ */}
        {guide.faq && guide.faq.length > 0 && (
          <section className="mt-12 border-t border-zinc-200 pt-10" aria-labelledby="guide-faq">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <h2 id="guide-faq" className="text-xl font-bold tracking-tight text-zinc-950">
                Questions fréquentes
              </h2>
            </div>
            <div className="mt-4 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white">
              {guide.faq.map((item, idx) => (
                <div key={idx} className="p-5">
                  <h3 className="text-sm font-semibold text-zinc-950">{item.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
          <div>
            <h2 className="text-base font-bold text-zinc-950">Prêt à choisir votre modèle ?</h2>
            <p className="mt-1 text-xs text-zinc-600">
              Utilisez notre comparateur filtrable ou le quiz en 4 questions.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/trouver-mon-tapis"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              Lancer le quiz
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/#comparateur"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 hover:bg-zinc-50"
            >
              Comparateur
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
