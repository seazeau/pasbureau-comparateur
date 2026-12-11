'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Ruler, ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Product } from '@/data/types';
import { getBestOffer } from '@/data/products';

interface DeskFitCheckerProps {
  products: Product[];
}

export function DeskFitChecker({ products }: DeskFitCheckerProps) {
  const [userHeightCm, setUserHeightCm] = useState<number>(176);
  const [sofaClearanceCm, setSofaClearanceCm] = useState<number>(14);

  const analysis = useMemo(() => {
    // Elbow height standing ~ 62% of body height + ~12 cm walking pad deck height
    const minDeskHeightCm = Math.round(userHeightCm * 0.62 + 12);
    const minBeltLengthCm =
      userHeightCm >= 186 ? 120 : userHeightCm >= 178 ? 115 : 105;

    const compatible = products
      .filter(
        (p) =>
          p.category !== 'tapis-de-course' &&
          p.specs.foldedHeightCm <= sofaClearanceCm &&
          p.specs.beltLengthCm >= minBeltLengthCm
      )
      .sort((a, b) => b.rating.overall - a.rating.overall);

    return {
      minDeskHeightCm,
      minBeltLengthCm,
      compatible,
    };
  }, [products, userHeightCm, sofaClearanceCm]);

  return (
    <section
      id="verificateur-bureau"
      className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left: Controls */}
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
            <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
            Vérificateur Ergonomie & Rangement
          </div>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950">
            Votre bureau et votre canapé sont-ils compatibles ?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            Ajustez votre taille et l’espace libre sous votre canapé ou lit pour connaître la
            hauteur de bureau requise et les modèles qui passent vraiment.
          </p>

          <div className="mt-6 space-y-5">
            <div>
              <div className="flex items-center justify-between text-xs font-medium">
                <label htmlFor="fit-height" className="text-zinc-700">
                  Votre taille
                </label>
                <span className="font-mono text-sm font-bold text-zinc-950 tabular-nums">
                  {(userHeightCm / 100).toFixed(2).replace('.', ',')} m
                </span>
              </div>
              <input
                id="fit-height"
                type="range"
                min={155}
                max={200}
                step={1}
                value={userHeightCm}
                onChange={(e) => setUserHeightCm(Number(e.target.value))}
                className="mt-2 w-full cursor-pointer"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-zinc-400">
                <span>1,55 m</span>
                <span>1,78 m</span>
                <span>2,00 m</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-medium">
                <label htmlFor="fit-clearance" className="text-zinc-700">
                  Hauteur libre sous votre canapé / lit
                </label>
                <span className="font-mono text-sm font-bold text-emerald-800 tabular-nums">
                  {sofaClearanceCm} cm
                </span>
              </div>
              <input
                id="fit-clearance"
                type="range"
                min={11}
                max={20}
                step={0.5}
                value={sofaClearanceCm}
                onChange={(e) => setSofaClearanceCm(Number(e.target.value))}
                className="mt-2 w-full cursor-pointer"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-zinc-400">
                <span>11 cm (très bas)</span>
                <span>14 cm (standard)</span>
                <span>20 cm (lit haut)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live Measurements & Compatible Models */}
        <div className="space-y-4 lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-950 p-5 text-white">
              <p className="text-xs text-zinc-400">Hauteur bureau assis-debout conseillée</p>
              <p className="mt-1 font-mono text-3xl font-bold tracking-tight tabular-nums text-emerald-400">
                {analysis.minDeskHeightCm} cm
              </p>
              <p className="mt-1.5 text-xs text-zinc-400">
                Inclut +12 cm de surélévation du tapis pour garder les coudes à 90°.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
              <p className="text-xs text-zinc-500">Longueur de bande minimale conseillée</p>
              <p className="mt-1 font-mono text-3xl font-bold tracking-tight tabular-nums text-zinc-950">
                ≥ {analysis.minBeltLengthCm} cm
              </p>
              <p className="mt-1.5 text-xs text-zinc-600">
                Pour marcher naturellement devant votre écran sans regarder vos pieds.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900">
                {analysis.compatible.length > 0 ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    {analysis.compatible.length} modèle
                    {analysis.compatible.length > 1 ? 's' : ''} compatible
                    {analysis.compatible.length > 1 ? 's' : ''} avec vos mesures
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-4 w-4 text-amber-600" aria-hidden="true" />
                    Dégagement très faible ({sofaClearanceCm} cm) : privilégiez un rangement mural
                  </>
                )}
              </p>
              <a
                href="#comparateur"
                className="text-xs font-semibold text-emerald-800 hover:underline"
              >
                Tout voir →
              </a>
            </div>

            {analysis.compatible.length > 0 && (
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {analysis.compatible.slice(0, 3).map((p) => {
                  const best = getBestOffer(p);
                  return (
                    <Link
                      key={p.id}
                      href={`/tapis/${p.slug}`}
                      className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-3 transition-colors hover:border-emerald-700"
                    >
                      <div>
                        <p className="text-xs font-bold text-zinc-950 group-hover:text-emerald-800">
                          {p.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-zinc-500 tabular-nums">
                          {p.specs.foldedHeightCm} cm · bande {p.specs.beltLengthCm} cm
                        </p>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-xs font-semibold">
                        <span className="font-mono text-emerald-800">{best.price} €</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-zinc-400 group-hover:text-emerald-700"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
