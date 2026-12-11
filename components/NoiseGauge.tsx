interface NoiseGaugeProps {
  noiseDb: number;
  compact?: boolean;
}

export function NoiseGauge({ noiseDb, compact = false }: NoiseGaugeProps) {
  // Scale from 40 dB to 64 dB
  const minDb = 40;
  const maxDb = 64;
  const pct = Math.max(4, Math.min(96, ((noiseDb - minDb) / (maxDb - minDb)) * 100));

  const label =
    noiseDb <= 48
      ? 'Ultra-silencieux · Compatible appels visio'
      : noiseDb <= 52
        ? 'Discret · Micro casque recommandé en visio'
        : 'Modéré · Comparable à une conversation calme';

  const toneColor =
    noiseDb <= 48
      ? 'text-emerald-700'
      : noiseDb <= 52
        ? 'text-amber-700'
        : 'text-zinc-700';

  return (
    <div className={compact ? 'space-y-1.5' : 'rounded-xl border border-zinc-200 bg-zinc-50/80 p-4 space-y-2.5'}>
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-zinc-700">Repère acoustique</span>
        <span className={`font-mono font-bold tabular-nums ${toneColor}`}>{noiseDb} dB</span>
      </div>

      <div className="relative h-2.5 w-full rounded-full bg-gradient-to-r from-emerald-500 via-amber-400 to-rose-400">
        <div
          className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-zinc-950 shadow-sm"
          style={{ left: `${pct}%` }}
          aria-hidden="true"
        />
      </div>

      <div className="flex justify-between font-mono text-[10px] text-zinc-400">
        <span>40 dB (chambre)</span>
        <span>48 dB (biblio)</span>
        <span>56 dB (voix)</span>
        <span>64 dB</span>
      </div>

      {!compact && <p className={`text-xs font-medium ${toneColor}`}>{label}</p>}
    </div>
  );
}
