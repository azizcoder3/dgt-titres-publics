// src/components/homepage/EmissionsBanner.tsx

import { Titre } from '@/lib/supabaseTypes'; 
import Link from 'next/link';
import { Calendar, FileText } from 'lucide-react'; // Assurez-vous d'avoir installé lucide-react

interface EmissionCardProps {
  titre: Titre;
}

// --- COMPOSANT CARTE (Inchangé) ---
const EmissionCard = ({ titre }: EmissionCardProps) => {
  const isUpcoming = titre.status === 'a_venir';
  
  const tagBgColor = titre.type === 'BTA' 
    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-amber-500/20' 
    : 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-green-500/20';
  
  const statusBgColor = isUpcoming 
    ? 'bg-blue-50 text-blue-700 border border-blue-100' 
    : 'bg-gray-50 text-gray-700 border border-gray-100';

  const formatFullAmount = (amount: number | null | undefined) => {
    if (!amount) return 'N/A';
    const fullAmount = amount * 1000000;
    return `${fullAmount.toLocaleString('fr-FR')} FCFA`;
  };

  return (
    <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <span className={`px-3 py-1 text-xs font-bold rounded-full shadow-sm uppercase tracking-wide ${tagBgColor}`}>
          {titre.type}
        </span>
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${statusBgColor}`}>
          {isUpcoming ? 'À venir' : 'Clôturée'}
        </span>
      </div>
      
      <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
        {titre.name || 'Titre sans nom'}
      </h3>
      <p className="text-xs text-gray-500 font-mono mb-5 bg-gray-50 inline-block px-2 py-1 rounded">
        {titre.isin}
      </p>
      
      <div className="space-y-3 mb-6 border-t border-gray-50 pt-4">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-500">Date d&apos;adjudication</span>
          <span className="text-gray-900 font-semibold">
            {titre.auction_date ? new Date(titre.auction_date).toLocaleDateString('fr-FR') : 'N/A'}
          </span>
        </div>
        {isUpcoming ? (
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500">Montant offert</span>
            <span className="text-blue-600 font-bold text-base">
              {formatFullAmount(titre.amount_offered)}
            </span>
          </div>
        ) : (
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500">Montant servi</span>
            <span className="text-green-600 font-bold text-base">
              {formatFullAmount(titre.amount_allocated)}
            </span>
          </div>
        )}
      </div>

      <Link 
        href={`/titres-publics/titre/${titre.isin}`} 
        className="block w-full text-center bg-slate-900 text-white font-medium py-3 px-4 rounded-xl hover:bg-slate-800 transition-colors shadow-md hover:shadow-lg text-sm"
      >
        Voir les détails
      </Link>
    </div>
  );
};

// --- NOUVEAU COMPOSANT : État Vide ---
const EmptyState = ({ type }: { type: 'upcoming' | 'results' }) => {
  const isUpcoming = type === 'upcoming';
  
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 text-center h-full min-h-[300px]">
      <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${isUpcoming ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
        {isUpcoming ? <Calendar className="w-8 h-8" /> : <FileText className="w-8 h-8" />}
      </div>
      <h4 className="text-lg font-semibold text-slate-900 mb-2">
        {isUpcoming ? "Aucune émission programmée" : "Aucun résultat récent"}
      </h4>
      <p className="text-sm text-slate-500 max-w-xs">
        {isUpcoming 
          ? "Il n'y a pas d'adjudication confirmée pour le moment. Veuillez consulter le calendrier prévisionnel."
          : "Les résultats des dernières adjudications seront publiés ici dès leur disponibilité."
        }
      </p>
      {isUpcoming && (
        <Link href="/operations/calendrier-indicatif" className="mt-4 text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline">
          Voir les prévisions →
        </Link>
      )}
    </div>
  );
};

interface EmissionsBannerProps {
  upcomingEmissions: Titre[];
  latestResults: Titre[];
}

const EmissionsBanner = ({ upcomingEmissions, latestResults }: EmissionsBannerProps) => {
  return (
    <section className="bg-linear-to-br from-white to-blue-50/80 py-20 border-t border-white/50">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="text-center mb-16">
             <h2 className="text-4xl font-bold text-gray-900 mb-4">Communiqués de presse</h2>
             <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                 Suivez l&apos;actualité des émissions et consultez les derniers résultats d&apos;adjudication.
             </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Colonne 1: Émissions à venir */}
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between mb-8 border-b border-gray-200 pb-4">
              <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500 animate-pulse"></span>
                Prochaines émissions
              </h3>
            </div>
            
            <div className="space-y-6 grow">
              {upcomingEmissions.length > 0 ? (
                upcomingEmissions.map(titre => <EmissionCard key={titre.isin} titre={titre} />)
              ) : (
                // Affichage du message si vide
                <EmptyState type="upcoming" />
              )}
            </div>
            
            <Link href="/titres-publics/calendrier" className="group inline-flex items-center mt-8 text-blue-600 font-bold hover:text-blue-800 transition-colors">
              Voir le calendrier complet
              <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
              </svg>
            </Link>
          </div>

          {/* Colonne 2: Derniers Résultats */}
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between mb-8 border-b border-gray-200 pb-4">
              <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                Derniers résultats
              </h3>
            </div>
            
            <div className="space-y-6 grow">
              {latestResults.length > 0 ? (
                latestResults.map(titre => <EmissionCard key={titre.isin} titre={titre} />)
              ) : (
                // Affichage du message si vide
                <EmptyState type="results" />
              )}
            </div>
            
            <Link href="/operations/dernieres-adjudications" className="group inline-flex items-center mt-8 text-blue-600 font-bold hover:text-blue-800 transition-colors">
              Consulter l&apos;historique des résultats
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