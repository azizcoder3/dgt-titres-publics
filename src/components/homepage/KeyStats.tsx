// src/components/homepage/KeyStats.tsx

import React from 'react';

// Icônes modernisées
const StatIcon1 = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-blue-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414-.336.75-.75.75h-.75a.75.75 0 01-.75-.75V4.5m0 13.5v-8.25c0-.621-.504-1.125-1.125-1.125H5.252a1.125 1.125 0 01-1.125-1.125V6.75" />
    </svg>
);

const StatIcon2 = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-green-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const StatIcon3 = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-amber-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 100 15 7.5 7.5 0 000-15z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197" />
    </svg>
);

const KeyStats = () => {
    const stats = [
        {
            icon: <StatIcon1 />,
            value: '1 250 Milliards',
            label: 'Montant total levé',
            unit: 'FCFA (depuis début d\'année)'
        },
        {
            icon: <StatIcon2 />,
            value: '6,75%',
            label: 'Taux moyen pondéré',
            unit: 'sur les BTA'
        },
        {
            icon: <StatIcon3 />,
            value: '42',
            label: 'Opérations réalisées',
            unit: 'cette année'
        }
    ];

    return (
        <section className="bg-linear-to-br from-white to-blue-50/80 py-20">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center mb-16">
                     <h2 className="text-4xl font-bold text-gray-900 mb-4">Le marché en chiffres</h2>
                     <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                         Les indicateurs clés de performance du marché des titres publics congolais.
                     </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="group text-center bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 hover:scale-105">
                            <div className="flex justify-center mb-6">
                                <div className="p-3 bg-linear-to-br from-blue-50 to-blue-100 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                                    {stat.icon}
                                </div>
                            </div>
                            <p className="text-5xl font-black mb-2 bg-linear-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                {stat.value}
                            </p>
                            <p className="text-lg font-semibold text-gray-800 mb-2">{stat.label}</p>
                             <p className="text-sm text-gray-500 font-medium">{stat.unit}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default KeyStats;