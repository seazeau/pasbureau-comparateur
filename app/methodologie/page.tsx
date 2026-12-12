import type { Metadata } from 'next';
import Link from 'next/link';
import { Volume2, Ruler, Award, ShieldCheck, ArrowRight } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Méthodologie de Notation & Protocole de Test | QuelTapis',
  description:
    'Comment QuelTapis note chaque tapis de marche et walking pad sur 10 : pondération silence, compacité, confort de bande, prix et SAV en France.',
  alternates: {
    canonical: '/methodologie',
  },
};

export default function MethodologiePage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: 'Méthodologie', path: '/methodologie' },
  ]);

  const criteria = [
    {
      icon: Volume2,
      title: 'Silence réel en télétravail',
      weight: '30 %',
      body: 'Nous évaluons le niveau sonore estimé à 2,5–3 km/h (allure de frappe au clavier) et le type de moteur (brushless privilégié). Sous 48 dB, le tapis est compatible avec les appels visio sans gêne ; au-delà de 53 dB, il reste adapté hors réunion.',
    },
    {
      icon: Ruler,
      title: 'Compacité & rangement',
      weight: '25 %',
      body: 'Un walking pad mal rangé finit au placard. Nous valorisons les hauteurs pliées inférieures à 14 cm (passage sous canapé/lit), le pliage à 180° et un poids inférieur à 28 kg pour une manipulation facile seul.',
    },
    {
      icon: Award,
      title: 'Confort de marche & bande',
      weight: '25 %',
      body: 'Nous comparons la surface utile réelle (longueur × largeur de bande), la présence d’un amorti multicouche (EVA / silicone), la stabilité du châssis et la charge maximale supportée.',
    },
    {
      icon: ShieldCheck,
      title: 'Rapport qualité/prix & SAV France',
      weight: '20 %',
      body: 'Nous intégrons la disponibilité des pièces détachées en Europe, la clarté de la garantie 2 ans (ou 10 ans pièces chez Decathlon) et le coût réel face aux alternatives du même segment.',
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumb} />
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
          Transparence éditoriale
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
          Notre méthodologie de notation
        </h1>
        <p className="mt-3 text-base leading-relaxed text-zinc-600">
          Chaque tapis référencé sur QuelTapis reçoit une note globale sur 10 calculée à partir
          de 4 critères pondérés. Aucune marque ne peut payer pour améliorer sa note ou masquer
          un défaut.
        </p>

        <div className="mt-8 space-y-4">
          {criteria.map((c) => {
            const Icon = c.icon;
            return (
              <section
                key={c.title}
                className="rounded-2xl border border-zinc-200 bg-white p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <h2 className="text-base font-bold text-zinc-950">{c.title}</h2>
                  </div>
                  <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-800">
                    Poids : {c.weight}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">{c.body}</p>
              </section>
            );
          })}
        </div>

        <section className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
          <h2 className="text-base font-bold text-zinc-950">Financement & indépendance</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            QuelTapis est financé par des liens d’affiliation vers des marchands reconnus en
            France (Decathlon, WalkingPad, Amazon, FitnessBoutique). Les commissions perçues ne
            modifient jamais le prix payé par l’utilisateur ni l’ordre des classements.
          </p>
          <Link
            href="/#comparateur"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:underline"
          >
            Accéder au comparateur
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </section>
      </article>
    </>
  );
}
