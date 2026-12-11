'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  SlidersHorizontal,
  RotateCcw,
  LayoutGrid,
  Table2,
  Volume2,
  Ruler,
  Gauge,
  Weight,
  TrendingUp,
  ArrowRight,
  Check,
} from 'lucide-react';
import { Product, ProductCategory } from '@/data/types';
import {
  getBestOffer,
  getCategoryLabel,
  getFoldingLabel,
  getInclineLabel,
} from '@/data/products';
import { MerchantButton } from './MerchantButton';
import { AffiliateDisclosure } from './AffiliateDisclosure';

interface ProductComparatorProps {
  products: Product[];
}

type SortOption = 'rating' | 'price-asc' | 'quietest' | 'compact';
type InclineFilter = 'all' | 'with' | 'without';

export function ProductComparator({ products }: ProductComparatorProps) {
  const [category, setCategory] = useState<'all' | ProductCategory>('all');
  const [maxPrice, setMaxPrice] = useState<number>(750);
  const [underSofa, setUnderSofa] = useState<boolean>(false);
  const [inclineFilter, setInclineFilter] = useState<InclineFilter>('all');
  const [minWeightKg, setMinWeightKg] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>('rating');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  const hasActiveFilters =
    category !== 'all' ||
    maxPrice < 750 ||
    underSofa ||
    inclineFilter !== 'all' ||
    minWeightKg > 0;

  const resetFilters = () => {
    setCategory('all');
    setMaxPrice(750);
    setUnderSofa(false);
    setInclineFilter('all');
    setMinWeightKg(0);
    setSortBy('rating');
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (category !== 'all' && p.category !== category) return false;
        if (p.price > maxPrice) return false;
        if (underSofa && p.specs.foldedHeightCm >= 14) return false;
        if (inclineFilter === 'with' && p.specs.incline === 'aucune') return false;
        if (inclineFilter === 'without' && p.specs.incline !== 'aucune') return false;
        if (minWeightKg > 0 && p.specs.maxWeightKg < minWeightKg) return false;
        return true;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'price-asc':
            return a.price - b.price;
          case 'quietest':
            return a.specs.noiseLevelDb - b.specs.noiseLevelDb || b.rating.silence - a.rating.silence;
          case 'compact':
            return (
              a.specs.foldedHeightCm - b.specs.foldedHeightCm ||
              b.rating.compactness - a.rating.compactness
            );
          case 'rating':
          default:
            return b.rating.overall - a.rating.overall;
        }
      });
  }, [products, category, maxPrice, underSofa, inclineFilter, minWeightKg, sortBy]);

  return (
    <section id="comparateur" className="scroll-mt-20">
      {/* Filter Bar */}
      <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-zinc-950">
              Filtrer les {products.length} modèles testés
            </h2>
            <span className="rounded-md bg-zinc-200/80 px-2 py-0.5 font-mono text-xs font-medium text-zinc-700 tabular-nums">
              {filteredProducts.length} résultat{filteredProducts.length > 1 ? 's' : ''}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Réinitialiser
              </button>
            )}

            {/* View mode switcher on desktop */}
            <div className="hidden items-center rounded-lg border border-zinc-200 bg-white p-0.5 lg:inline-flex">
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  viewMode === 'cards'
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
                aria-pressed={viewMode === 'cards'}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                Cartes
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  viewMode === 'table'
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
                aria-pressed={viewMode === 'table'}
              >
                <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
                Tableau
              </button>
            </div>
          </div>
        </div>

        {/* Filter Controls Grid */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {/* Category */}
          <div>
            <label
              htmlFor="filter-category"
              className="block text-xs font-medium text-zinc-600"
            >
              Catégorie
            </label>
            <select
              id="filter-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as 'all' | ProductCategory)}
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-700 focus:outline-none"
            >
              <option value="all">Toutes catégories</option>
              <option value="walking-pad">Walking Pad (marche)</option>
              <option value="2-en-1">2-en-1 (marche + course)</option>
              <option value="tapis-de-course">Tapis de course compact</option>
            </select>
          </div>

          {/* Budget Max Slider */}
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="filter-budget" className="text-xs font-medium text-zinc-600">
                Budget max
              </label>
              <span className="font-mono text-xs font-semibold text-zinc-950 tabular-nums">
                {maxPrice === 750 ? 'Tous prix' : `≤ ${maxPrice} €`}
              </span>
            </div>
            <input
              id="filter-budget"
              type="range"
              min={200}
              max={750}
              step={25}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="mt-3 w-full cursor-pointer"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-zinc-400">
              <span>200 €</span>
              <span>450 €</span>
              <span>750 €</span>
            </div>
          </div>

          {/* Inclinaison */}
          <div>
            <label
              htmlFor="filter-incline"
              className="block text-xs font-medium text-zinc-600"
            >
              Inclinaison
            </label>
            <select
              id="filter-incline"
              value={inclineFilter}
              onChange={(e) => setInclineFilter(e.target.value as InclineFilter)}
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-700 focus:outline-none"
            >
              <option value="all">Peu importe</option>
              <option value="with">Avec inclinaison</option>
              <option value="without">Sans inclinaison (plat)</option>
            </select>
          </div>

          {/* Poids Max Utilisateur */}
          <div>
            <label
              htmlFor="filter-weight"
              className="block text-xs font-medium text-zinc-600"
            >
              Poids max supporté
            </label>
            <select
              id="filter-weight"
              value={minWeightKg}
              onChange={(e) => setMinWeightKg(Number(e.target.value))}
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-700 focus:outline-none"
            >
              <option value={0}>Tous (105 kg+)</option>
              <option value={110}>≥ 110 kg</option>
              <option value={120}>≥ 120 kg</option>
              <option value={130}>≥ 130 kg (grands gabarits)</option>
            </select>
          </div>

          {/* Sort */}
          <div>
            <label htmlFor="filter-sort" className="block text-xs font-medium text-zinc-600">
              Trier par
            </label>
            <select
              id="filter-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-900 focus:border-emerald-700 focus:outline-none"
            >
              <option value="rating">Note globale (/10)</option>
              <option value="price-asc">Prix croissant</option>
              <option value="quietest">Plus silencieux (dB)</option>
              <option value="compact">Plus compact (cm)</option>
            </select>
          </div>
        </div>

        {/* Toggle Under Sofa (< 14 cm) */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-4">
          <button
            type="button"
            id="toggle-under-sofa"
            role="switch"
            aria-checked={underSofa}
            onClick={() => setUnderSofa((prev) => !prev)}
            className={`inline-flex items-center gap-2.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
              underSofa
                ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
            }`}
          >
            <span
              className={`flex h-4 w-4 items-center justify-center rounded border ${
                underSofa
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : 'border-zinc-300 bg-white'
              }`}
            >
              {underSofa && <Check className="h-3 w-3" aria-hidden="true" />}
            </span>
            <span>Passe sous un canapé / lit (hauteur pliée &lt; 14 cm)</span>
          </button>

          <p className="text-xs text-zinc-500">
            Astuce : comparez la longueur de bande si vous mesurez plus d’1,80 m.
          </p>
        </div>
      </div>

      {/* Results */}
      {filteredProducts.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 px-6 py-12 text-center">
          <p className="text-base font-semibold text-zinc-900">
            Aucun modèle ne combine exactement tous ces critères.
          </p>
          <p className="mt-1 text-sm text-zinc-600">
            Essayez d’augmenter légèrement le budget ou de désactiver le filtre hauteur &lt; 14 cm.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Voir tous les modèles
          </button>
        </div>
      ) : viewMode === 'table' ? (
        /* Desktop Comparative Table View */
        <div className="mt-6 hidden overflow-x-auto rounded-2xl border border-zinc-200 bg-white lg:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50/80 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                <th className="px-4 py-3.5">Modèle</th>
                <th className="px-3 py-3.5">Note</th>
                <th className="px-3 py-3.5">Hauteur pliée</th>
                <th className="px-3 py-3.5">Bruit</th>
                <th className="px-3 py-3.5">Vitesse</th>
                <th className="px-3 py-3.5">Bande</th>
                <th className="px-3 py-3.5">Inclinaison</th>
                <th className="px-3 py-3.5">Poids max</th>
                <th className="px-4 py-3.5 text-right">Meilleure offre</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {filteredProducts.map((product) => {
                const bestOffer = getBestOffer(product);
                return (
                  <tr key={product.id} className="transition-colors hover:bg-zinc-50/70">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <Link
                            href={`/tapis/${product.slug}`}
                            className="font-semibold text-zinc-950 hover:text-emerald-800"
                          >
                            {product.name}
                          </Link>
                          <div className="mt-0.5 flex items-center gap-2 text-xs text-zinc-500">
                            <span>{getCategoryLabel(product.category)}</span>
                            <span>·</span>
                            <span className="font-medium text-emerald-800">{product.bestFor}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-4 font-mono font-bold text-zinc-950 tabular-nums">
                      {product.rating.overall.toFixed(1)}
                      <span className="text-xs font-normal text-zinc-400">/10</span>
                    </td>
                    <td className="px-3 py-4 font-mono text-xs text-zinc-800 tabular-nums">
                      <div className="font-semibold">{product.specs.foldedHeightCm} cm</div>
                      <div className="text-zinc-500">{getFoldingLabel(product.specs.foldingType)}</div>
                    </td>
                    <td className="px-3 py-4 font-mono text-xs font-medium text-zinc-800 tabular-nums">
                      {product.specs.noiseLevelDb} dB
                    </td>
                    <td className="px-3 py-4 font-mono text-xs font-medium text-zinc-800 tabular-nums">
                      {product.specs.maxSpeedKmh} km/h
                    </td>
                    <td className="px-3 py-4 font-mono text-xs text-zinc-700 tabular-nums">
                      {product.specs.beltLengthCm} × {product.specs.beltWidthCm} cm
                    </td>
                    <td className="px-3 py-4 text-xs text-zinc-700">
                      {getInclineLabel(product.specs.incline, product.specs.inclinePercent)}
                    </td>
                    <td className="px-3 py-4 font-mono text-xs text-zinc-700 tabular-nums">
                      {product.specs.maxWeightKg} kg
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex flex-col items-end gap-1.5">
                        <MerchantButton offer={bestOffer} variant="primary" className="min-w-[185px]" />
                        <Link
                          href={`/tapis/${product.slug}`}
                          className="text-xs font-medium text-zinc-500 hover:text-zinc-900"
                        >
                          Fiche complète →
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : null}

      {/* Cards Grid (always shown on mobile/tablet, and on desktop when cards mode is active) */}
      {filteredProducts.length > 0 && (
        <div
          className={`mt-6 grid gap-5 md:grid-cols-2 ${
            viewMode === 'table' ? 'lg:hidden' : 'lg:grid-cols-2'
          }`}
        >
          {filteredProducts.map((product) => {
            const sortedOffers = [...product.offers].sort((a, b) => a.price - b.price);
            return (
              <article
                key={product.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 transition-shadow hover:shadow-md"
              >
                <div>
                  {/* Top row: Category + Best For + Score */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700">
                        {getCategoryLabel(product.category)}
                      </span>
                      <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800">
                        Idéal : {product.bestFor}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-baseline gap-0.5 rounded-lg bg-zinc-950 px-2.5 py-1 font-mono text-white tabular-nums">
                      <span className="text-sm font-bold">{product.rating.overall.toFixed(1)}</span>
                      <span className="text-[10px] text-zinc-400">/10</span>
                    </div>
                  </div>

                  {/* Product Visual + Title */}
                  <div className="mt-4 flex gap-4">
                    <Link
                      href={`/tapis/${product.slug}`}
                      className="relative h-24 w-32 shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="128px"
                        className="object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-zinc-500">{product.brand}</p>
                      <h3 className="mt-0.5 text-lg font-bold tracking-tight text-zinc-950">
                        <Link href={`/tapis/${product.slug}`} className="hover:text-emerald-800">
                          {product.name}
                        </Link>
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                        {product.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Key Specs Grid */}
                  <dl className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-zinc-100 bg-zinc-50/80 p-3 text-xs">
                    <div>
                      <dt className="flex items-center gap-1 text-[11px] text-zinc-500">
                        <Ruler className="h-3 w-3" aria-hidden="true" />
                        Plié
                      </dt>
                      <dd className="mt-0.5 font-mono font-semibold text-zinc-950 tabular-nums">
                        {product.specs.foldedHeightCm} cm
                      </dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1 text-[11px] text-zinc-500">
                        <Volume2 className="h-3 w-3" aria-hidden="true" />
                        Bruit
                      </dt>
                      <dd className="mt-0.5 font-mono font-semibold text-zinc-950 tabular-nums">
                        {product.specs.noiseLevelDb} dB
                      </dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1 text-[11px] text-zinc-500">
                        <Gauge className="h-3 w-3" aria-hidden="true" />
                        Vitesse
                      </dt>
                      <dd className="mt-0.5 font-mono font-semibold text-zinc-950 tabular-nums">
                        {product.specs.maxSpeedKmh} km/h
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-zinc-500">Bande</dt>
                      <dd className="mt-0.5 font-mono font-medium text-zinc-800 tabular-nums">
                        {product.specs.beltLengthCm}×{product.specs.beltWidthCm} cm
                      </dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1 text-[11px] text-zinc-500">
                        <Weight className="h-3 w-3" aria-hidden="true" />
                        Poids max
                      </dt>
                      <dd className="mt-0.5 font-mono font-medium text-zinc-800 tabular-nums">
                        {product.specs.maxWeightKg} kg
                      </dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1 text-[11px] text-zinc-500">
                        <TrendingUp className="h-3 w-3" aria-hidden="true" />
                        Inclinaison
                      </dt>
                      <dd className="mt-0.5 font-medium text-zinc-800">
                        {getInclineLabel(product.specs.incline, product.specs.inclinePercent)}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Offers + Link to product page */}
                <div className="mt-5 border-t border-zinc-100 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {sortedOffers.map((offer, idx) => (
                      <MerchantButton
                        key={`${product.id}-${offer.merchant}`}
                        offer={offer}
                        variant={idx === 0 ? 'primary' : 'secondary'}
                        className="flex-1 min-w-[165px]"
                      />
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-zinc-500">
                      Pliage : <strong className="font-medium text-zinc-700">{getFoldingLabel(product.specs.foldingType)}</strong>
                    </span>
                    <Link
                      href={`/tapis/${product.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-zinc-900 hover:text-emerald-800"
                    >
                      Avis & fiche complète
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="mt-6">
        <AffiliateDisclosure />
      </div>
    </section>
  );
}
