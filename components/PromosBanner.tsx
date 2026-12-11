'use client';

import { useState } from 'react';
import { Tag, Copy, Check, ExternalLink } from 'lucide-react';
import { MerchantPromo, LAST_PRICE_CHECK_SHORT } from '@/data/promos';

interface PromosBannerProps {
  promos: MerchantPromo[];
}

export function PromosBanner({ promos }: PromosBannerProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      setCopiedId(id);
    }
  };

  return (
    <section aria-labelledby="promos-heading" className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800">
              <Tag className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <h2 id="promos-heading" className="text-sm font-bold text-zinc-950">
              Promos &amp; codes promo vérifiés en cours
            </h2>
          </div>
          <span className="font-mono text-[11px] text-zinc-500">
            Offres vérifiées le {LAST_PRICE_CHECK_SHORT} · Liens affiliés
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {promos.map((promo) => {
            const isCopied = copiedId === promo.id;
            return (
              <div
                key={promo.id}
                className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 transition-colors hover:border-emerald-700/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-zinc-950">{promo.merchant}</span>
                    <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-900">
                      {promo.badge}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-semibold leading-snug text-zinc-900">
                    {promo.title}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">
                    {promo.detail}
                  </p>
                </div>

                <div className="mt-3.5 space-y-2 border-t border-zinc-200/70 pt-3">
                  {promo.code && (
                    <button
                      type="button"
                      onClick={() => handleCopy(promo.id, promo.code!)}
                      className="flex w-full items-center justify-between rounded-lg border border-dashed border-emerald-700/50 bg-emerald-50/60 px-2.5 py-1.5 font-mono text-xs font-bold text-emerald-900 transition-colors hover:bg-emerald-100/70"
                    >
                      <span>{promo.code}</span>
                      <span className="inline-flex items-center gap-1 font-sans text-[10px] font-semibold">
                        {isCopied ? (
                          <>
                            <Check className="h-3 w-3" aria-hidden="true" />
                            Copié
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            Copier
                          </>
                        )}
                      </span>
                    </button>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-zinc-400">
                      Jusqu’au {promo.validUntil.slice(0, 5)}
                    </span>
                    <a
                      href={promo.affiliateUrl}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:underline"
                    >
                      Voir l’offre
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
