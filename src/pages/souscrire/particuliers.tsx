// src/pages/souscrire/particuliers.tsx

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, TrendingUp, Shield, Clock, Calendar, FileText, Users, Heart, PiggyBank } from 'lucide-react';

// Composant pour comparer les produits BTA et OTA
const ProductComparison = () => (
  <section className="bg-linear-to-br from-white to-blue-50/80 py-16">
    <div className="container mx-auto px-6 max-w-6xl">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Produits Disponibles pour Votre Épargne</h2>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          Sur le Marché des Titres Publics du Congo, faites fructifier votre épargne avec des Bons du Trésor Assimilables (BTA) et des Obligations du Trésor Assimilables (OTA).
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
            Les BTA sont des titres de créances à court terme émis par l&apos;État. Parfaits pour sécuriser votre épargne à court terme avec des rendements attractifs.
          </p>
          
          <div className="bg-blue-50/50 rounded-xl p-4 mb-6 border border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span className="font-semibold text-blue-900">Durée du Placement :</span>
            </div>
            <p className="text-blue-800">Inférieure à 2 ans - Idéal pour vos projets à court terme</p>
          </div>

          <div>
            <h4 className="text-slate-900 font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              Pourquoi choisir les BTA ?
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 shrink-0"></div>
                <span className="text-slate-600">Rendements plus avantageux que l&apos;épargne classique</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 shrink-0"></div>
                <span className="text-slate-600">Sécurité absolue de votre capital</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 shrink-0"></div>
                <span className="text-slate-600">Flexibilité pour vos projets immédiats</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Carte OTA */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-linear-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center">
              <PiggyBank className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-green-600">OTA</h3>
              <p className="font-semibold text-slate-700">Obligations Assimilables du Trésor</p>
            </div>
          </div>
          
          <p className="text-slate-600 mb-6 leading-relaxed">
            Les OTA sont des titres de créances à moyen et long terme émis par l&apos;État. Parfaits pour constituer une épargne sur la durée.
          </p>
          
          <div className="bg-green-50/50 rounded-xl p-4 mb-6 border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-green-600" />
              <span className="font-semibold text-green-900">Durée du Placement :</span>
            </div>
            <p className="text-green-800">2 ans et plus - Idéal pour votre épargne long terme</p>
          </div>

          <div>
            <h4 className="text-slate-900 font-bold mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" />
              Pourquoi choisir les OTA ?
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 shrink-0"></div>
                <span className="text-slate-600">Rendements réguliers et prévisibles</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 shrink-0"></div>
                <span className="text-slate-600">Sécurité garantie par l&apos;État</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 shrink-0"></div>
                <span className="text-slate-600">Idéal pour préparer l&apos;avenir (études, retraite, projet immobilier)</span>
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
      title: 'Ouvrez un compte-titres', 
      desc: 'Rendez-vous dans une banque agréée (SVT) pour ouvrir un compte-titres. C\'est simple et rapide.',
      icon: Users
    },
    { 
      num: 2, 
      title: 'Suivez le calendrier', 
      desc: 'Consultez régulièrement le calendrier trimestriel des émissions pour ne manquer aucune opportunité.',
      icon: Calendar
    },
    { 
      num: 3, 
      title: 'Consultez les offres', 
      desc: 'Les avis d\'appels d\'offres détaillent chaque émission. Donnez vos instructions à votre banque.',
      icon: FileText
    },
    { 
      num: 4, 
      title: 'Découvrez vos résultats', 
      desc: 'Les résultats sont publiés sous 24h. Suivez vos rendements directement depuis notre site.',
      icon: TrendingUp
    },
    { 
      num: 5, 
      title: 'Profitez sereinement', 
      desc: 'Votre épargne est sécurisée et fructifie. Les modalités de remboursement sont clairement définies.',
      icon: Heart
    },
  ];

  return (
    <section className="bg-linear-to-r from-purple-600 to-purple-800 py-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Investissez en 5 Étapes Simples</h2>
          <p className="text-purple-100 text-lg max-w-2xl mx-auto">
            Un processus clair et accessible pour faire fructifier votre épargne en toute sérénité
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
                  <p className="text-purple-100 text-sm leading-relaxed text-center">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const ParticuliersPage = () => {
  return (
    <>
      {/* Header modernisé */}
      <header className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-purple-600/20 to-pink-600/20"></div>
        <Image
          src="/images/famille.png"
          alt="Faire fructifier votre épargne avec les titres publics"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative container mx-auto px-50 py-8">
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
                Particuliers
              </span>
            </div>
          </div>

          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-linear-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center">
                <PiggyBank className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                  Faites Fructifier Votre Épargne
                </h1>
                <p className="text-xl text-white/90 leading-relaxed">
                  Optez pour les titres publics, une épargne sécurisée avec des rendements plus avantageux que l&apos;épargne classique.
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <main>
        <ProductComparison />
        <ProcessSteps />
        
        {/* Avantages pour les particuliers */}
        <section className="bg-linear-to-br from-white to-purple-50/80 py-16">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Pourquoi Choisir les Titres Publics ?</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Découvrez les avantages exclusifs des titres publics pour sécuriser et faire fructifier votre épargne
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Sécurité Maximale</h3>
                <p className="text-slate-600 text-sm">Votre épargne est garantie par l&apos;État congolais</p>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Rendements Attractifs</h3>
                <p className="text-slate-600 text-sm">Des taux plus avantageux que l&apos;épargne traditionnelle</p>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Flexibilité</h3>
                <p className="text-slate-600 text-sm">Court, moyen ou long terme selon vos projets</p>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-amber-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Utilité Publique</h3>
                <p className="text-slate-600 text-sm">Votre épargne contribue au développement du pays</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section d'appel à l'action */}
        <section className="bg-linear-to-br from-white to-blue-50/80 py-16">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 shadow-lg border border-white/20">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Prêt à faire fructifier votre épargne ?</h2>
              <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
                Rejoignez les milliers de particuliers qui ont choisi la sécurité et la performance des titres publics pour leur épargne.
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
                  Guide du Débutant
                </Link>
              </div>
            </div>

            {/* Témoignages/infos complémentaires */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div className="bg-blue-50/50 border border-blue-200 rounded-2xl p-6 text-left">
                <h3 className="font-semibold text-blue-900 mb-3">Idéal pour tous vos projets</h3>
                <ul className="text-sm text-blue-800 space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                    Épargne de précaution
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                    Projets familiaux (mariage, études)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                    Préparation de la retraite
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                    Acquisition immobilière
                  </li>
                </ul>
              </div>
              
              <div className="bg-purple-50/50 border border-purple-200 rounded-2xl p-6 text-left">
                <h3 className="font-semibold text-purple-900 mb-3">Accessible à tous</h3>
                <ul className="text-sm text-purple-800 space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                    Aucun montant minimum requis
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                    Démarches simplifiées
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                    Accompagnement personnalisé
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                    Transparence totale
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default ParticuliersPage;