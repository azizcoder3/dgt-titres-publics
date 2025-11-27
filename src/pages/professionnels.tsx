// src/pages/professionnels.tsx

import Head from 'next/head';
import Link from 'next/link';
import { Lock, ShieldCheck, BarChart3, FileText } from 'lucide-react';

const ProfessionalsPage = () => {
  return (
    <>
      <Head>
        <title>Espace Professionnel | DGT Congo</title>
      </Head>

      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* En-tête simple */}
        <div className="bg-slate-900 py-12 text-center">
          <h1 className="text-3xl font-bold text-white">Espace Professionnel</h1>
          <p className="text-slate-400 mt-2">Accès réservé aux Spécialistes en Valeurs du Trésor (SVT)</p>
        </div>

        <main className="grow container mx-auto px-6 -mt-8 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            
            {/* COLONNE GAUCHE : Connexion (Simulée) */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-blue-600">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                  <Lock className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Connexion sécurisée</h2>
              </div>
              
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Identifiant SVT</label>
                  <input type="text" className="w-full px-4 py-2 text-gray-400 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="Ex: SVT-001" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
                  <input type="password" className="w-full px-4 py-2 text-gray-400 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="••••••••" />
                </div>
                <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors">
                  Se connecter à la plateforme
                </button>
                <p className="text-xs text-center text-gray-500 mt-4">
                  Accès restreint aux institutions agréées par la Direction Générale du Trésor.
                </p>
              </form>
            </div>

            {/* COLONNE DROITE : Information & Recrutement */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Pourquoi rejoindre le réseau ?</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="shrink-0">
                    <ShieldCheck className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Accès Privilégié</h3>
                    <p className="text-sm text-gray-600">Participez directement aux adjudications et accédez aux données de marché en temps réel.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0">
                    <BarChart3 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Analyses Détaillées</h3>
                    <p className="text-sm text-gray-600">Consultez les rapports confidentiels et les prévisions de trésorerie.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0">
                    <FileText className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Documentation SVT</h3>
                    <p className="text-sm text-gray-600">Téléchargez les cahiers des charges et les conventions.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-100">
                <h3 className="font-bold text-gray-900 mb-2">Vous souhaitez devenir SVT ?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Consultez les conditions d&apos;éligibilité et la procédure d&apos;agrément.
                </p>
                <Link 
                  href="/titres-publics/documentation" 
                  className="inline-block w-full text-center px-4 py-2 border-2 border-slate-900 text-slate-900 font-semibold rounded-lg hover:bg-slate-900 hover:text-white transition-all"
                >
                  Consulter le cahier des charges
                </Link>
              </div>
            </div>

          </div>
        </main>
      </div>
    </>
  );
};

export default ProfessionalsPage;