'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, Footprints } from 'lucide-react';
import { seoCategories, filterProductsForCategory } from '@/data/categories';
import { products } from '@/data/products';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-zinc-950 transition-opacity hover:opacity-80"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-950 text-white">
            <Footprints className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-base font-bold tracking-tight">
            Quel<span className="text-emerald-700">Tapis</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-7 md:flex">
          <Link
            href="/#comparateur"
            className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
          >
            Comparateur
          </Link>
          <Link
            href="/trouver-mon-tapis"
            className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
          >
            Quiz
          </Link>
          <Link
            href="/calculateur-pas"
            className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
          >
            Calculateur
          </Link>

          {/* Catégories dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCatOpen(true)}
            onMouseLeave={() => setCatOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCatOpen((prev) => !prev)}
              className="flex items-center gap-1 py-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
              aria-expanded={catOpen}
            >
              Catégories
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            {catOpen && (
              <div className="absolute left-0 top-full w-72 pt-1">
                <div className="rounded-xl border border-zinc-200 bg-white p-1.5 shadow-lg">
                  {seoCategories.map((cat) => {
                    const count = filterProductsForCategory(cat.slug, products).length;
                    return (
                      <Link
                        key={cat.slug}
                        href={`/meilleur/${cat.slug}`}
                        onClick={() => setCatOpen(false)}
                        className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-emerald-800"
                      >
                        <span className="truncate">{cat.title}</span>
                        <span className="shrink-0 rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-500 tabular-nums">
                          {count}
                        </span>
                      </Link>
                    );
                  })}
                  <div className="my-1 border-t border-zinc-100" />
                  <Link
                    href="/comparatif"
                    onClick={() => setCatOpen(false)}
                    className="block rounded-lg px-3 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-zinc-50"
                  >
                    Tous les duels face-à-face →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/guides"
            className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
          >
            Guides
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/trouver-mon-tapis"
            className="rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
          >
            Trouver mon tapis
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav Panel */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            <Link
              href="/#comparateur"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Comparateur
            </Link>
            <Link
              href="/trouver-mon-tapis"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Quiz sélecteur (4 questions)
            </Link>
            <Link
              href="/calculateur-pas"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Calculateur de pas télétravail
            </Link>
            <Link
              href="/guides"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Guides pratiques
            </Link>
            <div className="mt-2 border-t border-zinc-100 pt-2">
              <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Sélections par besoin
              </p>
              {seoCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/meilleur/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
