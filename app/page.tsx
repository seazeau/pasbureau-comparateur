import Link from 'next/link';
import {
  ArrowRight,
  Compass,
  Calculator,
  Swords,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';
import { products } from '@/data/products';
import { seoCategories } from '@/data/categories';
import { duels } from '@/data/duels';
import { guides } from '@/data/guides';
import { ProductComparator } from '@/components/ProductComparator';
import { JsonLd } from '@/components/JsonLd';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export default function HomePage() {
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description:
      'Comparateur indépendant de tapis de marche sous bureau (walking pads) et tapis de course compacts pliables.',
  };

  return (
    <>
      <JsonLd data={websiteJsonLd} />

      {/* Hero Section */}
      <section className="border-b border-zinc-200 bg-zinc-50/60">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
              Comparateur indépendant · France 2026
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl sm:leading-[1.1]">
              Trouvez le tapis de marche sous bureau adapté à votre espace et votre budget.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              Comparez en un coup d’œil les 10 meilleurs walking pads et tapis de course
              compacts pliables sur les vrais critères : hauteur pliée, bruit en décibels,
              taille de bande et prix multi-marchands.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#comparateur"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-800"
              >
                Comparer les 10 modèles
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/trouver-mon-tapis"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-50"
              >
                <Compass className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                Quiz sélecteur (30 s)
              </Link>
              <Link
                href="/calculateur-pas"
                className="inline-flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
                Calculateur de pas
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-zinc-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                Specs vérifiées (dB, cm, kg)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                Offres WalkingPad, Decathlon, Amazon, FitnessBoutique
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                Vrais défauts listés sans filtre
              </span>
            </div>
          </div>

          {/* Quick Category Shortcuts */}
          <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-zinc-200 pt-6">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Accès rapide :
            </span>
            {seoCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/meilleur/${cat.slug}`}
                className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-emerald-700 hover:text-emerald-800"
              >
                {cat.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Main Interactive Comparator */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <ProductComparator products={products} />
      </div>

      {/* Decision Tools Highlight */}
      <section className="border-y border-zinc-200 bg-zinc-50/70">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-xl font-bold tracking-tight text-zinc-950">
                  Vous hésitez encore ? Faites le quiz en 4 questions
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Usage principal, taille, place sous le canapé et budget : notre algorithme
                  isole immédiatement les 2 modèles les plus pertinents pour votre profil.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/trouver-mon-tapis"
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
                >
                  Lancer le sélecteur rapide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900">
                  <Calculator className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-xl font-bold tracking-tight text-zinc-950">
                  Calculateur Télétravail : pas, km et calories
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Combien de pas et de calories représente 1h30 de marche à 2,5 km/h pendant
                  vos réunions ? Simulez vos résultats par jour, semaine et mois.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/calculateur-pas"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50"
                >
                  Ouvrir le calculateur
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Duels & Guides */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Duels */}
          <div>
            <div className="flex items-center gap-2">
              <Swords className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <h2 className="text-lg font-bold tracking-tight text-zinc-950">
                Duels face-à-face
              </h2>
            </div>
            <p className="mt-1 text-sm text-zinc-600">
              Nos comparatifs directs critère par critère pour trancher entre deux modèles.
            </p>
            <div className="mt-4 space-y-3">
              {duels.map((duel) => (
                <Link
                  key={duel.slug}
                  href={`/comparatif/${duel.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-emerald-700"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-950 group-hover:text-emerald-800">
                      {duel.title}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-xs text-zinc-500">{duel.intro}</p>
                  </div>
                  <ArrowRight
                    className="ml-3 h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-700"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Guides */}
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <h2 className="text-lg font-bold tracking-tight text-zinc-950">
                  Guides pratiques
                </h2>
              </div>
              <Link
                href="/guides"
                className="text-xs font-semibold text-emerald-800 hover:underline"
              >
                Tous les guides →
              </Link>
            </div>
            <p className="mt-1 text-sm text-zinc-600">
              L’essentiel pour bien mesurer votre bureau et faire durer votre tapis.
            </p>
            <div className="mt-4 space-y-3">
              {guides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-emerald-700"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-500">
                      <span className="text-emerald-800">{guide.categoryLabel}</span>
                      <span>·</span>
                      <span>{guide.readingTimeMin} min de lecture</span>
                    </div>
                    <h3 className="mt-1 text-sm font-semibold text-zinc-950 group-hover:text-emerald-800">
                      {guide.title}
                    </h3>
                  </div>
                  <ArrowRight
                    className="ml-3 h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-700"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
