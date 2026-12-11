import Image from 'next/image';
import Link from 'next/link';
import {
  Award,
  ShieldCheck,
  Volume2,
  Ruler,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { Product } from '@/data/types';
import { getBestOffer } from '@/data/products';
import { MerchantButton } from './MerchantButton';

interface EditorialSectionsProps {
  products: Product[];
}

export function EditorialPicksSection({ products }: EditorialSectionsProps) {
  const picks = [
    {
      badge: 'Meilleur choix 2026',
      reason: 'Le plus silencieux et compact en appartement',
      product: products.find((p) => p.slug === 'walkingpad-a1-pro'),
      highlight: true,
    },
    {
      badge: 'Grands gabarits & SAV',
      reason: '130 kg max, bande 125 cm et SAV Decathlon 10 ans',
      product: products.find((p) => p.slug === 'domyos-w500b'),
      highlight: false,
    },
    {
      badge: 'Meilleur petit budget',
      reason: 'Démarrer la marche au bureau sous les 200 €',
      product: products.find((p) => p.slug === 'citysports-wp2'),
      highlight: false,
    },
  ].filter((item): item is { badge: string; reason: string; product: Product; highlight: boolean } =>
    Boolean(item.product)
  );

  return (
    <section aria-labelledby="picks-heading" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
            Sélection de la rédaction
          </p>
          <h2 id="picks-heading" className="mt-1 text-2xl font-bold tracking-tight text-zinc-950">
            Nos 3 recommandations rapides selon votre profil
          </h2>
        </div>
        <a
          href="#comparateur"
          className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-700 hover:text-emerald-800"
        >
          Voir les {products.length} modèles en détail
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {picks.map(({ badge, reason, product, highlight }) => {
          const bestOffer = getBestOffer(product);
          return (
            <article
              key={product.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-shadow hover:shadow-md ${
                highlight
                  ? 'border-emerald-700 bg-emerald-50/25 shadow-xs'
                  : 'border-zinc-200 bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                      highlight
                        ? 'bg-emerald-700 text-white'
                        : 'bg-zinc-900 text-white'
                    }`}
                  >
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {badge}
                  </span>
                  <span className="font-mono text-sm font-bold text-zinc-950 tabular-nums">
                    {product.rating.overall.toFixed(1)}/10
                  </span>
                </div>

                <Link
                  href={`/tapis/${product.slug}`}
                  className="relative mt-4 block aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                </Link>

                <h3 className="mt-4 text-lg font-bold text-zinc-950">
                  <Link href={`/tapis/${product.slug}`} className="hover:text-emerald-800">
                    {product.name}
                  </Link>
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">{reason}</p>

                <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px] text-zinc-700">
                  <span className="rounded-md bg-white px-2 py-1 border border-zinc-200">
                    {product.specs.foldedHeightCm} cm plié
                  </span>
                  <span className="rounded-md bg-white px-2 py-1 border border-zinc-200">
                    {product.specs.noiseLevelDb} dB
                  </span>
                  <span className="rounded-md bg-white px-2 py-1 border border-zinc-200">
                    {product.specs.maxWeightKg} kg max
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-2 border-t border-zinc-200/70 pt-4">
                <MerchantButton
                  offer={bestOffer}
                  variant={highlight ? 'primary' : 'secondary'}
                  className="w-full"
                />
                <Link
                  href={`/tapis/${product.slug}`}
                  className="inline-flex w-full items-center justify-center gap-1 py-1 text-xs font-semibold text-zinc-600 hover:text-emerald-800"
                >
                  Lire notre avis complet
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function EditorialAuthoritySection() {
  const mistakes = [
    {
      num: '01',
      title: 'Choisir une bande trop courte au-delà d’1,80 m',
      desc: 'Devant un écran, on ne regarde pas ses pieds. Sous 115 cm de bande, les grandes foulées touchent vite le capot moteur avant.',
    },
    {
      num: '02',
      title: 'Oublier les +12 cm sous le bureau assis-debout',
      desc: 'Un walking pad vous surélève de 10 à 14 cm. Vérifiez que votre bureau monte assez haut pour garder les avant-bras à 90°.',
    },
    {
      num: '03',
      title: 'Poser le tapis directement sur un parquet flottant',
      desc: 'Les vibrations basses se transmettent aux voisins du dessous. Un tapis amortissant en caoutchouc de 8 mm coupe jusqu’à 5 dB.',
    },
  ];

  const pillars = [
    { icon: Volume2, label: 'Silence réel', weight: '30 %', desc: 'Mesuré à 3 km/h pour compatibilité appels visio et appartement.' },
    { icon: Ruler, label: 'Compacité & pliage', weight: '25 %', desc: 'Hauteur pliée (< 14 cm), pliage 180° et poids à déplacer seul.' },
    { icon: Award, label: 'Confort & bande', weight: '25 %', desc: 'Surface utile (L × l), qualité de l’amorti et fluidité moteur.' },
    { icon: ShieldCheck, label: 'Prix & SAV France', weight: '20 %', desc: 'Disponibilité des pièces détachées, garantie UE et fiabilité.' },
  ];

  return (
    <section className="bg-zinc-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        {/* 3 Mistakes */}
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Avant de commander
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Les 3 erreurs qui coûtent cher sur un tapis de marche
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {mistakes.map((m) => (
            <div
              key={m.num}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6"
            >
              <span className="font-mono text-xs font-bold text-emerald-400">{m.num}</span>
              <h3 className="mt-2 text-base font-bold text-white">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{m.desc}</p>
            </div>
          ))}
        </div>

        {/* Methodology / E-E-A-T */}
        <div className="mt-14 border-t border-zinc-800 pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Méthodologie indépendante
              </p>
              <h2 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
                Comment nous notons chaque modèle sur 10
              </h2>
            </div>
            <Link
              href="/guides/choisir-tapis-de-marche-sous-bureau"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
            >
              Lire notre guide d’achat complet
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.label}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    <span className="font-mono text-xs font-bold text-emerald-400">
                      {pillar.weight}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-white">{pillar.label}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
