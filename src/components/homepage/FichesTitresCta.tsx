// src/components/homepage/FichesTitresCta.tsx

import Link from 'next/link';
import Image from 'next/image';

const FichesTitresCta = () => {
    return (
        <section className="bg-linear-to-br from-white to-gray-50 py-20">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="bg-linear-to-br from-blue-50 to-indigo-100 rounded-3xl p-12 border border-blue-100/50 shadow-lg">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl">
                           <Image 
                             src="/images/tresor-public-building.webp" 
                             alt="Bâtiment du Trésor Public" 
                             fill 
                             className="object-cover hover:scale-105 transition-transform duration-700"
                           />
                           <div className="absolute inset-0 bg-linear-to-t from-blue-900/20 to-transparent"></div>
                        </div>
                        <div className="space-y-6">
                            <h2 className="text-4xl font-bold text-gray-900 leading-tight">
                                Fiches Titres
                            </h2>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                Retrouvez toutes nos fiches titres : BTA et OTA, et consultez l&apos;encours détaillé de chaque ligne avec des données techniques complètes.
                            </p>
                            <Link 
                              href="/titres-publics/produits" 
                              className="inline-flex items-center gap-3 bg-linear-to-r from-blue-600 to-blue-700 text-white font-bold py-4 px-8 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Explorer les fiches titres
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FichesTitresCta;