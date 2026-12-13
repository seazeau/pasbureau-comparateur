import type { Metadata } from 'next';
import Link from 'next/link';
import { HelpCircle, ArrowRight } from 'lucide-react';
import { merchantPromos, LAST_PRICE_CHECK_FULL } from '@/data/promos';
import { PromosBanner } from '@/components/PromosBanner';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Codes Promo Tapis de Marche & WalkingPad (Décembre 2026) | QuelTapis',
  description:
    'Tous les codes promo et offres vérifiées sur WalkingPad, Decathlon Domyos, Amazon (Urevo, Sperax, FlexiSpot) et FitnessBoutique en décembre 2026.',
  alternates: {
    canonical: '/codes-promo',
  },
};

const promoFaq = [
  {
    question: 'Existe-t-il un code promo officiel WalkingPad en 2026 ?',
    answer:
      'La boutique officielle WalkingPad propose régulièrement des remises immédiates de 5 % à 10 % sur les modèles A1 Pro, Z1, R2 et Z3 Hybrid+. Vérifiez toujours si une remise panier automatique s’applique avant de saisir un code.',
  },
  {
    question: 'Peut-on trouver un code promo sur les tapis Decathlon Domyos ?',
    answer:
      'Decathlon pratique rarement des codes promo publics sur les Domyos W500B, W900B ou Run500, mais propose la livraison ou le retrait magasin 1h gratuit ainsi que des opérations ponctuelles (soldes d’hiver en janvier, Black Friday).',
  },
  {
    question: 'Quand acheter son tapis de marche au meilleur prix ?',
    answer:
      'Les deux meilleures périodes en France sont les soldes d’hiver (mi-janvier), les ventes flash de printemps Amazon et le Black Friday fin novembre. En dehors de ces pics, comparez toujours le prix Amazon vs boutique officielle.',
  },
];

export default function CodesPromoPage() {
  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: 'Accueil', path: '/' },
      { name: 'Codes promo', path: '/codes-promo' },
    ]),
    buildFaqJsonLd(promoFaq),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
        <nav aria-label="Fil d'Ariane" className="text-xs text-zinc-500">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-zinc-900">
                Accueil
              </Link>
            </li>
            <li>/</li>
            <li className="font-medium text-zinc-900">Codes promo &amp; bons plans</li>
          </ol>
        </nav>

        <header className="mt-4 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
            Mis à jour le {LAST_PRICE_CHECK_FULL}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Codes promo &amp; offres tapis de marche (Décembre 2026)
          </h1>
          <p className="mt-3 text-base leading-relaxed text-zinc-600">
            Retrouvez les réductions vérifiées, ventes flash Amazon Prime et avantages livraison
            sur WalkingPad, Decathlon Domyos, Urevo, FlexiSpot et FitnessBoutique.
          </p>
        </header>
      </div>

      {/* Reusable interactive promos banner */}
      <PromosBanner promos={merchantPromos} />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <AffiliateDisclosure />

        {/* FAQ */}
        <section className="mt-12 max-w-3xl" aria-labelledby="promo-faq">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            <h2 id="promo-faq" className="text-xl font-bold tracking-tight text-zinc-950">
              Questions fréquentes sur les promos
            </h2>
          </div>
          <div className="mt-4 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white">
            {promoFaq.map((item, idx) => (
              <div key={idx} className="p-5">
                <h3 className="text-sm font-semibold text-zinc-950">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/#comparateur"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            Comparer les 27 modèles
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/meilleur/pas-cher"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-900 hover:bg-zinc-50"
          >
            Voir les meilleurs modèles pas chers
          </Link>
        </div>
      </div>
    </>
  );
}
