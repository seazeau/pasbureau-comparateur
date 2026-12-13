import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Compass,
  Calculator,
  Swords,
  BookOpen,
  CheckCircle2,
  Ruler,
} from 'lucide-react';
import { products } from '@/data/products';
import { seoCategories, filterProductsForCategory } from '@/data/categories';
import { duels } from '@/data/duels';
import { guides } from '@/data/guides';
import { merchantPromos, LAST_PRICE_CHECK_SHORT } from '@/data/promos';
import { ProductComparator } from '@/components/ProductComparator';
import { DeskFitChecker } from '@/components/DeskFitChecker';
import { PromosBanner } from '@/components/PromosBanner';
import {
  EditorialPicksSection,
  EditorialAuthoritySection,
} from '@/components/EditorialSections';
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

      {/* Editorial Split Hero with Parisian Home Office Lifestyle Visual */}
      <section className="border-b border-zinc-200 bg-zinc-50/70">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                Comparateur indépendant · France 2026
              </p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl sm:leading-[1.08]">
                Le bon tapis de marche sous bureau, sans erreur de taille ni de bruit.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                Nous comparons {products.length} walking pads et tapis de course compacts sur les
                mesures qui comptent vraiment : décibels en visio, hauteur pliée sous canapé,
                longueur de bande et prix multi-marchands.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#comparateur"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-800"
                >
                  Ouvrir le comparateur
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/trouver-mon-tapis"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-50"
                >
                  <Compass className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  Quiz 4 questions
                </Link>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-3 border-t border-zinc-200 pt-5">
                <div>
                  <p className="font-mono text-xl font-bold text-zinc-950 tabular-nums">
                    {products.length}
                  </p>
                  <p className="text-xs text-zinc-500">Modèles analysés</p>
                </div>
                <div>
                  <p className="font-mono text-xl font-bold text-zinc-950 tabular-nums">4</p>
                  <p className="text-xs text-zinc-500">Marchands France</p>
                </div>
                <div>
                  <p className="font-mono text-xl font-bold text-emerald-800 tabular-nums">
                    &lt; 50 dB
                  </p>
                  <p className="text-xs text-zinc-500">Repère appels visio</p>
                </div>
              </div>
            </div>

            {/* Editorial Lifestyle Photo + Floating Spec Caption */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-200 shadow-lg">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/hero-workspace.jpg"
                    alt="Bureau assis-debout en chêne avec walking pad pliable ultra-fin en appartement"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200 bg-white/95 px-4 py-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                    Setup type : bureau 124 cm + tapis 47 dB + dalle acoustique 8 mm
                  </span>
                  <a
                    href="#verificateur-bureau"
                    className="inline-flex items-center gap-1 font-semibold text-emerald-800 hover:underline"
                  >
                    <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                    Vérifier mes mesures
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Category Shortcuts with live model counts (quel-canape.fr style) */}
          <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-zinc-200 pt-6">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Par critère :
            </span>
            {seoCategories.map((cat) => {
              const count = filterProductsForCategory(cat.slug, products).length;
              return (
                <Link
                  key={cat.slug}
                  href={`/meilleur/${cat.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-emerald-700 hover:text-emerald-800"
                >
                  <span>{cat.title.replace(/^Meilleur tapis (de marche )?/i, '')}</span>
                  <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-600 tabular-nums">
                    {count}
                  </span>
                </Link>
              );
            })}
            <span className="ml-auto hidden font-mono text-[11px] text-zinc-400 sm:inline">
              Prix relevés le {LAST_PRICE_CHECK_SHORT}
            </span>
          </div>
        </div>
      </section>

      {/* Verified Promos & Discount Codes Strip */}
      <PromosBanner promos={merchantPromos} />

      {/* Editorial Top 3 Picks */}
      <EditorialPicksSection products={products} />

      {/* Main Interactive Comparator (with floating multi-model comparison dock) */}
      <div className="border-t border-zinc-200 bg-zinc-50/40">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <ProductComparator products={products} />
        </div>
      </div>

      {/* Interactive Desk & Sofa Fit Checker */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <DeskFitChecker products={products} />
      </div>

      {/* High-Contrast Dark Editorial Section: 3 Mistakes + Methodology */}
      <EditorialAuthoritySection />

      {/* Decision Tools Highlight */}
      <section className="border-b border-zinc-200 bg-zinc-50/70">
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
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Swords className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <h2 className="text-lg font-bold tracking-tight text-zinc-950">
                  Duels face-à-face
                </h2>
              </div>
              <Link
                href="/comparatif"
                className="text-xs font-semibold text-emerald-800 hover:underline"
              >
                Voir les {duels.length} duels →
              </Link>
            </div>
            <p className="mt-1 text-sm text-zinc-600">
              Nos comparatifs directs critère par critère pour trancher entre deux modèles.
            </p>
            <div className="mt-4 space-y-3">
              {duels.slice(0, 4).map((duel) => (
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
              {guides.slice(0, 4).map((guide) => (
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

      {/* Structured SEO Editorial Summary (Semantic depth without cluttering above-the-fold UX) */}
      <section className="border-t border-zinc-200 bg-zinc-50/60" aria-labelledby="seo-guide-home">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
              L’essentiel à savoir
            </p>
            <h2 id="seo-guide-home" className="mt-1 text-xl font-bold tracking-tight text-zinc-950">
              Bien choisir un tapis de marche sous bureau (walking pad) en 2026
            </h2>
          </div>

          <div className="mt-6 grid gap-6 text-sm leading-relaxed text-zinc-600 md:grid-cols-3">
            <div>
              <h3 className="text-sm font-bold text-zinc-950">
                Walking pad, 2-en-1 ou tapis de course compact ?
              </h3>
              <p className="mt-2">
                Un <strong>walking pad sous bureau</strong> (sans rampe, 11 à 14 cm d’épaisseur,
                vitesse max 6 km/h) est conçu pour marcher 1 à 4 heures par jour en travaillant
                debout. Un <strong>tapis 2-en-1</strong> ajoute une rampe rabattable pour trottiner
                jusqu’à 10–12 km/h, tandis qu’un <strong>tapis de course compact pliable</strong>{' '}
                vise le vrai running (14–16 km/h et inclinaison motorisée).
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-zinc-950">
                Moteur brushless, décibels et confort en appartement
              </h3>
              <p className="mt-2">
                Pour enchaîner les visioconférences sans bruit parasite, privilégiez un{' '}
                <strong>moteur brushless</strong> mesuré sous 49 dB à 2,5 km/h. Sur parquet
                flottant, l’ajout d’un tapis de sol amortissant en caoutchouc réduit les
                vibrations basses fréquences pour les voisins du dessous et protège le revêtement.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-zinc-950">
                Dimensions utiles, poids max et entretien silicone
              </h3>
              <p className="mt-2">
                Conservez idéalement 15 à 20 kg de marge sous la charge maximale annoncée et une
                bande d’au moins 115–120 cm si vous mesurez plus d’1,78 m. Un entretien simple
                (lubrification à l’huile 100 % silicone toutes les 30 h) évite la surchauffe et
                prolonge la durée de vie de plusieurs années.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
