'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Scan, Eye, Ruler, Volume2, Maximize2 } from 'lucide-react';
import { Product } from '@/data/types';

interface ProductProjectionHeroProps {
  product: Product;
}

export function ProductProjectionHero({ product }: ProductProjectionHeroProps) {
  const [arOverlay, setArOverlay] = useState<boolean>(true);

  return (
    <div className="relative mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
      <div className="relative aspect-[16/10] w-full">
        <Image
          src={product.image}
          alt={`${product.name} mis en situation dans un intérieur`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover"
        />

        {/* Top bar: In-situ label + AR Projection toggle */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            Mise en situation · Intérieur
          </span>

          <button
            type="button"
            onClick={() => setArOverlay((prev) => !prev)}
            aria-pressed={arOverlay}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md transition-colors ${
              arOverlay
                ? 'bg-emerald-700/90 text-white hover:bg-emerald-800'
                : 'bg-white/90 text-zinc-900 hover:bg-white'
            }`}
          >
            {arOverlay ? (
              <>
                <Scan className="h-3.5 w-3.5" aria-hidden="true" />
                Repères AR actifs
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Afficher cotes AR
              </>
            )}
          </button>
        </div>

        {/* Subtle Architectural AR Spatial Guides */}
        {arOverlay && (
          <>
            {/* Translucent corner viewfinder brackets */}
            <div
              className="pointer-events-none absolute inset-6 border border-white/25 rounded-xl"
              aria-hidden="true"
            >
              <span className="absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-emerald-400 rounded-tl-md" />
              <span className="absolute -right-px -top-px h-4 w-4 border-r-2 border-t-2 border-emerald-400 rounded-tr-md" />
              <span className="absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-emerald-400 rounded-bl-md" />
              <span className="absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-emerald-400 rounded-br-md" />
            </div>

            {/* Bottom AR Dimension HUD */}
            <div className="absolute inset-x-3 bottom-3 grid grid-cols-3 gap-2 rounded-xl border border-white/15 bg-zinc-950/75 p-2.5 text-white backdrop-blur-md sm:px-4 sm:py-3">
              <div>
                <p className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-zinc-300">
                  <Maximize2 className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                  Emprise au sol
                </p>
                <p className="mt-0.5 font-mono text-xs font-bold tabular-nums sm:text-sm">
                  {product.specs.unfoldedDimensionsCm.split('×').slice(0, 2).join('×').trim()} cm
                </p>
              </div>
              <div className="border-x border-white/15 px-2 sm:px-3">
                <p className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-zinc-300">
                  <Ruler className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                  Hauteur pliée
                </p>
                <p className="mt-0.5 font-mono text-xs font-bold text-emerald-300 tabular-nums sm:text-sm">
                  {product.specs.foldedHeightCm} cm
                </p>
              </div>
              <div className="pl-1 sm:pl-2">
                <p className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-zinc-300">
                  <Volume2 className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                  Bruit en pièce
                </p>
                <p className="mt-0.5 font-mono text-xs font-bold tabular-nums sm:text-sm">
                  {product.specs.noiseLevelDb} dB
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
