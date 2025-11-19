// src/pages/souscrire/entreprises.tsx

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, TrendingUp, Shield, Clock, Calendar, FileText, Users, Building2 } from 'lucide-react';

// Composant pour comparer les produits BTA et OTA
const ProductComparison = () => (
  <section className="bg-linear-to-br from-white to-blue-50/80 py-16">
    <div className="container mx-auto px-6 max-w-6xl">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Produits Disponibles sur le Marché des Titres Publics</h2>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          Sur le Marché des Titres Publics du Congo, vous avez la possibilité d&apos;investir sur des Bons du Trésor Assimilables (BTA) et des Obligations du Trésor Assimilables (OTA).
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Carte BTA */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-linear-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
              <Clock className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-blue-600">BTA</h3>
              <p className="font-semibold text-slate-700">Bons du Trésor Assimilables</p>
            </div>
          </div>
          
          <p className="text-slate-600 mb-6 leading-relaxed">
            Les BTA sont des titres de créances à court terme émis par l&apos;État. Idéal pour des placements de trésorerie à court terme.
          </p>
          
          <div className="bg-blue-50/50 rounded-xl p-4 mb-6 border border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span className="font-semibold text-blue-900">Maturité du Titre :</span>
            </div>
            <p className="text-blue-800">Inférieure à 2 ans</p>
          </div>

          <div>
            <h4 className="text-slate-900 font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              Avantages
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 shrink-0"></div>
                <span className="text-slate-600">Placement à court terme répondant aux impératifs de gestion de trésorerie</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 shrink-0"></div>
                <span className="text-slate-600">Couple rendement/risque optimal</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 shrink-0"></div>
                <span className="text-slate-600">Investissement contribuant aux ressources de trésorerie de l&apos;État</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Carte OTA */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-linear-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-green-600">OTA</h3>
              <p className="font-semibold text-slate-700">Obligations Assimilables du Trésor</p>
            </div>
          </div>
          
          <p className="text-slate-600 mb-6 leading-relaxed">
            Les OTA sont des titres de créances à moyen et long terme émis par l&apos;État. Parfait pour des placements d&apos;épargne.
          </p>
          
          <div className="bg-green-50/50 rounded-xl p-4 mb-6 border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-green-600" />
              <span className="font-semibold text-green-900">Maturité du Titre :</span>
            </div>
            <p className="text-green-800">Supérieure ou égale à 2 ans</p>
          </div>

          <div>
            <h4 className="text-slate-900 font-bold mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" />
              Avantages
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 shrink-0"></div>
                <span className="text-slate-600">Placement à moyen ou long terme</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 shrink-0"></div>
                <span className="text-slate-600">Couple rendement/risque optimal</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 shrink-0"></div>
                <span className="text-slate-600">Investissement contribuant au financement du budget de l&apos;État</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Composant pour le processus en 5 étapes
const ProcessSteps = () => {
  const steps = [
    { 
      num: 1, 
      title: 'Contactez votre gestionnaire de compte', 
      desc: 'Vous devez disposer d\'un compte-titres dans une des institutions financières agréées (SVT). Votre banque pourra dès lors intervenir sur le marché en votre nom.',
      icon: Users
    },
    { 
      num: 2, 
      title: 'Suivez le calendrier', 
      desc: 'Le calendrier d\'émission est publié sur une base trimestrielle. Consultez-le régulièrement afin de ne manquer aucune opportunité d\'investissement.',
      icon: Calendar
    },
    { 
      num: 3, 
      title: 'Consultez l\'avis d\'appel d\'offres', 
      desc: 'À la suite du calendrier, les avis d\'appels d\'offres précisent les caractéristiques de chaque émission. Vous pouvez alors donner vos instructions à votre gestionnaire.',
      icon: FileText
    },
    { 
      num: 4, 
      title: 'Découvrez les résultats', 
      desc: 'Les résultats des émissions sont publiés 24 heures au plus tard. Les résultats sont disponibles sur notre site, vous pourrez ainsi connaître votre rendement.',
      icon: TrendingUp
    },
    { 
      num: 5, 
      title: 'Profitez de votre investissement', 
      desc: 'Les modalités de remboursement du titre sont indiquées sur l\'avis d\'appel d\'offres publié en amont.',
      icon: Shield
    },
  ];

  return (
    <section className="bg-linear-to-r from-blue-600 to-blue-800 py-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Souscrivez en 5 Étapes Simples</h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Un processus clair et transparent pour investir en toute confiance dans les titres publics
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map(step => {
            const IconComponent = step.icon;
            return (
              <div key={step.num} className="group">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 h-full group-hover:scale-105">
                  <div className="text-center mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-white/30 transition-colors">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-white text-2xl font-extrabold mb-2">{step.num}</div>
                    <h3 className="text-white font-bold text-lg mb-3 leading-tight">{step.title}</h3>
                  </div>
                  <p className="text-blue-100 text-sm leading-relaxed text-center">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const EntreprisesPage = () => {
  return (
    <>
      {/* Header modernisé */}
      <header className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-blue-600/20 to-purple-600/20"></div>
        <Image
          src="/images/investir-entreprise.png"
          alt="Investir pour le compte de votre entreprise avec les titres publics"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative container mx-auto px-40 py-8">
          <div className="flex items-center gap-4 mb-6">
            <Link 
              href="/titres-publics/produits"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux produits
            </Link>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">
                Entreprises
              </span>
            </div>
          </div>

          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-linear-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                  Investir pour votre Entreprise
                </h1>
                <p className="text-xl text-white/90 leading-relaxed">
                  Accroissez votre trésorerie et diversifiez vos placements en toute sécurité avec les titres publics.
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <main>
        <ProductComparison />
        <ProcessSteps />
        
        {/* Section d'appel à l'action */}
        <section className="bg-linear-to-br from-white to-blue-50/90 py-16">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 shadow-lg border border-white/20">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Prêt à investir dans les titres publics ?</h2>
              <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
                Rejoignez les entreprises qui font confiance aux titres publics pour optimiser leur trésorerie et sécuriser leurs investissements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/intermediaries/svt" 
                  className="inline-flex items-center gap-2 bg-linear-to-r from-green-600 to-green-700 text-white font-semibold py-4 px-8 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <Users className="w-5 h-5" />
                  Trouvez un Établissement Agréé
                </Link>
                <Link 
                  href="/devenir-investisseur" 
                  className="inline-flex items-center gap-2 bg-white text-slate-700 font-semibold py-4 px-8 rounded-xl border border-slate-300 hover:bg-slate-50 transition-all duration-200"
                >
                  <FileText className="w-5 h-5" />
                  Guide Complet
                </Link>
              </div>
            </div>

            {/* Informations complémentaires */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="text-center p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Sécurité Maximale</h3>
                <p className="text-sm text-slate-600">Investissements garantis par l&apos;État congolais</p>
              </div>
              
              <div className="text-center p-6">
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Rendements Compétitifs</h3>
                <p className="text-sm text-slate-600">Des taux attractifs pour votre trésorerie</p>
              </div>
              
              <div className="text-center p-6">
                <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Flexibilité</h3>
                <p className="text-sm text-slate-600">Court, moyen et long terme selon vos besoins</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default EntreprisesPage;