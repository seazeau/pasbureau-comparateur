import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Mentions Légales & Transparence Affiliation | PasBureau',
  description:
    'Mentions légales (LCEN), politique d’affiliation, données personnelles et hébergement du site PasBureau.',
  alternates: {
    canonical: '/mentions-legales',
  },
};

export default function MentionsLegalesPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: 'Mentions légales', path: '/mentions-legales' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-950">
          Mentions légales & Affiliation
        </h1>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-700">
          <section>
            <h2 className="text-base font-bold text-zinc-950">1. Éditeur du site</h2>
            <p className="mt-1.5">
              Le site <strong>PasBureau</strong> (pasbureau.fr) est un comparateur éditorial
              indépendant dédié aux tapis de marche sous bureau et tapis de course compacts.
              Contact :{' '}
              <a href="mailto:contact@pasbureau.fr" className="text-emerald-800 underline">
                contact@pasbureau.fr
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-zinc-950">2. Hébergement</h2>
            <p className="mt-1.5">
              Le site est hébergé par <strong>Vercel Inc.</strong>, 440 N Barranca Ave #4133,
              Covina, CA 91723, États-Unis.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-zinc-950">
              3. Transparence sur les liens d’affiliation
            </h2>
            <p className="mt-1.5">
              Conformément aux obligations de transparence commerciale, PasBureau participe à des
              programmes d’affiliation (notamment Amazon Partenaires UE, Decathlon, KingSmith
              WalkingPad et FitnessBoutique). Lorsque vous cliquez sur un bouton marchand et
              effectuez un achat, PasBureau peut percevoir une commission sans aucun surcoût pour
              vous. En tant que Partenaire Amazon, nous réalisons un bénéfice sur les achats
              remplissant les conditions requises.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-zinc-950">4. Prix et disponibilité</h2>
            <p className="mt-1.5">
              Les prix affichés sur PasBureau sont indicatifs et peuvent évoluer à tout moment
              chez les marchands partenaires. Seul le prix indiqué sur le site du marchand au
              moment de la commande fait foi.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-zinc-950">5. Données personnelles</h2>
            <p className="mt-1.5">
              PasBureau ne vend aucune donnée personnelle. Les éventuelles adresses e-mail saisies
              dans le module d’alerte baisse de prix servent uniquement à l’envoi de l’alerte
              demandée, avec désinscription en un clic (RGPD).
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
