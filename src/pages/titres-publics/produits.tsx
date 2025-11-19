// src/pages/titres-publics/produits.tsx
import Link from 'next/link';
import Image from 'next/image';

const ProductLink = ({ title, description, href }: { title: string, description: string, href: string }) => (
    <Link href={href} className="group block bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:border-blue-300">
        <div className="flex items-start justify-between mb-4">
            <h3 className="font-bold text-2xl text-slate-900 group-hover:text-blue-600 transition-colors">{title}</h3>
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
                <svg className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </div>
        </div>
        <p className="text-slate-600 leading-relaxed mb-6">{description}</p>
        <span className="inline-flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all duration-300">
            Voir les détails
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
        </span>
    </Link>
);

const ProduitsPage = () => {
  return (
    <>
      {/* Header modernisé */}
      <header className="relative bg-slate-900">
        <Image
          src="/images/produits-financiers-header.png"
          alt="Produits financiers du Trésor Public Congolais"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative container mx-auto px-50 py-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">Instruments Financiers</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Les Produits du Trésor
            </h1>
            <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
              Bons et Obligations Assimilables du Trésor - Instruments de financement de l&apos;État
            </p>
          </div>
        </div>
      </header>

      <main className="grow bg-linear-to-br from-white to-blue-50/80 py-16">
        <div className="container mx-auto px-6 max-w-6xl space-y-16">
            
            {/* Section Informations Générales */}
            <section>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-slate-900 mb-3">Informations générales</h2>
                  <div className="w-20 h-1 bg-linear-to-r from-blue-500 to-green-500 rounded-full"></div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20">
                  <div className="prose prose-lg max-w-none text-slate-700">
                    <p className="text-lg leading-relaxed">
                      Pour lui permettre d&apos;emprunter dans les meilleures conditions possibles, l&apos;État a simplifié et standardisé ses titres, permettant au marché des valeurs du Trésor d&apos;offrir aux acteurs du marché une grande liquidité... La composition de la dette de l&apos;État a été rationalisée par la seule émission de deux catégories de valeurs du Trésor normalisées : les OTA et les BTA.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-8 mt-8">
                      <div className="bg-linear-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <h3 className="text-xl font-bold text-slate-900">Obligations du Trésor (OTA)</h3>
                        </div>
                        <p className="text-slate-700 leading-relaxed">
                          Les <strong className="text-slate-900">obligations assimilables du Trésor (OTA)</strong> sont le support de l&apos;endettement à moyen et long terme de l&apos;État. La maturité de ces titres est supérieure ou égale à deux ans...
                        </p>
                      </div>

                      <div className="bg-linear-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <h3 className="text-xl font-bold text-slate-900">Bons du Trésor (BTA)</h3>
                        </div>
                        <p className="text-slate-700 leading-relaxed">
                          Les <strong className="text-slate-900">bons du Trésor à taux fixe et à intérêts précomptés (BTA)</strong> sont l&apos;instrument de gestion de trésorerie de l&apos;État. Ils servent à couvrir les fluctuations infra-annuelles de la trésorerie de l&apos;État...
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
            </section>

            {/* Section Fiches Titres */}
            <section>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-slate-900 mb-3">Fiches Titres</h2>
                  <div className="w-20 h-1 bg-linear-to-r from-purple-500 to-pink-500 rounded-full"></div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <ProductLink 
                      title="Encours détaillé des BTA" 
                      description="Consultez la liste de toutes les lignes de Bons du Trésor en circulation avec leurs caractéristiques techniques détaillées." 
                      href="/titres-publics/encours/bta" 
                    />
                    <ProductLink 
                      title="Encours détaillé des OTA" 
                      description="Consultez la liste de toutes les lignes d'Obligations du Trésor en circulation avec leurs caractéristiques techniques détaillées." 
                      href="/titres-publics/encours/ota" 
                    />
                </div>
            </section>

            {/* Section Informations Complémentaires */}
            <section>
                <div className="bg-linear-to-r from-slate-900 to-blue-900 rounded-2xl p-8 text-white">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-4">Informations importantes</h3>
                      <div className="space-y-3 text-white/90">
                        <p>
                          Tous les titres émis par le Trésor Public sont assortis de caractéristiques techniques précises 
                          (dates d&apos;échéance, taux, modalités de remboursement) disponibles dans les fiches détaillées.
                        </p>
                        <p>
                          Pour toute information complémentaire sur les produits du Trésor, n&apos;hésitez pas à consulter 
                          notre <Link href="/faq-guide" className="text-blue-300 hover:text-blue-200 underline font-medium">guide d&apos;investissement</Link>.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
            </section>

        </div>
      </main>
    </>
  );
};

export default ProduitsPage;