'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, RotateCcw, CheckCircle2, Sparkles } from 'lucide-react';
import { Product } from '@/data/types';
import { getCategoryLabel, getFoldingLabel, getInclineLabel } from '@/data/products';
import { MerchantButton } from './MerchantButton';
import { AffiliateDisclosure } from './AffiliateDisclosure';

interface QuizSelectorProps {
  products: Product[];
}

type UsageAnswer = 'teletravail' | 'visio-silence' | 'marche-jogging' | 'running' | 'inclinaison';
type HeightAnswer = 'under-175' | '175-185' | 'over-185';
type StorageAnswer = 'under-sofa' | 'fold-180' | 'dedicated';
type BudgetAnswer = 260 | 400 | 500 | 1000;

interface QuizAnswers {
  usage?: UsageAnswer;
  height?: HeightAnswer;
  storage?: StorageAnswer;
  budget?: BudgetAnswer;
}

const QUESTIONS = [
  {
    key: 'usage' as const,
    step: 1,
    title: 'Quel sera votre usage principal ?',
    subtitle: 'Cela détermine la catégorie, la vitesse et le niveau sonore prioritaire.',
    options: [
      {
        value: 'teletravail' as UsageAnswer,
        label: 'Marcher sous le bureau en travaillant',
        desc: '1 à 3 heures par jour entre 2 et 4 km/h.',
      },
      {
        value: 'visio-silence' as UsageAnswer,
        label: 'Télétravail avec appels visio fréquents',
        desc: 'Priorité absolue au silence (< 49 dB) et au confort.',
      },
      {
        value: 'inclinaison' as UsageAnswer,
        label: 'Marche inclinée & dépense calorique',
        desc: 'Envie de marcher en pente pour brûler plus sans courir.',
      },
      {
        value: 'marche-jogging' as UsageAnswer,
        label: 'Marche au bureau + jogging léger le soir',
        desc: 'Format 2-en-1 avec rampe rabattable jusqu’à 12 km/h.',
      },
      {
        value: 'running' as UsageAnswer,
        label: 'Vraie course à pied à la maison',
        desc: 'Séances cardio jusqu’à 16 km/h et grande bande de course.',
      },
    ],
  },
  {
    key: 'height' as const,
    step: 2,
    title: 'Quelle est votre taille ?',
    subtitle: 'Permet d’éviter une bande de marche trop courte pour votre foulée.',
    options: [
      {
        value: 'under-175' as HeightAnswer,
        label: 'Moins d’1,75 m',
        desc: 'Toutes les longueurs de bande (105 cm et +) conviennent.',
      },
      {
        value: '175-185' as HeightAnswer,
        label: 'Entre 1,75 m et 1,85 m',
        desc: 'Bande d’au moins 115 à 120 cm recommandée pour marcher sans regarder ses pieds.',
      },
      {
        value: 'over-185' as HeightAnswer,
        label: 'Plus d’1,85 m',
        desc: 'Longueur ≥ 120–125 cm et largeur confortable indispensables.',
      },
    ],
  },
  {
    key: 'storage' as const,
    step: 3,
    title: 'Où comptez-vous le ranger après usage ?',
    subtitle: 'Le système de pliage et l’épaisseur pliée font toute la différence.',
    options: [
      {
        value: 'under-sofa' as StorageAnswer,
        label: 'Sous un canapé ou un lit (< 14 cm)',
        desc: 'Épaisseur inférieure à 14 cm indispensable.',
      },
      {
        value: 'fold-180' as StorageAnswer,
        label: 'Dans un placard ou derrière un meuble (pliable 180°)',
        desc: 'Encombrement en longueur divisé par deux (~82 cm).',
      },
      {
        value: 'dedicated' as StorageAnswer,
        label: 'Contre un mur ou sous le bureau en permanence',
        desc: 'Peu de contrainte d’épaisseur ou de longueur.',
      },
    ],
  },
  {
    key: 'budget' as const,
    step: 4,
    title: 'Quel est votre budget maximum ?',
    subtitle: 'Nous privilégierons les modèles dans votre enveloppe.',
    options: [
      {
        value: 260 as BudgetAnswer,
        label: 'Moins de 260 €',
        desc: 'L’essentiel fiable pour démarrer sans gros investissement.',
      },
      {
        value: 400 as BudgetAnswer,
        label: 'Jusqu’à 400 €',
        desc: 'Le cœur du marché : bon équilibre silence, SAV et durabilité.',
      },
      {
        value: 500 as BudgetAnswer,
        label: 'Jusqu’à 500 €',
        desc: 'Accès aux références pliables 180° et inclinaison motorisée.',
      },
      {
        value: 1000 as BudgetAnswer,
        label: 'Pas de limite (je veux le meilleur choix)',
        desc: 'Tous les modèles, y compris 2-en-1 premium et running compact.',
      },
    ],
  },
];

