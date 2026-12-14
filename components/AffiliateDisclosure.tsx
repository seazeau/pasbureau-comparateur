import { Info } from 'lucide-react';

interface AffiliateDisclosureProps {
  compact?: boolean;
}

export function AffiliateDisclosure({ compact = false }: AffiliateDisclosureProps) {
  return (
    <p
      className={`flex items-start gap-2 text-zinc-500 ${
        compact ? 'text-xs leading-relaxed' : 'rounded-lg border border-zinc-200 bg-zinc-50/80 px-4 py-3 text-xs leading-relaxed'
      }`}
    >
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
      <span>
        Transparence affiliation : certains liens vers WalkingPad, Decathlon, Amazon ou
        FitnessBoutique sont affiliés. En tant que Partenaire Amazon, QuelTapis réalise un
        bénéfice sur les achats remplissant les conditions requises, sans aucun surcoût pour
        vous — nos classements et notes restent 100 % indépendants.
      </span>
    </p>
  );
}
