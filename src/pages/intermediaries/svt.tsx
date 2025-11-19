// src/pages/intermediaries/svt.tsx

import { useState, useMemo } from 'react';
import { svtList, SVT } from '@/lib/mockData';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Search, Download, FileText, Building2, MapPin, Flag, Printer } from 'lucide-react';

const SvtPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const filteredSvt = useMemo(() => {
        return svtList.filter((svt: SVT) => {
            return svt.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
            svt.sigle.toLowerCase().includes(searchTerm.toLowerCase()) ||
            svt.pays.toLowerCase().includes(searchTerm.toLowerCase());
        });
    }, [searchTerm]);

    const totalPages = Math.ceil(filteredSvt.length / itemsPerPage);
    const currentItems = filteredSvt.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    // Fonctions d'export (placeholders)
    const handleExportExcel = () => {
        console.log('Export Excel');
    };

    const handleExportCSV = () => {
        console.log('Export CSV');
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <>
            {/* Header modernisé */}
            <header className="relative bg-slate-900 overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-r from-blue-600/20 to-purple-600/20"></div>
                <Image
                    src="/images/intermediaries-header.jpg"
                    alt="Intermédiaires financiers et Spécialistes en Valeurs du Trésor"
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
                                Intermédiaires Agréés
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
                                    Spécialistes en Valeurs du Trésor
                                </h1>
                                <p className="text-xl text-white/90 leading-relaxed">
                                    Annuaire des intermédiaires agréés pour la souscription aux titres publics.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="grow bg-linear-to-br from-white to-blue-50/80 py-12">
                <div className="container mx-auto px-6 max-w-7xl">
                    
                    {/* Section d'introduction */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20 mb-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="text-center p-6">
                                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <Building2 className="w-6 h-6 text-blue-600" />
                                </div>
                                <h3 className="font-semibold text-slate-900 mb-2">{svtList.length} Établissements</h3>
                                <p className="text-sm text-slate-600">SVT agréés au Congo et dans la CEMAC</p>
                            </div>
                            
                            <div className="text-center p-6">
                                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <MapPin className="w-6 h-6 text-green-600" />
                                </div>
                                <h3 className="font-semibold text-slate-900 mb-2">Multi-pays</h3>
                                <p className="text-sm text-slate-600">Couverture régionale étendue</p>
                            </div>
                            
                            <div className="text-center p-6">
                                <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <FileText className="w-6 h-6 text-purple-600" />
                                </div>
                                <h3 className="font-semibold text-slate-900 mb-2">Accès Simplifié</h3>
                                <p className="text-sm text-slate-600">Souscription facilitée aux titres</p>
                            </div>
                        </div>
                    </div>

                    {/* Carte principale avec tableau */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden">
                        {/* En-tête de la carte */}
                        <div className="px-6 py-4 bg-linear-to-r from-slate-900 to-blue-900">
                            <h2 className="text-xl font-bold text-white">Liste des Spécialistes en Valeurs du Trésor</h2>
                        </div>

                        <div className="p-6">
                            {/* Barre d'outils : recherche et actions */}
                            <div className="flex flex-col lg:flex-row justify-between items-center gap-4 mb-6">
                                <div className="relative w-full lg:w-1/3">
                                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                                    <input
                                        type="text"
                                        placeholder="Rechercher un SVT, un pays, un sigle..."
                                        value={searchTerm}
                                        onChange={e => setSearchTerm(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-700"
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <button 
                                        onClick={handlePrint}
                                        className="inline-flex items-center gap-2 px-4 py-2 text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-all duration-200 text-sm font-medium"
                                    >
                                        <Printer className="w-4 h-4" />
                                        Imprimer
                                    </button>
                                    <button 
                                        onClick={handleExportExcel}
                                        className="inline-flex items-center gap-2 px-4 py-2 text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-all duration-200 text-sm font-medium"
                                    >
                                        <Download className="w-4 h-4" />
                                        Excel
                                    </button>
                                    <button 
                                        onClick={handleExportCSV}
                                        className="inline-flex items-center gap-2 px-4 py-2 text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-all duration-200 text-sm font-medium"
                                    >
                                        <FileText className="w-4 h-4" />
                                        CSV
                                    </button>
                                </div>
                            </div>

                            {/* Tableau des SVT */}
                            <div className="overflow-x-auto rounded-xl border border-slate-200">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="bg-linear-to-r from-slate-900 to-blue-900 text-white">
                                            <th className="px-6 py-4 text-left font-semibold border-r border-white/20">
                                                <div className="flex items-center gap-2">
                                                    <Flag className="w-4 h-4" />
                                                    Pays
                                                </div>
                                            </th>
                                            <th className="px-6 py-4 text-left font-semibold border-r border-white/20">
                                                <div className="flex items-center gap-2">
                                                    <Building2 className="w-4 h-4" />
                                                    Établissement
                                                </div>
                                            </th>
                                            <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Sigle</th>
                                            <th className="px-6 py-4 text-left font-semibold">
                                                <div className="flex items-center gap-2">
                                                    <MapPin className="w-4 h-4" />
                                                    Pays de Résidence
                                                </div>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {currentItems.map(svt => (
                                            <tr key={svt.id} className="hover:bg-slate-50/50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                                            <Flag className="w-4 h-4 text-blue-600" />
                                                        </div>
                                                        <span className="font-medium text-slate-900">{svt.pays}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="font-medium text-slate-900">{svt.nom}</div>
                                                    {svt.address && (
                                                        <div className="text-sm text-slate-600 mt-1">{svt.address}</div>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium">
                                                        {svt.sigle}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-slate-700">
                                                    <div className="flex items-center gap-2">
                                                        <MapPin className="w-4 h-4 text-slate-400" />
                                                        {svt.pays_residence}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* État vide */}
                            {currentItems.length === 0 && (
                                <div className="text-center py-12">
                                    <Building2 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                                    <h3 className="text-lg font-semibold text-slate-600 mb-2">Aucun SVT trouvé</h3>
                                    <p className="text-slate-500">
                                        {searchTerm ? 'Aucun résultat pour votre recherche.' : 'Aucun spécialiste en valeurs du trésor disponible.'}
                                    </p>
                                </div>
                            )}

                            {/* Pagination */}
                            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 pt-6 border-t border-slate-200">
                                <span className="text-sm text-slate-600">
                                    Affichage de {Math.min(filteredSvt.length, ((currentPage - 1) * itemsPerPage) + 1)} 
                                    à {Math.min(filteredSvt.length, currentPage * itemsPerPage)} sur {filteredSvt.length} SVT
                                </span>
                                <div className="flex items-center gap-2">
                                    <button 
                                        disabled={currentPage === 1} 
                                        onClick={() => setCurrentPage(c => c - 1)} 
                                        className="inline-flex items-center gap-2 px-4 py-2 text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 text-sm font-medium"
                                    >
                                        Précédent
                                    </button>
                                    <span className="px-4 py-2 text-slate-700 text-sm font-medium">
                                        Page {currentPage} sur {totalPages}
                                    </span>
                                    <button 
                                        disabled={currentPage === totalPages} 
                                        onClick={() => setCurrentPage(c => c + 1)} 
                                        className="inline-flex items-center gap-2 px-4 py-2 text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 text-sm font-medium"
                                    >
                                        Suivant
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section informative */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                        <div className="bg-blue-50/50 border border-blue-200 rounded-2xl p-6">
                            <h3 className="font-semibold text-blue-900 mb-3">Rôle des SVT</h3>
                            <p className="text-sm text-blue-800 leading-relaxed">
                                Les Spécialistes en Valeurs du Trésor (SVT) sont des établissements financiers agréés 
                                qui interviennent comme intermédiaires entre les investisseurs et le Trésor Public. 
                                Ils facilitent la souscription aux titres publics et assurent la liquidité du marché secondaire.
                            </p>
                        </div>
                        
                        <div className="bg-green-50/50 border border-green-200 rounded-2xl p-6">
                            <h3 className="font-semibold text-green-900 mb-3">Comment choisir ?</h3>
                            <p className="text-sm text-green-800 leading-relaxed">
                                Tous les SVT listés sont agréés par les autorités compétentes. Le choix dépend 
                                de vos préférences en termes de services, de proximité géographique et des conditions 
                                proposées par chaque établissement.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
};

export default SvtPage;