interface ScoredProduct {
  product: Product;
  score: number;
  reasons: string[];
}

function scoreProducts(products: Product[], answers: QuizAnswers): ScoredProduct[] {
  return products
    .map((product) => {
      let score = product.rating.overall * 5; // Base editorial quality (max ~46)
      const reasons: string[] = [];

      // 1. Usage
      if (answers.usage === 'teletravail') {
        if (product.category === 'walking-pad') {
          score += 25;
          reasons.push('Conçu spécifiquement pour la marche fluide sous un bureau assis-debout');
        } else if (product.category === '2-en-1') {
          score += 12;
        } else {
          score -= 30;
        }
      } else if (answers.usage === 'visio-silence') {
        if (product.specs.noiseLevelDb <= 48) {
          score += 30;
          reasons.push(`Très silencieux (${product.specs.noiseLevelDb} dB) pour vos réunions visio`);
        } else if (product.specs.noiseLevelDb <= 51) {
          score += 12;
        } else {
          score -= 15;
        }
        if (product.category === 'tapis-de-course') score -= 25;
      } else if (answers.usage === 'inclinaison') {
        if (product.specs.incline === 'motorisee') {
          score += 35;
          reasons.push(
            `Inclinaison motorisée (${product.specs.inclinePercent}%) réglable pendant la séance`
          );
        } else if (product.specs.incline === 'manuelle') {
          score += 28;
          reasons.push(`Inclinaison manuelle (${product.specs.inclinePercent}%) intégrée`);
        } else {
          score -= 25;
        }
      } else if (answers.usage === 'marche-jogging') {
        if (product.category === '2-en-1') {
          score += 35;
          reasons.push(`Format 2-en-1 : marche sous bureau et course jusqu’à ${product.specs.maxSpeedKmh} km/h`);
        } else if (product.specs.maxSpeedKmh >= 8) {
          score += 10;
        } else {
          score -= 20;
        }
      } else if (answers.usage === 'running') {
        if (product.category === 'tapis-de-course') {
          score += 40;
          reasons.push(`Vrai tapis de course compact jusqu’à ${product.specs.maxSpeedKmh} km/h`);
        } else if (product.category === '2-en-1') {
          score += 20;
          reasons.push(`Permet de courir jusqu’à ${product.specs.maxSpeedKmh} km/h en restant compact`);
        } else {
          score -= 35;
        }
      }

      // 2. Height
      if (answers.height === 'over-185') {
        if (product.specs.beltLengthCm >= 120) {
          score += 20;
          reasons.push(`Bande généreuse (${product.specs.beltLengthCm} × ${product.specs.beltWidthCm} cm) adaptée aux grandes foulées`);
        } else {
          score -= 20;
        }
      } else if (answers.height === '175-185') {
        if (product.specs.beltLengthCm >= 115) {
          score += 12;
          reasons.push(`Surface de ${product.specs.beltLengthCm} cm confortable pour votre taille`);
        } else {
          score -= 6;
        }
      } else if (answers.height === 'under-175') {
        score += 5;
      }

      // 3. Storage
      if (answers.storage === 'under-sofa') {
        if (product.specs.foldedHeightCm < 14) {
          score += 24;
          reasons.push(`Ultra-plat (${product.specs.foldedHeightCm} cm) : passe facilement sous un canapé ou un lit`);
        } else {
          score -= 22;
        }
      } else if (answers.storage === 'fold-180') {
        if (product.specs.foldingType === 'pliable-180') {
          score += 30;
          reasons.push(`Pliage à 180° (${product.specs.foldedDimensionsCm} cm) pour un rangement minimal`);
        } else if (product.specs.foldedHeightCm <= 13.5) {
          score += 8;
        } else {
          score -= 12;
        }
      } else if (answers.storage === 'dedicated') {
        score += 6;
      }

      // 4. Budget
      if (answers.budget) {
        if (product.price <= answers.budget) {
          score += 22;
          if (answers.budget <= 400) {
            reasons.push(`Reste dans votre budget (${product.price} €)`);
          }
        } else if (product.price <= answers.budget + 60) {
          score -= 8;
        } else {
          score -= 35;
        }
      }

      // Ensure at least 2 concrete reasons
      if (reasons.length < 2) {
        reasons.push(`Note globale de ${product.rating.overall.toFixed(1)}/10 (${product.bestFor})`);
      }

      return { product, score, reasons: reasons.slice(0, 3) };
    })
    .sort((a, b) => b.score - a.score);
}

