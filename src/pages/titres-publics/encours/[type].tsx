// src/pages/titres-publics/encours/[type].tsx

import { GetServerSideProps } from 'next';
import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Titre } from '@/lib/supabaseTypes'; // Assurez-vous d'importer vos types réels

// On définit localement la structure que votre design attend
interface EncoursLigneUI {
  codeISIN: string;
  echeance: string;
  encours: number;
}

// --- BACKEND : Récupération des données depuis Supabase ---
export const getServerSideProps: GetServerSideProps = async (context) => {
  const { type } = context.params!;
  const typeTitre = (type as string).toUpperCase(); // BTA ou OTA

  const { data: titres, error } = await supabase
    .from('titres')
    .select('*')
    .eq('type', typeTitre)
    .neq('status', 'planifie') // On exclut les prévisions
    .order('maturity_date', { ascending: true });

  if (error) {
    console.error('Erreur Supabase:', error);
    return { props: { titres: [], type: typeTitre } };
  }

  return {
    props: {
      titres: titres || [],
      type: typeTitre,
    },
  };
};

// --- FRONTEND ---
interface EncoursPageProps {
  titres: Titre[];
  type: string;
}

const EncoursDetailPage = ({ titres, type }: EncoursPageProps) => {
  // --- TRANSFORMATION DES DONNÉES ---
  // On transforme les données brutes de Supabase (Titre) vers le format attendu par votre design (EncoursLigneUI)
  const rawData: EncoursLigneUI[] = useMemo(() => {
    return titres.map(t => ({
      codeISIN: t.isin,
      echeance: t.maturity_date || '', // Gestion du null
      // Logique métier : Si clos = alloué, sinon = offert
      encours: (t.status === 'clos' ? t.amount_allocated : t.amount_offered) || 0
    }));
  }, [titres]);

  // États pour les filtres et la recherche
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<'codeISIN' | 'echeance' | 'encours'>('echeance');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const isBTA = type === 'BTA'; // Attention: type vient du serveur en majuscule maintenant
  const title = isBTA ? 'Encours Détaillé des BTA' : 'Encours Détaillé des OTA';
  const subtitle = isBTA 
    ? 'Bons du Trésor Assimilables - Titres de court terme' 
    : 'Obligations du Trésor Assimilables - Titres de moyen et long terme';

  // Calcul des statistiques (Votre excellente logique)
  const stats = useMemo(() => {
    const totalEncours = rawData.reduce((sum, ligne) => sum + ligne.encours, 0);
    const averageEncours = rawData.length > 0 ? totalEncours / rawData.length : 0;
    const activeLines = rawData.filter(ligne => ligne.encours > 0).length;
    
    const largestLine = rawData.length > 0 ? rawData.reduce((max, ligne) => 
      ligne.encours > max.encours ? ligne : max, rawData[0]
    ) : { codeISIN: '-', encours: 0 };

    return {
      totalEncours,
      averageEncours,
      activeLines,
      largestLine,
      totalLines: rawData.length
    };
  }, [rawData]);

  // Filtrage et tri (Votre excellente logique)
  const filteredAndSortedData = useMemo(() => {
    const filtered = rawData.filter(ligne =>
      ligne.codeISIN.toLowerCase().includes(searchTerm.toLowerCase()) ||
      new Date(ligne.echeance).toLocaleDateString('fr-FR').includes(searchTerm)
    );

    filtered.sort((a, b) => {
      let aValue: string | number = a[sortField];
      let bValue: string | number = b[sortField];

      if (sortField === 'echeance') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [rawData, searchTerm, sortField, sortDirection]);

  const handleSort = (field: 'codeISIN' | 'echeance' | 'encours') => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (field: string) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  return (
    <>
      <header className="relative bg-slate-900">
        <Image
          src="/images/encours-detail-bg.png" // Assurez-vous que le nom de l'image est correct
          alt="Détail des encours des titres publics"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative container mx-auto px-6 lg:px-40 py-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">
                {isBTA ? 'Instruments Court Terme' : 'Instruments Moyen/Long Terme'}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              {title}
            </h1>
            <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
              {subtitle}
            </p>
          </div>
        </div>
      </header>

      <main className="grow bg-linear-to-br from-white to-blue-50/80 py-12">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Statistiques en haut */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-slate-600">Total Encours</h3>
              </div>
              <p className="text-2xl font-bold text-slate-900">
                {stats.totalEncours.toLocaleString('fr-FR')} M FCFA
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-slate-600">Lignes Actives</h3>
              </div>
              <p className="text-2xl font-bold text-slate-900">
                {stats.activeLines} / {stats.totalLines}
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-slate-600">Encours Moyen</h3>
              </div>
              <p className="text-2xl font-bold text-slate-900">
                {Math.round(stats.averageEncours).toLocaleString('fr-FR')} M FCFA
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-slate-600">Plus Gros Encours</h3>
              </div>
              <p className="text-lg font-bold text-slate-900 truncate">
                {stats.largestLine.codeISIN}
              </p>
              <p className="text-sm text-slate-600">
                {stats.largestLine.encours.toLocaleString('fr-FR')} M FCFA
              </p>
            </div>
          </div>

          {/* Barre de recherche */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex-1">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="search"
                    placeholder="Rechercher par ISIN ou date d'échéance..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-400"
                  />
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-sm text-slate-600 font-medium">
                  {filteredAndSortedData.length} ligne{filteredAndSortedData.length > 1 ? 's' : ''} trouvée{filteredAndSortedData.length > 1 ? 's' : ''}
                </span>
                
                <Link 
                  href="/titres-publics/produits" 
                  className="inline-flex items-center gap-2 px-4 py-2 border border-slate-300 text-slate-700 rounded-xl hover:bg-white hover:shadow-md transition-all duration-200 font-medium"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Retour aux produits
                </Link>
              </div>
            </div>
          </div>

          {/* Tableau modernisé */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-green-500 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="bg-linear-to-r from-slate-900 to-blue-900 text-white">
                    <th 
                      className="px-6 py-4 text-left font-semibold border-r border-white/20 cursor-pointer hover:bg-white/10 transition-colors"
                      onClick={() => handleSort('codeISIN')}
                    >
                      <div className="flex items-center gap-2">
                        Code ISIN
                        <span className="text-sm">{getSortIcon('codeISIN')}</span>
                      </div>
                    </th>
                    <th 
                      className="px-6 py-4 text-left font-semibold border-r border-white/20 cursor-pointer hover:bg-white/10 transition-colors"
                      onClick={() => handleSort('echeance')}
                    >
                      <div className="flex items-center gap-2">
                        Échéance
                        <span className="text-sm">{getSortIcon('echeance')}</span>
                      </div>
                    </th>
                    <th 
                      className="px-6 py-4 text-right font-semibold cursor-pointer hover:bg-white/10 transition-colors"
                      onClick={() => handleSort('encours')}
                    >
                      <div className="flex items-center gap-2 justify-end">
                        Encours (Millions FCFA)
                        <span className="text-sm">{getSortIcon('encours')}</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredAndSortedData.map((ligne) => (
                    <tr key={ligne.codeISIN} className="hover:bg-slate-50/80 transition-colors group">
                      <td className="px-6 py-4 border-r border-slate-400">
                        <Link 
                          href={`/titres-publics/titre/${ligne.codeISIN}`}
                          className="font-mono text-blue-600 hover:text-blue-700 hover:underline transition-colors group-hover:font-semibold"
                        >
                          {ligne.codeISIN}
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-slate-700 border-r border-slate-400">
                        {new Date(ligne.echeance).toLocaleDateString('fr-FR', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">
                        {ligne.encours.toLocaleString('fr-FR')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* État vide */}
            {filteredAndSortedData.length === 0 && (
              <div className="text-center py-16 px-4">
                <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="text-lg font-semibold text-slate-600 mb-2">Aucune ligne trouvée</h3>
                <p className="text-slate-500">
                  {searchTerm ? 'Aucun résultat pour votre recherche.' : `Aucune ligne d'encours ${type} disponible.`}
                </p>
              </div>
            )}
          </div>

          {/* Informations complémentaires (bas de page) */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-linear-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
              <h3 className="text-lg font-semibold text-slate-900 mb-3">À propos des encours</h3>
              <p className="text-slate-700 text-sm leading-relaxed">
                L&apos;encours représente le montant total des titres en circulation pour chaque ligne. 
                Cet indicateur permet de mesurer la liquidité et l&apos;importance relative de chaque émission 
                sur le marché secondaire des titres publics.
              </p>
            </div>

            <div className="bg-linear-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-200">
              <h3 className="text-lg font-semibold text-slate-900 mb-3">Prochaines échéances</h3>
              <div className="space-y-2 text-sm text-slate-700">
                {filteredAndSortedData
                  .filter(ligne => new Date(ligne.echeance) > new Date())
                  .sort((a, b) => new Date(a.echeance).getTime() - new Date(b.echeance).getTime())
                  .slice(0, 3)
                  .map(ligne => (
                    <div key={ligne.codeISIN} className="flex justify-between items-center">
                      <span className="font-mono text-xs">{ligne.codeISIN}</span>
                      <span className="font-medium">
                        {new Date(ligne.echeance).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                  ))
                }
                {filteredAndSortedData.filter(ligne => new Date(ligne.echeance) > new Date()).length === 0 && (
                    <p className="text-slate-500 text-xs">Aucune échéance future trouvée.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default EncoursDetailPage;