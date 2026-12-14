import { ExternalLink } from 'lucide-react';
import { MerchantName, ProductOffer } from '@/data/types';

interface MerchantButtonProps {
  offer: ProductOffer;
  productSlug?: string;
  variant?: 'primary' | 'secondary' | 'compact';
  showTrust?: boolean;
  className?: string;
}

const merchantBadgeColors: Record<MerchantName, string> = {
  WalkingPad: 'bg-zinc-900 text-white',
  Decathlon: 'bg-sky-700 text-white',
  Amazon: 'bg-amber-500 text-zinc-950',
  FitnessBoutique: 'bg-emerald-700 text-white',
};

export const merchantTrustNote: Record<MerchantName, string> = {
  Decathlon: 'Retrait 1h magasin · SAV 10 ans',
  Amazon: 'Livraison Prime 24h · Retour 30 j',
  WalkingPad: 'Boutique officielle · Garantie UE 2 ans',
  FitnessBoutique: 'Spécialiste Fitness France · Paiement 3×',
};

export function MerchantButton({
  offer,
  productSlug,
  variant = 'primary',
  showTrust = false,
  className = '',
}: MerchantButtonProps) {
  const merchantKey = offer.merchant.toLowerCase().replace(/\s+/g, '');
  const href =
    productSlug && offer.merchant !== 'Amazon'
      ? `/go/${productSlug}/${merchantKey}`
      : offer.affiliateUrl;

  const baseStyles =
    'inline-flex items-center justify-between gap-2.5 rounded-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700';

  const variantStyles = {
    primary:
      'bg-emerald-700 px-3.5 py-2 text-xs sm:text-sm text-white hover:bg-emerald-800 shadow-xs whitespace-nowrap',
    secondary:
      'border border-zinc-200 bg-white px-3 py-2 text-xs sm:text-sm text-zinc-900 hover:border-zinc-300 hover:bg-zinc-50 whitespace-nowrap',
    compact:
      'border border-zinc-200 bg-white px-2.5 py-1.5 text-xs text-zinc-900 hover:border-emerald-700 hover:text-emerald-800 whitespace-nowrap',
  };

  if (showTrust) {
    return (
      <div className="space-y-1">
        <a
          href={href}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        >
          <span className="flex items-center gap-2">
            <span
              className={`inline-block h-2 w-2 shrink-0 rounded-full ${
                variant === 'primary'
                  ? 'bg-emerald-300'
                  : merchantBadgeColors[offer.merchant].split(' ')[0]
              }`}
              aria-hidden="true"
            />
            <span>{offer.merchant}</span>
          </span>
          <span className="flex shrink-0 items-center gap-1 font-mono font-semibold tabular-nums">
            <span>{offer.price} €</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
          </span>
        </a>
        <p className="px-1 text-[11px] text-zinc-500">
          {offer.promoLabel ? (
            <span className="font-medium text-emerald-800">{offer.promoLabel} · </span>
          ) : null}
          {merchantTrustNote[offer.merchant]}
        </p>
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      <span className="flex items-center gap-2">
        <span
          className={`inline-block h-2 w-2 shrink-0 rounded-full ${
            variant === 'primary'
              ? 'bg-emerald-300'
              : merchantBadgeColors[offer.merchant].split(' ')[0]
          }`}
          aria-hidden="true"
        />
        <span>{offer.merchant}</span>
      </span>
      <span className="flex shrink-0 items-center gap-1 font-mono font-semibold tabular-nums">
        <span>{offer.price} €</span>
        <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
      </span>
    </a>
  );
}
