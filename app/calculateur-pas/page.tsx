import type { Metadata } from 'next';
import { products } from '@/data/products';
import { StepCalculator } from '@/components/StepCalculator';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Calculateur Télétravail : Pas, Distance & Calories sur Walking Pad | PasBureau',
  description:
    'Estimez le nombre de pas, les kilomètres parcourus et les calories brûlées par jour, semaine et mois sur un tapis de marche sous bureau.',
  alternates: {
    canonical: '/calculateur-pas',
  },
};

export default function StepCalculatorPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: 'Calculateur de pas', path: '/calculateur-pas' },
  ]);

  const quietPicks = products
    .filter((p) => p.slug === 'walkingpad-a1-pro' || p.slug === 'sperax-walking-pad-incline')
    .slice(0, 2);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
            Calculateur Télétravail
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Combien de pas et de calories en marchant au bureau ?
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            Ajustez votre temps quotidien, votre vitesse (ex. 2,5 km/h devant l’écran) et
            votre inclinaison pour visualiser l’impact réel sur une semaine et un mois.
          </p>
        </div>

        <div className="mt-8">
          <StepCalculator recommendedProducts={quietPicks} />
        </div>
      </div>
    </>
  );
}
