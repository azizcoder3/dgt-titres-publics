// src/pages/titres-publics/documentation.tsx

import { useState } from 'react';
import { mockDocuments, Document } from '@/lib/mockData';
import Link from 'next/link';
import Image from 'next/image';

// Icône PDF modernisée
const PdfIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);

// Composant DocumentCard modernisé
const DocumentCard = ({ doc }: { doc: Document }) => {
    return (
        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group hover:scale-[1.02]">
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
                        <span className="inline-block px-3 py-1 bg-yellow-50 text-yellow-600 text-xs font-medium rounded-full">
                            {doc.category}
                        </span>
                        <span className="text-xs text-gray-500 font-medium">
                            {new Date(doc.publication_date).toLocaleDateString('fr-FR')}
                        </span>
                    </div>

                    <Link 
                        href={doc.file_url} 
                        className="w-full inline-flex items-center justify-center gap-2 bg-linear-to-r from-green-900 to-green-900 text-white font-semibold py-3 px-4 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-md hover:shadow-lg"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m4 8a9 9 0 110-18 9 9 0 010 18z" />
                        </svg>
                        Télécharger
                    </Link>
                </div>
            </div>
        </div>
    );
};

// Composant principal de la page
const DocumentationPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('Tous');

    const categories = ['Tous', 'Annonce', 'Résultat', 'Rapport Annuel', 'Réglementation'];

    const filteredDocuments = mockDocuments.filter(doc => {
        const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            doc.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = filterCategory === 'Tous' || doc.category === filterCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <>
            {/* Header conservé tel quel */}
            <header className="relative h-80 bg-slate-800">
                <Image
                    src="/images/documents-financiers-officiels.jpg"
                    alt="Archives de documents financiers et rapports officiels"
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
                    {/* Barre de recherche et filtres modernisée */}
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
                                            className="w-full text-slate-800 pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl transition-all duration-200"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                    </div>
                                    
                                    <select
                                        className="lg:w-64 px-4 py-3 bg-white text-slate-800 border border-gray-200 rounded-xl transition-all duration-200 appearance-none cursor-pointer"
                                        value={filterCategory}
                                        onChange={(e) => setFilterCategory(e.target.value)}
                                    >
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Grille des documents améliorée */}
                    {filteredDocuments.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                            {filteredDocuments.map(doc => (
                                <DocumentCard key={doc.id} doc={doc} />
                            ))}
                        </div>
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