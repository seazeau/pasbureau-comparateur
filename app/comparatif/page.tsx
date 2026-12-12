import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Swords, Trophy } from 'lucide-react';
import { duels } from '@/data/duels';
import { getProductBySlug } from '@/data/products';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Tous nos Duels & Comparatifs Face-à-Face (2026) | QuelTapis',
  description:
    '10 duels détaillés entre les meilleurs tapis de marche et walking pads (WalkingPad A1 Pro vs Domyos W500B, R2 vs Urevo, Z1 vs Citysports...).',
  alternates: {
    canonical: '/comparatif',
  },
};

export default function DuelsIndexPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: 'Duels face-à-face', path: '/comparatif' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
          <Swords className="h-3.5 w-3.5" aria-hidden="true" />
          {duels.length} duels disponibles
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
          Duels face-à-face : trancher entre 2 modèles
        </h1>
        <p className="mt-3 max-w-2xl text-base text-zinc-600">
          Vous hésitez entre deux tapis ? Nos comparatifs directs opposent les modèles les plus
          recherchés critère par critère (bruit, pliage, bande, prix et SAV).
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {duels.map((duel) => {
            const winner = getProductBySlug(duel.winnerSlug);
            return (
              <Link
                key={duel.slug}
                href={`/comparatif/${duel.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-emerald-700"
              >
                <div>
                  <h2 className="text-base font-bold text-zinc-950 group-hover:text-emerald-800">
                    {duel.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                    {duel.intro}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs">
                  {winner && (
                    <span className="inline-flex items-center gap-1 font-medium text-emerald-800">
                      <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                      Gagnant : {winner.name}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 font-semibold text-zinc-900 group-hover:text-emerald-800">
                    Lire le duel
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
