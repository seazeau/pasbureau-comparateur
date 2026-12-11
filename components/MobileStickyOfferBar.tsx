import { ProductOffer } from '@/data/types';
import { MerchantButton } from './MerchantButton';

interface MobileStickyOfferBarProps {
  productName: string;
  bestOffer: ProductOffer;
}

export function MobileStickyOfferBar({
  productName,
  bestOffer,
}: MobileStickyOfferBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-zinc-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-zinc-950">{productName}</p>
          <p className="text-[11px] text-zinc-500">Meilleure offre constatée</p>
        </div>
        <MerchantButton offer={bestOffer} variant="primary" className="shrink-0" />
      </div>
    </div>
  );
}
