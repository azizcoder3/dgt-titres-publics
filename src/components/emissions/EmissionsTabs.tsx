// src/components/emissions/EmissionsTabs.tsx
import React, { useState, useMemo, Fragment } from 'react';
import { Tab } from '@headlessui/react';
import { useRouter } from 'next/router';
import { Titre } from '@/lib/supabaseTypes'; // Assurez-vous d'importer depuis vos types réels (types.ts ou supabaseTypes)
import Link from 'next/link';

// --------------------------------------------------------------------------
// Helpers de formatage
// --------------------------------------------------------------------------
function formatDate(d?: string | null) {
  if (!d) return "N/A";
  const date = new Date(d);
  return isNaN(date.getTime()) 
    ? "N/A" 
    : date.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
}

// --------------------------------------------------------------------------
// Pagination
// --------------------------------------------------------------------------
const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange 
}: { 
  currentPage: number; 
  totalPages: number; 
  onPageChange: (page: number) => void;
}) => {
  if (totalPages <= 1) return null;

  const getVisiblePages = () => {
    const delta = 1;
    const range: (number | '...')[] = [];
    const rangeWithDots: (number | '...')[] = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) rangeWithDots.push(1, '...');
    else if (currentPage - delta === 2) rangeWithDots.push(1);

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) rangeWithDots.push('...', totalPages);
    else if (currentPage + delta === totalPages - 1) rangeWithDots.push(totalPages);
    
    if (rangeWithDots[0] !== 1) rangeWithDots.unshift(1);
    if (rangeWithDots[rangeWithDots.length - 1] !== totalPages) rangeWithDots.push(totalPages);

    return [...new Set(rangeWithDots)];
  };

  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-sm border-t border-slate-200 rounded-b-2xl">
      <div className="flex items-center space-x-2 text-sm text-slate-600">
        <span>Page {currentPage} sur {totalPages}</span>
      </div>
      <div className="flex space-x-2">
        <button 
          onClick={() => onPageChange(currentPage - 1)} 
          disabled={currentPage === 1} 
          className="inline-flex items-center gap-1 px-3 py-1.5 text-sm text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          Précédent
        </button>
        {getVisiblePages().map((page, index) => (
          <button 
            key={index} 
            onClick={() => typeof page === 'number' && onPageChange(page)} 
            disabled={page === '...'} 
            className={`px-3 py-1.5 text-sm border rounded-lg transition-all duration-200 ${
              currentPage === page 
                ? 'bg-linear-to-r from-blue-600 to-blue-700 text-white border-blue-600 shadow-md' 
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            } ${page === '...' ? 'cursor-default' : 'cursor-pointer'}`}
          >
            {page}
          </button>
        ))}
        <button 
          onClick={() => onPageChange(currentPage + 1)} 
          disabled={currentPage === totalPages} 
          className="inline-flex items-center gap-1 px-3 py-1.5 text-sm text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          Suivant
        </button>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// TABLEAU DES ÉMISSIONS (À Venir) - MODIFIÉ
