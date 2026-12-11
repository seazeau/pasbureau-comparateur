interface SofaClearanceVisualProps {
  foldedHeightCm: number;
  foldingLabel: string;
}

export function SofaClearanceVisual({
  foldedHeightCm,
  foldingLabel,
}: SofaClearanceVisualProps) {
  const sofaGapCm = 14;
  const fitsUnderSofa = foldedHeightCm < sofaGapCm;
  // Normalize bar height relative to 30 cm max
  const padPx = Math.max(12, Math.min(72, Math.round((foldedHeightCm / 30) * 72)));
  const sofaLinePx = Math.round((sofaGapCm / 30) * 72);

  return (
    <div className="rounded-xl border border-zinc-200 bg-zinc-50/80 p-4">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-zinc-700">Gabarit plié vs canapé standard</span>
        <span
          className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
            fitsUnderSofa
              ? 'bg-emerald-100 text-emerald-900'
              : 'bg-zinc-200 text-zinc-700'
          }`}
        >
          {fitsUnderSofa ? 'Passe sous 14 cm' : 'Rangement mural / lit haut'}
        </span>
      </div>

      {/* Visual Cross-Section Diagram */}
      <div className="relative mt-4 flex h-24 items-end justify-between rounded-lg border border-zinc-200 bg-white px-4 pb-2 pt-4">
        {/* 14cm reference dashed line */}
        <div
          className="pointer-events-none absolute inset-x-3 border-t border-dashed border-emerald-600/70"
          style={{ bottom: `${sofaLinePx + 8}px` }}
        >
          <span className="absolute -top-4 right-0 bg-white px-1 font-mono text-[10px] font-medium text-emerald-700">
            Canapé standard : 14 cm
          </span>
        </div>

        {/* Pad block */}
        <div className="flex items-end gap-3">
          <div
            className={`w-28 rounded-t-md border transition-all ${
              fitsUnderSofa
                ? 'border-emerald-700 bg-emerald-700/15'
                : 'border-zinc-700 bg-zinc-900/15'
            }`}
            style={{ height: `${padPx}px` }}
          />
          <div className="pb-0.5">
            <p className="font-mono text-sm font-bold text-zinc-950 tabular-nums">
              {foldedHeightCm} cm
            </p>
            <p className="text-[11px] text-zinc-500">{foldingLabel}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
