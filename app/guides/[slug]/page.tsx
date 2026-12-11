import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Lightbulb } from 'lucide-react';
import { guides, getGuideBySlug } from '@/data/guides';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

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

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: 'Guides', path: '/guides' },
    { name: guide.title, path: `/guides/${guide.slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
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
            {guide.categoryLabel} · {guide.readingTimeMin} min de lecture
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            {guide.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-zinc-600">{guide.excerpt}</p>
        </header>

        <div className="mt-8 space-y-8 border-t border-zinc-200 pt-8">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-bold tracking-tight text-zinc-950">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-700 sm:text-base">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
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