// --------------------------------------------------------------------------
const EmissionsTable = ({ titres }: { titres: Titre[] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(titres.length / itemsPerPage);
  const currentItems = titres.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px]">
          <thead>
            <tr className="bg-linear-to-r from-slate-900 to-blue-900 text-white">
              {/* ... (les autres en-têtes ne changent pas) ... */}
              <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Désignation</th>
              <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Instrument</th>
              <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Date d&apos;adjudication</th>
              
              {/* --- CORRECTION 1 : Titre de la colonne modifié pour la clarté --- */}
              <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Montant offert *</th>
              
              <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Échéance</th>
              <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Maturité</th>
              <th className="px-6 py-4 text-left font-semibold">Détails</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {currentItems.map((titre) => (
              <tr key={titre.isin} className="hover:bg-slate-50/80 transition-colors group">
                {/* ... (les premières colonnes ne changent pas) ... */}
                
                <td className="px-6 py-4 border-r border-slate-200">
                  <div className="flex items-start space-x-3">
                    <div className={`shrink-0 w-2 h-2 mt-2 rounded-full ${titre.type === 'BTA' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                        {titre.name}
                      </div>
                      <div className="text-xs text-slate-500 font-mono mt-1">{titre.code}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 border-r border-slate-200">
                  <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                    titre.type === 'BTA' ? 'bg-amber-100 text-amber-800 border border-amber-200' : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                  }`}>
                    {titre.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-700 border-r border-slate-200">{formatDate(titre.auction_date)}</td>
                
                {/* --- CORRECTION 2 : Affichage du montant brut sans "FCFA" --- */}
                <td className="px-6 py-4 text-sm font-semibold text-slate-900 border-r border-slate-200 font-mono">
                  {titre.amount_offered ? (titre.amount_offered).toLocaleString('fr-FR') : '--'}
                </td>
                
                <td className="px-6 py-4 text-sm text-slate-700 border-r border-slate-200">{formatDate(titre.maturity_date)}</td>
                <td className="px-6 py-4 text-sm text-slate-900 border-r border-slate-200">
                  {titre.maturity_months ? `${titre.maturity_months} mois` : '--'}
                </td>
                <td className="px-6 py-4 text-sm font-medium">
                  <Link href={`/titres-publics/titre/${titre.isin}`} className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                    Plus d&apos;info
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- CORRECTION 3 : Ajout de la note de bas de tableau --- */}
      <div className="bg-slate-50 px-6 py-3 border-t border-slate-200">
        <p className="text-xs text-slate-500 font-medium italic">
          * Les montants sont exprimés en millions de FCFA.
        </p>
      </div>

      {/* ... (le reste du composant : état vide, pagination...) ... */}
      {titres.length === 0 ? (
        <div className="text-center py-16 px-4">
          <h3 className="text-lg font-semibold text-slate-600 mb-2">Aucune émission à venir</h3>
          <p className="text-slate-500 max-w-md mx-auto">Les prochaines émissions seront publiées prochainement.</p>
        </div>
      ) : (
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      )}
    </div>
  );
};


// --------------------------------------------------------------------------
// TABLEAU DES ÉMISSIONS PLANIFIÉES
// --------------------------------------------------------------------------
const PlannedTable = ({ titres }: { titres: Titre[] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(titres.length / itemsPerPage);
  const currentItems = titres.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr className="bg-linear-to-r from-slate-900 to-green-900 text-white">
              <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Désignation</th>
              <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Instrument</th>
              <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Date d&apos;adjudication (Indicative)</th>
              <th className="px-6 py-4 text-left font-semibold">Maturité</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {currentItems.map((titre) => (
              <tr key={titre.isin} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-6 py-4 border-r border-slate-200">
                  <div className="flex items-start space-x-3">
                    <div className={`shrink-0 w-2 h-2 mt-2 rounded-full ${titre.type === 'BTA' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-slate-900 truncate group-hover:text-green-600 transition-colors">
                        {titre.name}
                      </div>
                      <div className="text-xs text-slate-500 font-mono mt-1">{titre.code}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 border-r border-slate-200">
                  <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${titre.type === 'BTA' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                    {titre.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-700 border-r border-slate-200">{formatDate(titre.auction_date)}</td>
                <td className="px-6 py-4 text-sm text-slate-900">{titre.maturity_months ? `${titre.maturity_months} mois` : '--'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {titres.length === 0 ? (
        <div className="text-center py-16 px-4">
          <h3 className="text-lg font-semibold text-slate-600 mb-2">Aucune émission planifiée</h3>
          <p className="text-slate-500 max-w-md mx-auto">Le calendrier des futures émissions sera publié prochainement.</p>
        </div>
      ) : (
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      )}
    </div>
  );
};

// --------------------------------------------------------------------------
// COMPOSANT PRINCIPAL
// --------------------------------------------------------------------------
type TabKey = 'a_venir' | 'planifie';
const tabKeys: TabKey[] = ['a_venir', 'planifie'];

function keyToIndex(k?: string | null): number {
  if (!k) return 0;
  const idx = tabKeys.indexOf(k as TabKey);
  return idx === -1 ? 0 : idx;
}

interface EmissionsTabsProps {
  titres: Titre[]; // Titres est maintenant obligatoire et vient de Supabase
}

function EmissionsTabs({ titres }: EmissionsTabsProps) {
  const router = useRouter();

  // FILTRAGE BASÉ UNIQUEMENT SUR LES DONNÉES DE LA DB
  const upcoming = useMemo(() => titres.filter(t => t.status === 'a_venir'), [titres]);
  const planned = useMemo(() => titres.filter(t => t.status === 'planifie'), [titres]);

  const tabs = [
    { key: 'a_venir' as TabKey, name: 'Émissions à Venir', count: upcoming.length, description: 'Prochaines adjudications programmées.' },
    { key: 'planifie' as TabKey, name: 'Émissions Planifiées', count: planned.length, description: 'Calendrier indicatif des futures émissions.' }
  ];

  const selectedIndex = useMemo(() => keyToIndex(router.query.tab as string), [router.query.tab]);

  const onTabChange = (newIndex: number) => {
    const newKey = tabKeys[newIndex];
    router.replace({ query: { ...router.query, tab: newKey } }, undefined, { shallow: true });
  };

  return (
    <div className="w-full">
      {/* Bannière d'information */}
      <div className="bg-linear-to-r from-amber-50 to-amber-100 border border-amber-200 rounded-2xl p-6 mb-8">
        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-amber-500 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-amber-800 font-medium">
              Pour consulter les détails des émissions planifiées, veuillez vous rendre à la page{' '}
              <Link href="/operations/calendrier-indicatif" className="text-amber-900 font-bold underline hover:text-amber-950">
                Calendrier Indicatif
              </Link>.
            </p>
          </div>
        </div>
      </div>

      <Tab.Group selectedIndex={selectedIndex} onChange={onTabChange}>
        <Tab.List className="flex space-x-2 rounded-2xl bg-white/80 backdrop-blur-sm p-2 mb-8 border border-white/20 shadow-lg">
          {tabs.map((tab) => (
            <Tab 
              key={tab.key} 
              className={({ selected }) => `flex-1 py-4 text-sm font-semibold leading-5 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                selected 
                  ? 'bg-linear-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/20' 
                  : 'text-slate-700 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              <div className="flex flex-col items-center">
                <span className="font-bold text-base">{tab.name}</span>
                <span className={`text-xs mt-2 px-3 py-1 rounded-full font-medium ${
                  tab.count > 0 
                    ? 'bg-white/20 text-white' 
                    : 'bg-slate-100 text-slate-500'
                }`}>
                  {tab.count} émission{tab.count !== 1 ? 's' : ''}
                </span>
              </div>
            </Tab>
          ))}
        </Tab.List>

        <Tab.Panels as={Fragment}>
          <Tab.Panel className="focus:outline-none transition-all duration-300">
            <EmissionsTable titres={upcoming} />
          </Tab.Panel>
          <Tab.Panel className="focus:outline-none transition-all duration-300">
            <PlannedTable titres={planned} />
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  );
}

export default EmissionsTabs;









// // src/components/emissions/EmissionsTabs.tsx
// import React, { useState, useMemo, Fragment } from 'react';
// import { Tab } from '@headlessui/react';
// import { useRouter } from 'next/router';
// import { mockTitres, mockCalendrierIndicatif, Titre as MockTitre, IndicatifLigne } from '@/lib/mockData';
// import { Titre } from '@/lib/supabaseTypes';
// import Link from 'next/link';

// // --------------------------------------------------------------------------
// // Helpers (inchangés)
// // --------------------------------------------------------------------------
// function safeParseDate(d?: string | null): string | undefined {
//   if (!d) return undefined;
//   if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
//   const slashMatch = d.match(/^(\d{2})[\/-](\d{2})[\/-](\d{4})$/);
//   if (slashMatch) {
//     const [, dd, mm, yyyy] = slashMatch;
//     return `${yyyy}-${mm}-${dd}`;
//   }
//   const parsed = new Date(d);
//   if (!isNaN(parsed.getTime())) {
//     const yyyy = parsed.getFullYear();
//     const mm = String(parsed.getMonth() + 1).padStart(2, '0');
//     const dd = String(parsed.getDate()).padStart(2, '0');
//     return `${yyyy}-${mm}-${dd}`;
//   }
//   return undefined;
// }

// function formatDate(d?: string | null) {
//   if (!d) return "N/A";
//   const iso = safeParseDate(d);
//   if (!iso) return "N/A";
//   return new Date(iso).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
// }

// function parseEcheanceToMonths(e: string | undefined): number {
//   if (!e) return 0;
//   const s = e.toUpperCase();
//   const yearMatch = s.match(/(\d+)\s*AN/);
//   if (yearMatch) {
//     return parseInt(yearMatch[1], 10) * 12;
//   }
//   const weekMatch = s.match(/(\d+)\s*SEMAINE/);
//   if (weekMatch) {
//     const weeks = parseInt(weekMatch[1], 10);
//     return Math.max(1, Math.round(weeks / 4.345));
//   }
//   const monthMatch = s.match(/(\d+)\s*MOIS/);
//   if (monthMatch) {
//     return parseInt(monthMatch[1], 10);
//   }
//   return 0;
// }

// function detectTypeFromInstrument(instr: string | undefined): 'BTA' | 'OTA' {
//   if (!instr) return 'BTA';
//   const s = instr.toUpperCase();
//   if (s.includes('BTA')) return 'BTA';
//   if (s.includes('OTA')) return 'OTA';
//   if (s.includes('SYNDICATION')) return 'OTA';
//   return 'BTA';
// }

// function mapIndicatifToTitre(line: IndicatifLigne, index: number): MockTitre {
//   const auctionIso = safeParseDate(line.dateAdjudication) ?? safeParseDate(line.dateAnnonce) ?? safeParseDate(line.dateValeur);
//   const maturityMonths = parseEcheanceToMonths(line.echeance);
//   const detectedType = detectTypeFromInstrument(line.instrument);

//   const isin = `CAL_${String(index).padStart(3, '0')}_${line.mois.slice(0,3).toUpperCase()}`;
//   const name = `${line.instrument} — planifié (${line.mois})`;
//   const code = `${line.instrument} ${line.echeance ?? ''}`.trim();

//   return {
//     isin,
//     name,
//     code,
//     type: detectedType,
//     status: 'planifie',
//     auction_date: auctionIso ?? '',
//     maturity_date: '',
//     maturity_months: maturityMonths,
//   } as MockTitre;
// }

// // --------------------------------------------------------------------------
// // Pagination modernisée
// // --------------------------------------------------------------------------
// const Pagination = ({ 
//   currentPage, 
//   totalPages, 
//   onPageChange 
// }: { 
//   currentPage: number; 
//   totalPages: number; 
//   onPageChange: (page: number) => void;
// }) => {
//   if (totalPages <= 1) return null;

//   const getVisiblePages = () => {
//     const delta = 1;
//     const range: (number | '...')[] = [];
//     const rangeWithDots: (number | '...')[] = [];

//     for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
//       range.push(i);
//     }

//     if (currentPage - delta > 2) {
//       rangeWithDots.push(1, '...');
//     } else if (currentPage - delta === 2) {
//       rangeWithDots.push(1);
//     }

//     rangeWithDots.push(...range);

//     if (currentPage + delta < totalPages - 1) {
//       rangeWithDots.push('...', totalPages);
//     } else if (currentPage + delta === totalPages - 1) {
//       rangeWithDots.push(totalPages);
//     }
    
//     if (rangeWithDots[0] !== 1) {
//         rangeWithDots.unshift(1);
//     }
//     if (rangeWithDots[rangeWithDots.length - 1] !== totalPages) {
//         rangeWithDots.push(totalPages);
//     }

//     return [...new Set(rangeWithDots)];
//   };

//   return (
//     <div className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-sm border-t border-slate-200 rounded-b-2xl">
//       <div className="flex items-center space-x-2 text-sm text-slate-600">
//         <span>Page {currentPage} sur {totalPages}</span>
//       </div>
//       <div className="flex space-x-2">
//         <button 
//           onClick={() => onPageChange(currentPage - 1)} 
//           disabled={currentPage === 1} 
//           className="inline-flex items-center gap-1 px-3 py-1.5 text-sm text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
//         >
//           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//           </svg>
//           Précédent
//         </button>
//         {getVisiblePages().map((page, index) => (
//           <button 
//             key={index} 
//             onClick={() => typeof page === 'number' && onPageChange(page)} 
//             disabled={page === '...'} 
//             className={`px-3 py-1.5 text-sm border rounded-lg transition-all duration-200 ${
//               currentPage === page 
//                 ? 'bg-linear-to-r from-blue-600 to-blue-700 text-white border-blue-600 shadow-md' 
//                 : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
//             } ${page === '...' ? 'cursor-default' : 'cursor-pointer'}`}
//           >
//             {page}
//           </button>
//         ))}
//         <button 
//           onClick={() => onPageChange(currentPage + 1)} 
//           disabled={currentPage === totalPages} 
//           className="inline-flex items-center gap-1 px-3 py-1.5 text-sm text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
//         >
//           Suivant
//           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//           </svg>
//         </button>
//       </div>
//     </div>
//   );
// };

// // --------------------------------------------------------------------------
// // TABLEAU DES ÉMISSIONS MODERNISÉ
// // --------------------------------------------------------------------------
// const EmissionsTable = ({ titres }: { titres: TitreUnion[] }) => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 5;
//   const totalPages = Math.ceil(titres.length / itemsPerPage);
//   const currentItems = titres.slice((currentPage - 1) * itemsPerPage, (currentPage - 1) * itemsPerPage + itemsPerPage);

//   return (
//     <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
//       <div className="overflow-x-auto">
//         <table className="w-full min-w-[1000px]">
//           <thead>
//             <tr className="bg-linear-to-r from-slate-900 to-blue-900 text-white">
//               <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Désignation</th>
//               <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Instrument</th>
//               <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Date d&apos;adjudication</th>
//               <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Montant offert</th>
//               <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Échéance</th>
//               <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Maturité</th>
//               <th className="px-6 py-4 text-left font-semibold">Détails</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-slate-200">
//             {currentItems.map((titre, index) => (
//               <tr key={titre.isin} className="hover:bg-slate-50/80 transition-colors group">
//                 <td className="px-6 py-4 border-r border-slate-200">
//                   <div className="flex items-start space-x-3">
//                     <div className={`shrink-0 w-2 h-2 mt-2 rounded-full ${titre.type === 'BTA' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
//                     <div className="min-w-0 flex-1">
//                       <div className="text-sm font-semibold text-slate-900 truncate group-hover:text-blue-600 transition-colors">
//                         {titre.name}
//                       </div>
//                       <div className="text-xs text-slate-500 font-mono mt-1">{titre.code}</div>
//                     </div>
//                   </div>
//                 </td>
//                 <td className="px-6 py-4 border-r border-slate-200">
//                   <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
//                     titre.type === 'BTA' 
//                       ? 'bg-amber-100 text-amber-800 border border-amber-200' 
//                       : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
//                   }`}>
//                     {titre.type}
//                   </span>
//                 </td>
//                 <td className="px-6 py-4 text-sm text-slate-700 border-r border-slate-200">{formatDate(titre.auction_date)}</td>
//                 <td className="px-6 py-4 text-sm font-semibold text-slate-900 border-r border-slate-200">
//                   {titre.amount_offered ? `${(titre.amount_offered as number).toLocaleString('fr-FR')} M FCFA` : '--'}
//                 </td>
//                 <td className="px-6 py-4 text-sm text-slate-700 border-r border-slate-200">{formatDate(titre.maturity_date)}</td>
//                 <td className="px-6 py-4 text-sm text-slate-900 border-r border-slate-200">
//                   {titre.maturity_months ? `${titre.maturity_months} mois` : '--'}
//                 </td>
//                 <td className="px-6 py-4 text-sm font-medium">
//                   <Link 
//                     href={`/titres-publics/${titre.isin}`} 
//                     className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-semibold transition-colors"
//                   >
//                     Plus d&apos;info
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                     </svg>
//                   </Link>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//       {titres.length === 0 ? (
//         <div className="text-center py-16 px-4">
//           <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//           </svg>
//           <h3 className="text-lg font-semibold text-slate-600 mb-2">Aucune émission à venir</h3>
//           <p className="text-slate-500 max-w-md mx-auto">Les prochaines émissions seront publiées prochainement.</p>
//         </div>
//       ) : (
//         <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
//       )}
//     </div>
//   );
// };

// // --------------------------------------------------------------------------
// // PlannedTable modernisé
// // --------------------------------------------------------------------------
// const PlannedTable = ({ titres }: { titres: TitreUnion[] }) => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 5;
//   const totalPages = Math.ceil(titres.length / itemsPerPage);
//   const currentItems = titres.slice((currentPage - 1) * itemsPerPage, (currentPage - 1) * itemsPerPage + itemsPerPage);

//   return (
//     <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
//       <div className="overflow-x-auto">
//         <table className="w-full min-w-[800px]">
//           <thead>
//             <tr className="bg-linear-to-r from-slate-900 to-green-900 text-white">
//               <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Désignation</th>
//               <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Instrument</th>
//               <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Date d&apos;adjudication (Indicative)</th>
//               <th className="px-6 py-4 text-left font-semibold">Maturité</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-slate-200">
//             {currentItems.map((titre, index) => (
//               <tr key={titre.isin} className="hover:bg-slate-50/80 transition-colors group">
//                 <td className="px-6 py-4 border-r border-slate-200">
//                   <div className="flex items-start space-x-3">
//                     <div className={`shrink-0 w-2 h-2 mt-2 rounded-full ${titre.type === 'BTA' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
//                     <div className="min-w-0 flex-1">
//                       <div className="text-sm font-semibold text-slate-900 truncate group-hover:text-green-600 transition-colors">
//                         {titre.name}
//                       </div>
//                       <div className="text-xs text-slate-500 font-mono mt-1">{titre.code}</div>
//                     </div>
//                   </div>
//                 </td>
//                 <td className="px-6 py-4 border-r border-slate-200">
//                   <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
//                     titre.type === 'BTA' 
//                       ? 'bg-amber-100 text-amber-800 border border-amber-200' 
//                       : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
//                   }`}>
//                     {titre.type}
//                   </span>
//                 </td>
//                 <td className="px-6 py-4 text-sm text-slate-700 border-r border-slate-200">{formatDate(titre.auction_date)}</td>
//                 <td className="px-6 py-4 text-sm text-slate-900">{titre.maturity_months ? `${titre.maturity_months} mois` : '--'}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//       {titres.length === 0 ? (
//         <div className="text-center py-16 px-4">
//           <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//           </svg>
//           <h3 className="text-lg font-semibold text-slate-600 mb-2">Aucune émission planifiée</h3>
//           <p className="text-slate-500 max-w-md mx-auto">Le calendrier des futures émissions sera publié prochainement.</p>
//         </div>
//       ) : (
//         <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
//       )}
//     </div>
//   );
// };

// // --------------------------------------------------------------------------
// // COMPOSANT PRINCIPAL MODERNISÉ
// // --------------------------------------------------------------------------
// type TabKey = 'a_venir' | 'planifie';
// const tabKeys: TabKey[] = ['a_venir', 'planifie'];

// function keyToIndex(k?: string | null): number {
//   if (!k) return 0;
//   const idx = tabKeys.indexOf(k as TabKey);
//   return idx === -1 ? 0 : idx;
// }

// interface EmissionsTabsProps {
//   titres?: Titre[];
// }

// type TitreUnion = Titre | MockTitre;

// function EmissionsTabs({ titres = [] }: EmissionsTabsProps) {
//   const router = useRouter();

//   const titresToUse = titres.length > 0 ? titres : mockTitres;

//   const upcoming = useMemo(() => titresToUse.filter(t => t.status === 'a_venir'), [titresToUse]);
//   const plannedFromMock = useMemo(() => titresToUse.filter(t => t.status === 'planifie'), [titresToUse]);
//   const plannedFromIndicatif = useMemo(() => {
//     return (mockCalendrierIndicatif || []).map((line, idx) => mapIndicatifToTitre(line, idx));
//   }, []);

//   const planned = useMemo(() => {
//     const merged = [...plannedFromMock, ...plannedFromIndicatif];
//     const seen = new Set<string>();
//     return merged.filter(t => {
//       if (seen.has(t.isin)) return false;
//       seen.add(t.isin);
//       return true;
//     });
//   }, [plannedFromMock, plannedFromIndicatif]);

//   const tabs = [
//     { key: 'a_venir' as TabKey, name: 'Émissions à Venir', count: upcoming.length, description: 'Prochaines adjudications programmées.' },
//     { key: 'planifie' as TabKey, name: 'Émissions Planifiées', count: planned.length, description: 'Calendrier indicatif des futures émissions.' }
//   ];

//   const selectedIndex = useMemo(() => keyToIndex(router.query.tab as string), [router.query.tab]);

//   const onTabChange = (newIndex: number) => {
//     const newKey = tabKeys[newIndex];
//     router.replace({ query: { ...router.query, tab: newKey } }, undefined, { shallow: true });
//   };

//   return (
//     <div className="w-full">
//       {/* Bannière d'information modernisée */}
//       <div className="bg-linear-to-r from-amber-50 to-amber-100 border border-amber-200 rounded-2xl p-6 mb-8">
//         <div className="flex items-start gap-3">
//           <div className="w-6 h-6 bg-amber-500 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
//             <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//             </svg>
//           </div>
//           <div>
//             <p className="text-amber-800 font-medium">
//               Pour consulter les détails des émissions planifiées, veuillez vous rendre à la page{' '}
//               <Link href="/operations/calendrier-indicatif" className="text-amber-900 font-bold underline hover:text-amber-950">
//                 Calendrier Indicatif
//               </Link>.
//             </p>
//           </div>
//         </div>
//       </div>

//       <Tab.Group selectedIndex={selectedIndex} onChange={onTabChange}>
//         <Tab.List className="flex space-x-2 rounded-2xl bg-white/80 backdrop-blur-sm p-2 mb-8 border border-white/20 shadow-lg">
//           {tabs.map((tab) => (
//             <Tab 
//               key={tab.key} 
//               className={({ selected }) => `flex-1 py-4 text-sm font-semibold leading-5 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
//                 selected 
//                   ? 'bg-linear-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/20' 
//                   : 'text-slate-700 hover:text-slate-900 hover:bg-white/50'
//               }`}
//             >
//               <div className="flex flex-col items-center">
//                 <span className="font-bold text-base">{tab.name}</span>
//                 <span className={`text-xs mt-2 px-3 py-1 rounded-full font-medium ${
//                   tab.count > 0 
//                     ? 'bg-white/20 text-white' 
//                     : 'bg-slate-100 text-slate-500'
//                 }`}>
//                   {tab.count} émission{tab.count !== 1 ? 's' : ''}
//                 </span>
//               </div>
//             </Tab>
//           ))}
//         </Tab.List>

//         <Tab.Panels as={Fragment}>
//           <Tab.Panel className="focus:outline-none transition-all duration-300">
//             <EmissionsTable titres={upcoming} />
//           </Tab.Panel>
//           <Tab.Panel className="focus:outline-none transition-all duration-300">
//             <PlannedTable titres={planned} />
//           </Tab.Panel>
//         </Tab.Panels>
//       </Tab.Group>
//     </div>
//   );
// }

// export default EmissionsTabs;
