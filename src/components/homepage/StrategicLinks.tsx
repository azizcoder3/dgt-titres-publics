// src/components/homepage/StrategicLinks.tsx

import React from 'react';
import Link from 'next/link';

const StrategicLinks = () => {
    const linksData = [
        {
            title: 'Publications et Rapports',
            description: 'Accédez à nos analyses de marché, rapports d\'activité et publications officielles.',
            href: '/titres-publics/documentation',
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            ),
            gradient: 'from-purple-500 to-pink-500'
        },
        {
            title: 'Stratégie & Techniques d\'Émission',
            description: 'Comprenez le cadre et les objectifs qui guident la politique d\'émission de l\'État.',
            href: '/operations/techniques-emission',
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
            ),
            gradient: 'from-blue-500 to-cyan-500'
        },
        {
            title: 'Devenir Investisseur',
            description: 'Découvrez les étapes et les avantages pour participer aux émissions de titres publics.',
            href: '/devenir-investisseur',
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" />
                </svg>
            ),
            gradient: 'from-green-500 to-emerald-500'
        }
    ];

    return (
        <section className="bg-linear-to-br from-white to-indigo-50/80 py-20">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center mb-16">
                     <h2 className="text-4xl font-bold text-gray-900 mb-4">Explorer nos missions</h2>
                     <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                         Au-delà du marché : découvrez nos publications, notre stratégie et comment nous rejoindre.
                     </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {linksData.map((link, index) => (
                        <div key={index} className="group relative">
                            <div className="absolute inset-0 bg-linear-to-r from-white to-gray-50 rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-2 border border-gray-100"></div>
                            <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 h-full flex flex-col border border-white/20 group-hover:border-blue-200/50 transition-all duration-300">
                               <div className={`inline-flex p-3 rounded-xl bg-linear-to-r ${link.gradient} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                   {link.icon}
                               </div>
                               <h3 className="text-2xl font-bold text-gray-900 mb-4">{link.title}</h3>
                               <p className="text-gray-600 leading-relaxed grow">{link.description}</p>
                               <Link href={link.href} className="group/link inline-flex items-center mt-6 font-bold text-gray-800 hover:text-blue-600 transition-colors">
                                    En savoir plus
                                    <svg className="w-5 h-5 ml-2 transition-transform group-hover/link:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                                    </svg>
                               </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StrategicLinks;