// src/pages/souscrire/avantages.tsx

import Image from 'next/image';
import Link from 'next/link';

const AdvantageCard = ({ title, description, icon }: { title: string, description: string, icon: React.ReactNode }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

const AvantagesPage = () => {
  return (
    <>
      <header className="relative h-80 bg-slate-800 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-green-600/15 to-green-800/15"></div>
        <Image
          src="/images/hero/investir-entreprise.jpeg" // Vous pouvez réutiliser une image existante ou en mettre une nouvelle
          alt="Avantages des titres publics"
          layout="fill"
          objectFit="cover"
          className="opacity-20"
        />
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center px-6 max-w-4xl">
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Pourquoi Investir ?</h1>
            <p className="text-xl text-gray-200">
              Découvrez les atouts majeurs des titres publics de la République du Congo pour votre épargne.
            </p>
          </div>
        </div>
      </header>

      <main className="py-16 bg-gray-50">
        <div className="container mx-auto px-6 max-w-7xl">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AdvantageCard 
              title="Sécurité Garantie"
              description="Les titres publics bénéficient de la garantie souveraine de l'État. C'est l'un des placements les plus sûrs du marché financier, idéal pour préserver votre capital."
              icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.956 11.956 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>}
            />
            <AdvantageCard 
              title="Rendement Attractif"
              description="Profitez de taux d'intérêts compétitifs, souvent supérieurs aux produits d'épargne classiques bancaires. Les taux sont fixés par le marché lors des adjudications."
              icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
            />
            <AdvantageCard 
              title="Fiscalité Avantageuse"
              description="Dans la zone CEMAC, les intérêts issus des titres publics bénéficient généralement d'une fiscalité allégée ou d'exonérations pour encourager l'investissement."
              icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" /></svg>}
            />
            <AdvantageCard 
              title="Liquidité"
              description="Besoin de cash ? Les titres peuvent être revendus ou utilisés comme garantie pour obtenir un crédit auprès de votre banque avant leur échéance (Marché Secondaire)."
              icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>}
            />
            <AdvantageCard 
              title="Diversification"
              description="Les titres publics sont un excellent outil pour diversifier votre portefeuille d'investissement et réduire votre risque global."
              icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /></svg>}
            />
            <AdvantageCard 
              title="Participation au Développement"
              description="En investissant, vous participez directement au financement des projets d'infrastructures et de développement de la République du Congo."
              icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m8-2a2 2 0 100-4 2 2 0 000 4zm-8 2a2 2 0 100-4 2 2 0 000 4z" /></svg>}
            />
          </div>

          <div className="mt-16 text-center bg-white p-10 rounded-2xl shadow-sm border border-blue-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Convaincu ?</h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              N&apos;attendez plus pour faire fructifier votre épargne. Contactez dès maintenant un Spécialiste en Valeurs du Trésor pour ouvrir un compte-titres.
            </p>
            <Link href="/intermediaries/svt" className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30">
              Trouver un intermédiaire agréé
            </Link>
          </div>

        </div>
      </main>
    </>
  );
};

export default AvantagesPage;