export function QuizSelector({ products }: QuizSelectorProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUESTIONS[stepIndex];

  const recommendations = useMemo(() => {
    if (!completed) return [];
    return scoreProducts(products, answers).slice(0, 2);
  }, [completed, products, answers]);

  const handleSelect = (value: UsageAnswer | HeightAnswer | StorageAnswer | BudgetAnswer) => {
    const nextAnswers = { ...answers, [currentQuestion.key]: value };
    setAnswers(nextAnswers);

    if (stepIndex < QUESTIONS.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setStepIndex(0);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-zinc-950">
                Vos 2 modèles recommandés sur mesure
              </h2>
              <p className="mt-0.5 text-sm text-zinc-600">
                Sélection calculée parmi nos {products.length} appareils selon votre usage, votre
                taille, votre rangement et votre budget.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Refaire le quiz
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {recommendations.map((rec, idx) => {
            const sortedOffers = [...rec.product.offers].sort((a, b) => a.price - b.price);
            return (
              <article
                key={rec.product.id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-6 ${
                  idx === 0 ? 'border-emerald-700 shadow-md' : 'border-zinc-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                        idx === 0
                          ? 'bg-emerald-700 text-white'
                          : 'bg-zinc-100 text-zinc-800'
                      }`}
                    >
                      {idx === 0 ? 'Choix n°1 pour votre profil' : 'Alternative n°2'}
                    </span>
                    <span className="font-mono text-sm font-bold text-zinc-950 tabular-nums">
                      {rec.product.rating.overall.toFixed(1)}/10
                    </span>
                  </div>

                  <div className="mt-4 flex gap-4">
                    <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
                      <Image
                        src={rec.product.image}
                        alt={rec.product.name}
                        fill
                        sizes="128px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-zinc-500">
                        {rec.product.brand} · {getCategoryLabel(rec.product.category)}
                      </p>
                      <h3 className="mt-0.5 text-xl font-bold text-zinc-950">
                        <Link
                          href={`/tapis/${rec.product.slug}`}
                          className="hover:text-emerald-800"
                        >
                          {rec.product.name}
                        </Link>
                      </h3>
                      <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 tabular-nums">
                        À partir de {sortedOffers[0].price} €
                      </p>
                    </div>
                  </div>

                  {/* Personalized reasons */}
                  <div className="mt-5 rounded-xl border border-zinc-100 bg-zinc-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Pourquoi ce modèle vous correspond
                    </p>
                    <ul className="mt-2.5 space-y-2 text-sm text-zinc-800">
                      {rec.reasons.map((reason, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                            aria-hidden="true"
                          />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Key specs */}
                  <dl className="mt-4 grid grid-cols-3 gap-2 text-xs">
                    <div className="rounded-lg border border-zinc-100 px-2.5 py-2">
                      <dt className="text-zinc-500">Pliage</dt>
                      <dd className="mt-0.5 font-medium text-zinc-900">
                        {getFoldingLabel(rec.product.specs.foldingType)}
                      </dd>
                    </div>
                    <div className="rounded-lg border border-zinc-100 px-2.5 py-2">
                      <dt className="text-zinc-500">Hauteur / Bruit</dt>
                      <dd className="mt-0.5 font-mono font-semibold text-zinc-900 tabular-nums">
                        {rec.product.specs.foldedHeightCm} cm · {rec.product.specs.noiseLevelDb} dB
                      </dd>
                    </div>
                    <div className="rounded-lg border border-zinc-100 px-2.5 py-2">
                      <dt className="text-zinc-500">Inclinaison</dt>
                      <dd className="mt-0.5 font-medium text-zinc-900">
                        {getInclineLabel(
                          rec.product.specs.incline,
                          rec.product.specs.inclinePercent
                        )}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 space-y-2 border-t border-zinc-100 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {sortedOffers.map((offer, oIdx) => (
                      <MerchantButton
                        key={offer.merchant}
                        offer={offer}
                        variant={oIdx === 0 ? 'primary' : 'secondary'}
                        className="flex-1 min-w-[140px]"
                      />
                    ))}
                  </div>
                  <Link
                    href={`/tapis/${rec.product.slug}`}
                    className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-zinc-700 hover:text-emerald-800"
                  >
                    Lire le test complet & les points faibles
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <AffiliateDisclosure />
      </div>
    );
  }

  const progressPercent = ((stepIndex + 1) / QUESTIONS.length) * 100;

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs sm:p-8">
      {/* Progress */}
      <div className="flex items-center justify-between text-xs font-medium text-zinc-500">
        <span>
          Question {currentQuestion.step} sur {QUESTIONS.length}
        </span>
        <span className="font-mono tabular-nums">{Math.round(progressPercent)} %</span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
        <div
          className="h-full rounded-full bg-emerald-700 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Question */}
      <div className="mt-6">
        <h2 className="text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl">
          {currentQuestion.title}
        </h2>
        <p className="mt-1.5 text-sm text-zinc-600">{currentQuestion.subtitle}</p>
      </div>

      {/* Options */}
      <div className="mt-6 space-y-3">
        {currentQuestion.options.map((opt) => {
          const isSelected = answers[currentQuestion.key] === opt.value;
          return (
            <button
              key={String(opt.value)}
              type="button"
              onClick={() => handleSelect(opt.value)}
              className={`group flex w-full items-center justify-between rounded-xl border p-4 text-left transition-all ${
                isSelected
                  ? 'border-emerald-700 bg-emerald-50/60'
                  : 'border-zinc-200 bg-white hover:border-emerald-700 hover:bg-zinc-50/70'
              }`}
            >
              <div>
                <p className="text-sm font-semibold text-zinc-950 group-hover:text-emerald-900">
                  {opt.label}
                </p>
                <p className="mt-0.5 text-xs text-zinc-500">{opt.desc}</p>
              </div>
              <ArrowRight
                className="ml-4 h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-700"
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Back button */}
      {stepIndex > 0 && (
        <div className="mt-6 border-t border-zinc-100 pt-4">
          <button
            type="button"
            onClick={() => setStepIndex((prev) => prev - 1)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Question précédente
          </button>
        </div>
      )}
    </div>
  );
}
