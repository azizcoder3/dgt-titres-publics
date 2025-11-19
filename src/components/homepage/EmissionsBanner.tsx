// src/components/homepage/EmissionsBanner.tsx

import { mockTitres } from '@/lib/mockData';
import Link from 'next/link';

const EmissionCard = ({ titre }: { titre: typeof mockTitres[0] }) => {
  const isUpcoming = titre.status === 'a_venir';
  const tagBgColor = titre.type === 'BTA' 
    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white' 
    : 'bg-gradient-to-r from-green-500 to-green-600 text-white';
  
  const statusBgColor = isUpcoming 
    ? 'bg-blue-100 text-blue-800 border border-blue-200' 
    : 'bg-gray-100 text-gray-800 border border-gray-200';

  return (
    <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200">
      <div className="flex justify-between items-start mb-4">
        <span className={`px-3 py-1.5 text-sm font-bold rounded-full ${tagBgColor} shadow-sm`}>
          {titre.type}
        </span>
        <span className={`px-3 py-1.5 text-xs font-semibold rounded-full ${statusBgColor}`}>
          {isUpcoming ? 'À venir' : 'Clôturée'}
        </span>
      </div>
      
      <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{titre.name}</h3>
      <p className="text-sm text-gray-500 font-mono mb-4">ISIN: {titre.isin}</p>
      
      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600 font-medium">Date d&apos;adjudication :</span>
          <span className="text-gray-900 font-semibold">
            {new Date(titre.auction_date).toLocaleDateString('fr-FR')}
          </span>
        </div>
        {isUpcoming ? (
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600 font-medium">Montant offert :</span>
            <span className="text-gray-900 font-semibold">
              {titre.amount_offered?.toLocaleString('fr-FR')} M FCFA
            </span>
          </div>
        ) : (
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600 font-medium">Montant servi :</span>
            <span className="text-gray-900 font-semibold">
              {titre.amount_allocated?.toLocaleString('fr-FR')} M FCFA
            </span>
          </div>
        )}
      </div>

      <Link 
        href={`/titres-publics/${titre.isin}`} 
        className="block w-full text-center bg-linear-to-r from-gray-800 to-gray-900 text-white font-semibold py-3 px-4 rounded-xl hover:from-gray-900 hover:to-black transition-all duration-200 shadow-md hover:shadow-lg"
      >
        Voir les détails
      </Link>
    </div>
  );
};

const EmissionsBanner = () => {
  const upcomingEmissions = mockTitres.filter(t => t.status === 'a_venir').slice(0, 2);
  const latestResults = mockTitres.filter(t => t.status === 'clos').slice(0, 2);

  return (
    <section className="bg-linear-to-br from-white to-blue-50/80 py-20">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Colonne 1: Émissions à venir */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Prochaines émissions</h2>
            </div>
            <div className="space-y-6">
              {upcomingEmissions.map(titre => <EmissionCard key={titre.isin} titre={titre} />)}
            </div>
            <Link href="/titres-publics/calendrier" className="group inline-flex items-center mt-8 text-blue-600 font-bold hover:text-blue-700 transition-colors">
              Voir tout le calendrier
              <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
              </svg>
            </Link>
          </div>

          {/* Colonne 2: Derniers Résultats */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Derniers résultats</h2>
            </div>
            <div className="space-y-6">
              {latestResults.map(titre => <EmissionCard key={titre.isin} titre={titre} />)}
            </div>
            <Link href="/titres-publics/emissions" className="group inline-flex items-center mt-8 text-blue-600 font-bold hover:text-blue-700 transition-colors">
              Voir tous les résultats
              <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmissionsBanner;