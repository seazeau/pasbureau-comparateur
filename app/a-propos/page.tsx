import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'À propos de QuelTapis — Comparateur Indépendant | QuelTapis',
  description:
    'Pourquoi nous avons créé QuelTapis : aider les télétravailleurs français à choisir un tapis de marche fiable sans erreurs de taille ni de bruit.',
  alternates: {
    canonical: '/a-propos',
  },
};

export default function AboutPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: 'À propos', path: '/a-propos' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
          À propos
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
          Pourquoi QuelTapis existe
        </h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-700 sm:text-base">
          <p>
            Acheter un tapis de marche sous bureau (walking pad) en ligne ressemble vite à un
            parcours du combattant : fiches produits traduites à la va-vite, puissances moteur
            gonflées, dimensions de bande floues et avis sponsorisés partout.
          </p>
          <p>
            <strong>QuelTapis</strong> a été conçu comme un outil d’aide à la décision rapide,
            sans blabla : nous normalisons les vraies caractéristiques techniques (hauteur pliée
            en cm, niveau sonore en dB, surface utile de la bande, poids maximal réel et SAV en
            France) pour vous permettre de comparer objectivement en moins de deux minutes.
          </p>
          <p>
            Pour toute correction technique, suggestion de modèle ou partenariat éditorial,
            écrivez-nous à{' '}
            <a
              href="mailto:contact@queltapis.fr"
              className="font-medium text-emerald-800 underline"
            >
              contact@queltapis.fr
            </a>
            .
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/methodologie"
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800"
          >
            Découvrir notre méthodologie
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/mentions-legales"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-900 hover:bg-zinc-50"
          >
            Mentions légales & affiliation
          </Link>
        </div>
      </article>
    </>
  );
}
