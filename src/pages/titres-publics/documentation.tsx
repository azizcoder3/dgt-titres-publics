// src/pages/titres-publics/documentation.tsx

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { supabase } from '@/lib/supabase';
import { Document } from '@/lib/supabaseTypes';

// --------------------------------------------------------------------------
// 1. COMPOSANT PAGINATION (Intégré ici pour faciliter le copier-coller)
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
    const range = [];
    const rangeWithDots = [];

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
    <div className="flex items-center justify-center gap-2 mt-12">
      <button 
        onClick={() => onPageChange(currentPage - 1)} 
        disabled={currentPage === 1} 
        className="p-2 rounded-lg border border-gray-200 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
      </button>
      
      {getVisiblePages().map((page, index) => (
        <button 
          key={index} 
          onClick={() => typeof page === 'number' && onPageChange(page)} 
          disabled={page === '...'} 
          className={`w-10 h-10 rounded-lg text-sm font-medium transition-all duration-200 ${
            currentPage === page 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' 
              : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300'
          } ${page === '...' ? 'cursor-default' : 'cursor-pointer'}`}
        >
          {page}
        </button>
      ))}

      <button 
        onClick={() => onPageChange(currentPage + 1)} 
        disabled={currentPage === totalPages} 
        className="p-2 rounded-lg border border-gray-200 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
      </button>
    </div>
  );
};

// --------------------------------------------------------------------------
// 2. COMPOSANTS D'AFFICHAGE
// --------------------------------------------------------------------------

// Icône PDF
const PdfIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);

// Carte Document
const DocumentCard = ({ doc }: { doc: Document }) => {
    // Cette fonction force l'ouverture dans un nouvel onglet pour la lecture
    const openPdf = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
        e.preventDefault();
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group hover:scale-[1.02] flex flex-col">
            <div className="p-6 flex flex-col h-full">
                <div className="flex items-start gap-4 mb-4">
                    <div className="shrink-0 p-2 bg-red-50 rounded-lg group-hover:bg-red-100 transition-colors">
                        <PdfIcon />
                    </div>
                    <div className="grow">
                        <h3 className="text-xl font-semibold text-gray-900 line-clamp-2 leading-tight">{doc.title}</h3>
                        <p className="text-gray-600 mt-3 text-sm leading-relaxed line-clamp-3">{doc.description}</p>
                    </div>
                </div>
                
                <div className="mt-auto pt-4 border-t border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                        <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
                            doc.category === 'Annonce' ? 'bg-blue-100 text-blue-800' :
                            doc.category === 'Résultat' ? 'bg-green-100 text-green-800' :
                            doc.category === 'Réglementation' ? 'bg-purple-100 text-purple-800' :
                            'bg-gray-100 text-gray-800'
                        }`}>
                            {doc.category}
                        </span>
                        <span className="text-xs text-gray-500 font-medium">
                            {new Date(doc.publication_date).toLocaleDateString('fr-FR')}
                        </span>
                    </div>

                    {/* Bouton Modifier pour "Lire / Consulter" */}
                    <a 
                        href={doc.file_url} 
                        onClick={(e) => openPdf(e, doc.file_url)}
                        className="w-full inline-flex items-center justify-center gap-2 bg-linear-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 px-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg cursor-pointer"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        Lire le document
                    </a>
                </div>
            </div>
        </div>
    );
};

// --- BACKEND (Supabase) ---
export async function getServerSideProps() {
  const { data: documents, error } = await supabase
    .from('documents')
    .select('*')
    .not('category', 'in', '("Annonce","Résultat")') // On demande : Donne-moi tout SAUF les annonces et les résultats
    .order('publication_date', { ascending: false });

  if (error) {
    console.error('Erreur chargement documents:', error);
    return { props: { documents: [] } };
  }

  return {
    props: {
      documents: documents || [],
    },
  };
}

// --- COMPOSANT PRINCIPAL ---
const DocumentationPage = ({ documents }: { documents: Document[] }) => {
    // États pour la recherche et la pagination
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('Tous');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10; // Afficher 10 documents par page

    const categories = ['Tous', ...Array.from(new Set(documents.map(d => d.category)))];

    // Filtrage
    const filteredDocuments = useMemo(() => {
        return documents.filter(doc => {
            const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                (doc.description && doc.description.toLowerCase().includes(searchTerm.toLowerCase()));
            const matchesCategory = filterCategory === 'Tous' || doc.category === filterCategory;
            return matchesSearch && matchesCategory;
        });
    }, [documents, searchTerm, filterCategory]);

    // Pagination des résultats filtrés
    const totalPages = Math.ceil(filteredDocuments.length / itemsPerPage);
    const currentDocuments = filteredDocuments.slice(
        (currentPage - 1) * itemsPerPage, 
        currentPage * itemsPerPage
    );

    return (
        <>
            <header className="relative h-80 bg-slate-800">
                <Image
                    src="/images/documents-financiers-officiels.jpg"
                    alt="Archives de documents financiers"
                    layout="fill"
                    objectFit="cover"
                    className="opacity-20"
                    quality={75}
                />
                <div className="relative h-full flex items-center justify-center">
                    <div className="text-center px-6">
                        <h1 className="text-4xl lg:text-5xl font-bold text-white">Bibliothèque de Documents</h1>
                        <p className="mt-4 text-xl text-gray-200 max-w-3xl mx-auto">
                            Accédez à tous les communiqués, rapports et textes réglementaires relatifs au marché des titres publics.
                        </p>
                    </div>
                </div>
            </header>

            <main className="grow bg-linear-to-br from-white to-blue-50/80 py-16">
                <div className="container mx-auto px-6 max-w-7xl">
                    {/* Barre de recherche et filtres */}
                    <div className="mb-12">
                        <div className="max-w-4xl mx-auto">
                            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-2 border border-white/20">
                                <div className="flex flex-col lg:flex-row gap-4">
                                    <div className="flex-1 relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                            </svg>
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="Rechercher un document..."
                                            className="w-full text-slate-800 pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                            value={searchTerm}
                                            onChange={(e) => {
                                                setSearchTerm(e.target.value);
                                                setCurrentPage(1);
                                            }}
                                        />
                                    </div>
                                    
                                    <select
                                        className="lg:w-64 px-4 py-3 bg-white text-slate-800 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all duration-200 appearance-none cursor-pointer"
                                        value={filterCategory}
                                        onChange={(e) => {
                                            setFilterCategory(e.target.value);
                                            setCurrentPage(1);
                                        }}
                                    >
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Grille des documents */}
                    {filteredDocuments.length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                                {currentDocuments.map(doc => (
                                    <DocumentCard key={doc.id} doc={doc} />
                                ))}
                            </div>
                            
                            {/* Contrôles de Pagination */}
                            <Pagination 
                                currentPage={currentPage} 
                                totalPages={totalPages} 
                                onPageChange={setCurrentPage} 
                            />
                        </>
                    ) : (
                        <div className="text-center py-20">
                            <div className="max-w-md mx-auto">
                                <svg className="w-24 h-24 text-gray-300 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <h3 className="text-xl font-semibold text-gray-600 mb-2">Aucun document trouvé</h3>
                                <p className="text-gray-500">
                                    Aucun document ne correspond à vos critères de recherche.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </>
    );
};

export default DocumentationPage;