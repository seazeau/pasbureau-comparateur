'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Footprints, Flame, Route, Clock, ArrowRight } from 'lucide-react';
import { Product } from '@/data/types';
import { getBestOffer } from '@/data/products';
import { MerchantButton } from './MerchantButton';

interface StepCalculatorProps {
  recommendedProducts: Product[];
}

export function StepCalculator({ recommendedProducts }: StepCalculatorProps) {
  const [minutesPerDay, setMinutesPerDay] = useState<number>(90);
  const [speedKmh, setSpeedKmh] = useState<number>(2.5);
  const [daysPerWeek, setDaysPerWeek] = useState<number>(4);
  const [weightKg, setWeightKg] = useState<number>(72);
  const [inclinePercent, setInclinePercent] = useState<number>(0);

  const results = useMemo(() => {
    const hoursPerDay = minutesPerDay / 60;
    const distanceDayKm = hoursPerDay * speedKmh;

    // Realistic stride length increases slightly with walking speed (0.60m at 1.5 km/h to 0.78m at 5 km/h)
    const strideMeters = 0.56 + speedKmh * 0.045;
    const stepsDay = Math.round((distanceDayKm * 1000) / strideMeters);

    // ACSM walking metabolic equation (VO2 ml/kg/min = 3.5 + 0.1 * speed_m_min + 1.8 * speed_m_min * grade)
    const speedMetersPerMin = (speedKmh * 1000) / 60;
    const grade = inclinePercent / 100;
    const vo2 = 3.5 + 0.1 * speedMetersPerMin + 1.8 * speedMetersPerMin * grade;
    const met = vo2 / 3.5;
    const caloriesDay = Math.round(met * weightKg * hoursPerDay * 1.05);

    const weeksPerMonth = 4.33;

    return {
      day: {
        steps: stepsDay,
        distanceKm: distanceDayKm,
        calories: caloriesDay,
      },
      week: {
        steps: stepsDay * daysPerWeek,
        distanceKm: distanceDayKm * daysPerWeek,
        calories: caloriesDay * daysPerWeek,
      },
      month: {
        steps: Math.round(stepsDay * daysPerWeek * weeksPerMonth),
        distanceKm: distanceDayKm * daysPerWeek * weeksPerMonth,
        calories: Math.round(caloriesDay * daysPerWeek * weeksPerMonth),
      },
    };
  }, [minutesPerDay, speedKmh, daysPerWeek, weightKg, inclinePercent]);

  const speedAdvice =
    speedKmh <= 2.6
      ? 'Zone idéale pour taper au clavier, coder et travailler sur écran sans gêne.'
      : speedKmh <= 3.6
        ? 'Rythme actif parfait pour les appels audio, la lecture ou les réunions sans prise de notes.'
        : 'Marche rapide sportive : idéal hors travail ou pendant un appel mains libres.';

  const formatInt = (n: number) => n.toLocaleString('fr-FR');
  const formatKm = (n: number) =>
    n.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Controls */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 lg:col-span-5">
          <h2 className="text-base font-bold text-zinc-950">Vos paramètres de télétravail</h2>

          <div className="mt-6 space-y-5">
            {/* Minutes per day */}
            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="calc-minutes" className="font-medium text-zinc-700">
                  Temps de marche / jour
                </label>
                <span className="font-mono font-bold text-zinc-950 tabular-nums">
                  {Math.floor(minutesPerDay / 60)}h
                  {minutesPerDay % 60 > 0 ? String(minutesPerDay % 60).padStart(2, '0') : '00'}
                </span>
              </div>
              <input
                id="calc-minutes"
                type="range"
                min={20}
                max={240}
                step={10}
                value={minutesPerDay}
                onChange={(e) => setMinutesPerDay(Number(e.target.value))}
                className="mt-2 w-full cursor-pointer"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-zinc-400">
                <span>20 min</span>
                <span>1h30</span>
                <span>4h00</span>
              </div>
            </div>

            {/* Speed */}
            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="calc-speed" className="font-medium text-zinc-700">
                  Vitesse moyenne
                </label>
                <span className="font-mono font-bold text-emerald-800 tabular-nums">
                  {speedKmh.toFixed(1).replace('.', ',')} km/h
                </span>
              </div>
              <input
                id="calc-speed"
                type="range"
                min={1.5}
                max={5.0}
                step={0.1}
                value={speedKmh}
                onChange={(e) => setSpeedKmh(Number(e.target.value))}
                className="mt-2 w-full cursor-pointer"
              />
              <p className="mt-1.5 text-xs text-zinc-500">{speedAdvice}</p>
            </div>

            {/* Days per week */}
            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="calc-days" className="font-medium text-zinc-700">
                  Jours par semaine
                </label>
                <span className="font-mono font-bold text-zinc-950 tabular-nums">
                  {daysPerWeek} j / sem
                </span>
              </div>
              <input
                id="calc-days"
                type="range"
                min={1}
                max={7}
                step={1}
                value={daysPerWeek}
                onChange={(e) => setDaysPerWeek(Number(e.target.value))}
                className="mt-2 w-full cursor-pointer"
              />
            </div>

            {/* Weight & Incline */}
            <div className="grid grid-cols-2 gap-4 border-t border-zinc-100 pt-4">
              <div>
                <label htmlFor="calc-weight" className="block text-xs font-medium text-zinc-600">
                  Votre poids (kg)
                </label>
                <input
                  id="calc-weight"
                  type="number"
                  min={40}
                  max={140}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Math.max(40, Math.min(140, Number(e.target.value) || 70)))}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 px-3 py-2 font-mono text-sm text-zinc-950 tabular-nums focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="calc-incline" className="block text-xs font-medium text-zinc-600">
                  Inclinaison
                </label>
                <select
                  id="calc-incline"
                  value={inclinePercent}
                  onChange={(e) => setInclinePercent(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-950 focus:border-emerald-700 focus:outline-none"
                >
                  <option value={0}>0 % (plat)</option>
                  <option value={5}>5 % (pente douce)</option>
                  <option value={9}>9 % (pente active)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="flex flex-col justify-between space-y-5 lg:col-span-7">
          {/* Primary Daily Highlight */}
          <div className="rounded-2xl border border-zinc-200 bg-zinc-950 p-6 text-white">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span className="uppercase tracking-wider font-semibold">Estimation par journée</span>
              <span className="inline-flex items-center gap-1 font-mono">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {minutesPerDay} min à {speedKmh.toFixed(1).replace('.', ',')} km/h
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div>
                <p className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <Footprints className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  Pas / jour
                </p>
                <p className="mt-1 font-mono text-3xl font-bold tracking-tight tabular-nums">
                  {formatInt(results.day.steps)}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <Route className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  Distance / jour
                </p>
                <p className="mt-1 font-mono text-3xl font-bold tracking-tight tabular-nums">
                  {formatKm(results.day.distanceKm)}{' '}
                  <span className="text-base font-normal text-zinc-400">km</span>
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <Flame className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  Calories / jour
                </p>
                <p className="mt-1 font-mono text-3xl font-bold tracking-tight tabular-nums">
                  {formatInt(results.day.calories)}{' '}
                  <span className="text-base font-normal text-zinc-400">kcal</span>
                </p>
              </div>
            </div>
          </div>

          {/* Weekly & Monthly Breakdown Table */}
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  <th className="px-5 py-3">Période</th>
                  <th className="px-4 py-3 text-right">Pas cumulés</th>
                  <th className="px-4 py-3 text-right">Distance</th>
                  <th className="px-5 py-3 text-right">Calories</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 font-mono tabular-nums">
                <tr>
                  <td className="px-5 py-3.5 font-sans font-medium text-zinc-900">Par jour</td>
                  <td className="px-4 py-3.5 text-right font-semibold text-zinc-950">
                    {formatInt(results.day.steps)}
                  </td>
                  <td className="px-4 py-3.5 text-right text-zinc-700">
                    {formatKm(results.day.distanceKm)} km
                  </td>
                  <td className="px-5 py-3.5 text-right text-emerald-800 font-semibold">
                    {formatInt(results.day.calories)} kcal
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-sans font-medium text-zinc-900">
                    Par semaine ({daysPerWeek} j)
                  </td>
                  <td className="px-4 py-3.5 text-right font-semibold text-zinc-950">
                    {formatInt(results.week.steps)}
                  </td>
                  <td className="px-4 py-3.5 text-right text-zinc-700">
                    {formatKm(results.week.distanceKm)} km
                  </td>
                  <td className="px-5 py-3.5 text-right text-emerald-800 font-semibold">
                    {formatInt(results.week.calories)} kcal
                  </td>
                </tr>
                <tr className="bg-emerald-50/40">
                  <td className="px-5 py-3.5 font-sans font-bold text-zinc-950">Par mois</td>
                  <td className="px-4 py-3.5 text-right font-bold text-zinc-950">
                    {formatInt(results.month.steps)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-semibold text-zinc-900">
                    {formatKm(results.month.distanceKm)} km
                  </td>
                  <td className="px-5 py-3.5 text-right font-bold text-emerald-800">
                    {formatInt(results.month.calories)} kcal
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs leading-relaxed text-zinc-500">
            Calcul basé sur l’équation métabolique de marche ACSM (prenant en compte la vitesse,
            la pente et votre poids) et une foulée moyenne adaptée à votre allure.
          </p>
        </div>
      </div>

      {/* Rentabilité vs Salle de sport */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
              Rentabilité vs salle de sport
            </p>
            <h2 className="mt-1 text-base font-bold text-zinc-950">
              Un tapis à 399 € est amorti en 11 mois face à un abonnement à 35 €/mois
            </h2>
            <p className="mt-1 text-xs text-zinc-600">
              Sur 24 mois, vous économisez <strong className="text-zinc-950">441 €</strong> tout en
              marchant <strong className="text-zinc-950">{formatInt(results.month.steps * 24)} pas</strong>{' '}
              sans temps de trajet.
            </p>
          </div>
          <div className="flex gap-3 font-mono text-xs tabular-nums">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5">
              <span className="block text-[10px] font-sans text-zinc-500">Salle (24 mois)</span>
              <span className="text-base font-bold text-zinc-900">840 €</span>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5">
              <span className="block text-[10px] font-sans text-emerald-800">Walking pad</span>
              <span className="text-base font-bold text-emerald-900">399 €</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contextual Product Recommendation */}
      <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-zinc-950">
              Modèles recommandés pour atteindre vos {formatInt(results.day.steps)} pas / jour
            </h2>
            <p className="text-xs text-zinc-600">
              {inclinePercent > 0
                ? 'Sélection avec inclinaison intégrée pour reproduire votre simulation en pente.'
                : 'Sélection silencieuse (< 50 dB) conçue pour les sessions quotidiennes sous bureau.'}
            </p>
          </div>
          <Link
            href="/#comparateur"
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:underline"
          >
            Voir tous les modèles
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {recommendedProducts.map((product) => {
            const bestOffer = getBestOffer(product);
            return (
              <div
                key={product.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <Link
                    href={`/tapis/${product.slug}`}
                    className="font-semibold text-zinc-950 hover:text-emerald-800"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    {product.specs.noiseLevelDb} dB · {product.specs.foldedHeightCm} cm plié ·{' '}
                    {product.rating.overall.toFixed(1)}/10
                  </p>
                </div>
                <MerchantButton offer={bestOffer} variant="primary" className="shrink-0" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
