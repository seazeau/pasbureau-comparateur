import Link from 'next/link';
import { Footprints } from 'lucide-react';
import { seoCategories } from '@/data/categories';
import { duels } from '@/data/duels';
import { AffiliateDisclosure } from './AffiliateDisclosure';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2 text-zinc-950">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-950 text-white">
                <Footprints className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold tracking-tight">
                Pas<span className="text-emerald-700">Bureau</span>
              </span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-zinc-600">
              Outil indépendant de comparaison dédié aux tapis de marche sous bureau (walking
              pads) et tapis de course compacts pliables disponibles en France.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-900">
              Outils gratuits
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              <li>
                <Link href="/#comparateur" className="hover:text-emerald-800">
                  Comparateur filtrable
                </Link>
              </li>
              <li>
                <Link href="/trouver-mon-tapis" className="hover:text-emerald-800">
                  Quiz sélecteur rapide
                </Link>
              </li>
              <li>
                <Link href="/calculateur-pas" className="hover:text-emerald-800">
                  Calculateur pas & calories
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-emerald-800">
                  Guides d’achat & entretien
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-900">
              Meilleurs modèles
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              {seoCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/meilleur/${cat.slug}`} className="hover:text-emerald-800">
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-900">
              Duels populaires
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              {duels.map((duel) => (
                <li key={duel.slug}>
                  <Link href={`/comparatif/${duel.slug}`} className="hover:text-emerald-800">
                    {duel.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 space-y-4 border-t border-zinc-200 pt-6">
          <AffiliateDisclosure compact />
          <div className="flex flex-col justify-between gap-2 text-xs text-zinc-400 sm:flex-row">
            <p>© 2026 PasBureau. Prix indicatifs constatés en France.</p>
            <p>Données mises à jour régulièrement — Fait pour décider vite.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
