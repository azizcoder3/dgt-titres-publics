// src/components/faq/Glossary.tsx

import { useState } from 'react';
import { Disclosure } from '@headlessui/react';
import { ChevronDownIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { mockGlossaryTerms } from '@/lib/mockData';

const Glossary = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeLetter, setActiveLetter] = useState('A');

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('');

  const filteredTerms = mockGlossaryTerms.filter(item => {
    const startsWithLetter = item.term.toUpperCase().startsWith(activeLetter);
    const matchesSearch =
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchTerm.toLowerCase());

    return searchTerm ? matchesSearch : startsWithLetter;
  });

  return (
    <section id="glossaire" className="bg-linear-to-br from-gray-50 to-white py-20">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* En-tête */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-4">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Glossaire Financier</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez les définitions des termes essentiels du marché des titres publics
          </p>
        </div>
        
        {/* Barre de recherche améliorée */}
        <div className="relative mb-12">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un terme financier..."
              className="w-full pl-12 pr-6 py-4 border-0 bg-white rounded-2xl shadow-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-900 placeholder-gray-500 transition-all duration-200"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        {/* Filtre alphabétique amélioré */}
        {!searchTerm && (
          <div className="mb-12">
            <div className="flex flex-wrap justify-center gap-1 bg-white rounded-2xl shadow-lg p-4">
              {alphabet.map(letter => (
                <button
                  key={letter}
                  onClick={() => setActiveLetter(letter)}
                  className={`min-w-12 h-12 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 ${
                    activeLetter === letter 
                      ? 'bg-linear-to-br from-blue-600 to-blue-700 text-white shadow-lg' 
                      : 'bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Liste des termes améliorée */}
        <div className="space-y-4">
          {filteredTerms.length > 0 ? (
            filteredTerms.map((item, index) => (
              <Disclosure key={index}>
                {({ open }) => (
                  <div className="group">
                    <Disclosure.Button className="flex justify-between items-center w-full px-6 py-5 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-100 hover:border-blue-200">
                      <div className="text-left">
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                          {item.term}
                        </h3>
                      </div>
                      <ChevronDownIcon 
                        className={`w-5 h-5 text-gray-400 transform transition-transform duration-200 ${
                          open ? 'rotate-180' : ''
                        } group-hover:text-blue-600`} 
                      />
                    </Disclosure.Button>
                    <Disclosure.Panel className="px-6 py-4 bg-blue-50 rounded-2xl mt-1 shadow-lg border border-blue-100">
                      <p className="text-gray-700 leading-relaxed text-lg">
                        {item.definition}
                      </p>
                    </Disclosure.Panel>
                  </div>
                )}
              </Disclosure>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Aucun terme trouvé</h3>
              <p className="text-gray-500">
                {searchTerm 
                  ? "Essayez d'autres mots-clés ou consultez le filtre alphabétique"
                  : "Sélectionnez une autre lettre pour explorer les termes"
                }
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Glossary;