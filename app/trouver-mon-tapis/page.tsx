import type { Metadata } from 'next';
import { products } from '@/data/products';
import { QuizSelector } from '@/components/QuizSelector';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Trouver mon tapis de marche (Quiz 4 questions) | PasBureau',
  description:
    'Répondez à 4 questions simples (usage, taille, rangement, budget) pour découvrir les 2 meilleurs walking pads ou tapis compacts adaptés à votre profil.',
  alternates: {
    canonical: '/trouver-mon-tapis',
  },
};

export default function QuizPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: 'Sélecteur rapide', path: '/trouver-mon-tapis' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
            Outil d’aide à la décision · 30 secondes
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Trouvez votre tapis de marche idéal
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            4 questions concrètes pour filtrer automatiquement notre base de {products.length}{' '}
            modèles et isoler les 2 choix les plus cohérents pour votre quotidien.
          </p>
        </div>

        <div className="mt-10">
          <QuizSelector products={products} />
        </div>
      </div>
    </>
  );
}
