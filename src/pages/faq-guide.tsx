// src/pages/faq-guide.tsx

import Image from 'next/image';
import { Disclosure, Transition } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { mockFaqItems } from '@/lib/mockData';
import Glossary from '@/components/faq/Glossary';

const FaqGuidePage = () => {
    return (
        <>
            {/* Header amélioré */}
            <header className="relative min-h-[500px] bg-linear-to-br from-slate-900 via-blue-900 to-slate-800 overflow-hidden">
                <div className="absolute inset-0 bg-black/40 z-10" />
                <Image
                    src="/images/faq-guide-investisseur.jpg"
                    alt="Guide et foire aux questions pour les investisseurs"
                    layout="fill"
                    objectFit="cover"
                    className="object-bottom scale-105"
                    priority
                />
                <div className="relative z-20 h-full flex items-center justify-center px-6">
                    <div className="text-center max-w-4xl">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-3xl backdrop-blur-sm mb-6 border border-white/20">
                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                            Guide de l&apos;Investisseur
                        </h1>
                        <p className="text-xl lg:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
                            Votre ressource complète pour comprendre le marché des titres publics
                        </p>
                    </div>
                </div>
                
                {/* Forme décorative */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-linear-to-t from-white to-transparent z-30" />
            </header>

            <main className="grow">
                {/* Section FAQ améliorée */}
                <section className="bg-linear-to-b from-white to-gray-50 py-20">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-2xl mb-4">
                                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">Questions Fréquentes</h2>
                            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                                Trouvez rapidement des réponses à vos interrogations sur les investissements
                            </p>
                        </div>
                        
                        <div className="space-y-4">
                            {mockFaqItems.map((item, index) => (
                                <Disclosure key={index}>
                                    {({ open }) => (
                                        <div className="group">
                                            <Disclosure.Button className="flex justify-between items-center w-full px-6 py-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-100 hover:border-orange-200 text-left">
                                                <span className="text-lg font-semibold text-gray-900 pr-4 group-hover:text-orange-700 transition-colors">
                                                    {item.question}
                                                </span>
                                                <ChevronDownIcon 
                                                    className={`w-6 h-6 text-gray-400 shrink-0 transform transition-transform duration-200 ${
                                                        open ? 'rotate-180' : ''
                                                    } group-hover:text-orange-600`} 
                                                />
                                            </Disclosure.Button>
                                            <Transition
                                                enter="transition duration-200 ease-out"
                                                enterFrom="transform -translate-y-2 opacity-0"
                                                enterTo="transform translate-y-0 opacity-100"
                                                leave="transition duration-150 ease-out"
                                                leaveFrom="transform translate-y-0 opacity-100"
                                                leaveTo="transform -translate-y-2 opacity-0"
                                            >
                                                <Disclosure.Panel className="px-6 py-6 bg-orange-50 rounded-2xl mt-2 shadow-lg border border-orange-100">
                                                    <p className="text-gray-700 leading-relaxed text-lg">
                                                        {item.answer}
                                                    </p>
                                                </Disclosure.Panel>
                                            </Transition>
                                        </div>
                                    )}
                                </Disclosure>
                            ))}
                        </div>
                    </div>
                </section>
                
                {/* Section Glossaire */}
                <Glossary />
            </main>
        </>
    );
};

export default FaqGuidePage;