import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { guides } from '@/data/guides';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Guides Pratiques : Choisir, Installer & Entretenir son Walking Pad | QuelTapis',
  description:
    'Nos guides concrets et chiffrés pour choisir la bonne taille de bande, régler votre bureau assis-debout et lubrifier votre tapis de marche.',
  alternates: {
    canonical: '/guides',
  },
};

export default function GuidesIndexPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: 'Guides', path: '/guides' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
          Ressources pratiques
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
          Guides d’achat & entretien
        </h1>
        <p className="mt-3 text-base text-zinc-600">
          Sans blabla : les mesures, réglages ergonomiques et gestes d’entretien pour réussir
          votre installation de marche au bureau.
        </p>

        <div className="mt-8 space-y-4">
          {guides.map((guide) => (
            <article
              key={guide.slug}
              className="group rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-emerald-700"
            >
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <BookOpen className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                <span className="font-semibold text-emerald-800">{guide.categoryLabel}</span>
                <span>·</span>
                <span>{guide.readingTimeMin} min de lecture</span>
              </div>
              <h2 className="mt-2 text-xl font-bold text-zinc-950 group-hover:text-emerald-800">
                <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{guide.excerpt}</p>
              <Link
                href={`/guides/${guide.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 group-hover:text-emerald-800"
              >
                Lire le guide
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
