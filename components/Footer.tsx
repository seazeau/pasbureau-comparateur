import Link from 'next/link';
import { seoCategories } from '@/data/categories';
import { duels } from '@/data/duels';
import { brandHubs } from '@/data/brands';
import { AffiliateDisclosure } from './AffiliateDisclosure';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block transition-opacity hover:opacity-80">
              <BrandLogo size="sm" />
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-zinc-600">
              Comparateur indépendant dédié aux tapis de marche sous bureau (walking pads) et
              tapis de course compacts pliables en France.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-zinc-500">
              <li>
                <Link href="/methodologie" className="hover:text-emerald-800">
                  Méthodologie de notation
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-emerald-800">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/mentions-legales" className="hover:text-emerald-800">
                  Mentions légales
                </Link>
              </li>
            </ul>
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
                  Calculateur pas &amp; calories
                </Link>
              </li>
              <li>
                <Link href="/#verificateur-bureau" className="hover:text-emerald-800">
                  Vérificateur bureau / canapé
                </Link>
              </li>
              <li>
                <Link href="/codes-promo" className="hover:text-emerald-800">
                  Codes promo &amp; bons plans
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-emerald-800">
                  Guides d’achat &amp; entretien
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
              {duels.slice(0, 5).map((duel) => (
                <li key={duel.slug}>
                  <Link href={`/comparatif/${duel.slug}`} className="hover:text-emerald-800">
                    {duel.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/comparatif"
                  className="text-xs font-semibold text-emerald-800 hover:underline"
                >
                  Voir les {duels.length} duels →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-900">
              Marques comparées
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              {brandHubs.map((brand) => (
                <li key={brand.slug}>
                  <Link href={`/marque/${brand.slug}`} className="hover:text-emerald-800">
                    {brand.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 space-y-4 border-t border-zinc-200 pt-6">
          <AffiliateDisclosure compact />
          <div className="flex flex-col justify-between gap-2 text-xs text-zinc-400 sm:flex-row">
            <p>© 2026 QuelTapis. Prix indicatifs constatés en France.</p>
            <p>Données mises à jour régulièrement — Fait pour décider vite.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
