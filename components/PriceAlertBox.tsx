'use client';

import { useState } from 'react';
import { Bell, CheckCircle2 } from 'lucide-react';

interface PriceAlertBoxProps {
  productName: string;
  currentPrice: number;
}

export function PriceAlertBox({ productName, currentPrice }: PriceAlertBoxProps) {
  const targetPrice = Math.max(129, Math.round((currentPrice * 0.9) / 10) * 10);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-950">
        <div className="flex items-start gap-2">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
          <div>
            <p className="font-semibold">Alerte enregistrée</p>
            <p className="mt-0.5 text-emerald-900/80">
              Vous serez prévenu sur <span className="font-mono">{email}</span> dès que le{' '}
              {productName} passe sous {targetPrice} €.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-zinc-200 bg-zinc-50/80 p-4"
    >
      <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900">
        <Bell className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
        <span>Alerte baisse de prix (&lt; {targetPrice} €)</span>
      </div>
      <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">
        Recevez 1 seul e-mail en cas de promo flash sur {productName}. Zéro spam.
      </p>
      <div className="mt-2.5 flex gap-1.5">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="votre@email.fr"
          aria-label="Votre adresse e-mail pour l'alerte prix"
          className="min-w-0 flex-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-700 focus:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 rounded-lg bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
        >
          M’alerter
        </button>
      </div>
    </form>
  );
}
