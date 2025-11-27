// src/components/homepage/KeyStats.tsx

import React from 'react';
import { TrendingUp, BarChart3, DollarSign, Activity } from 'lucide-react'; // On utilise Lucide React pour de belles icônes

interface KeyStatsProps {
  totalVolume: number; // En millions
  avgRateBTA: number;
  avgRateOTA: number;
  operationCount: number;
  currentYear: number;
}

const KeyStats = ({ totalVolume, avgRateBTA, avgRateOTA, operationCount, currentYear }: KeyStatsProps) => {
    
    // --- FORMATAGE DES GRANDS NOMBRES ---
    // On multiplie par 1 000 000 pour avoir le vrai chiffre en FCFA
    const realVolume = totalVolume * 1_000_000;
    const formattedVolume = realVolume.toLocaleString('fr-FR') + ' FCFA'; 

    const formattedRateBTA = avgRateBTA > 0 ? `${avgRateBTA.toFixed(2)}%` : '--';
    const formattedRateOTA = avgRateOTA > 0 ? `${avgRateOTA.toFixed(2)}%` : '--';

    const stats = [
        {
            icon: <DollarSign className="w-6 h-6 text-white" />,
            value: formattedVolume,
            label: 'Volume total levé',
            unit: `(Cumul ${currentYear})`,
            color: 'from-blue-500 to-blue-600'
        },
        {
            icon: <BarChart3 className="w-6 h-6 text-white" />,
            value: formattedRateBTA,
            label: 'Taux Moyen (BTA)',
            unit: 'Moyenne pondérée',
            color: 'from-amber-500 to-amber-600'
        },
        {
            icon: <TrendingUp className="w-6 h-6 text-white" />,
            value: formattedRateOTA,
            label: 'Taux Moyen (OTA)',
            unit: 'Moyenne pondérée',
            color: 'from-emerald-500 to-emerald-600'
        },
        {
            icon: <Activity className="w-6 h-6 text-white" />,
            value: operationCount.toString(),
            label: 'Opérations',
            unit: `Réalisées en ${currentYear}`,
            color: 'from-purple-500 to-purple-600'
        }
    ];

    return (
        <section className="bg-linear-to-br from-white to-indigo-50/80 py-12 px-6"> {/* Remonte un peu sur le slider pour un effet moderne */}
            <div className="container mx-auto max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <div key={index} className="bg-white rounded-2xl p-6 shadow-xl border border-slate-100 hover:transform hover:-translate-y-1 transition-all duration-300">
                            <div className="flex flex-col h-full justify-between">
                                <div>
                                    <div className="flex justify-between items-start mb-4">
                                        <div className={`p-3 rounded-xl bg-linear-to-br ${stat.color} shadow-lg shadow-blue-500/20`}>
                                            {stat.icon}
                                        </div>
                                    </div>
                                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">
                                        {stat.label}
                                    </p>
                                    {/* --- TAILLE DE POLICE RÉDUITE ICI --- */}
                                    <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight truncate" title={stat.value}>
                                        {stat.value}
                                    </h3>
                                </div>
                                <div className="mt-4 pt-4 border-t border-slate-100">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                                        {stat.unit}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default KeyStats;