// src/pages/titres-publics/statistiques.tsx
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, TrendingUp, BarChart3, Download, Calendar, DollarSign } from 'lucide-react';
import QuarterlyVolumeChart from '@/components/stats/QuarterlyVolumeChart';
import InstrumentPieChart from '@/components/stats/InstrumentPieChart';
import YieldCurveChart from '@/components/stats/YieldCurveChart';
import MaturityDistributionChart from '@/components/stats/MaturityDistributionChart';
import IssuanceTable from '@/components/stats/IssuanceTable';

const StatCard = ({ title, value, change, icon: Icon }: { title: string; value: string; change?: string; icon?: React.ElementType }) => (
  <div className="w-full bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-white/20 hover:shadow-md transition-all duration-200">
    <div className="flex items-center gap-4">
      {Icon && (
        <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shrink-0">
          <Icon className="w-6 h-6 text-white" />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-slate-600 mb-1">{title}</div>
        <div className="text-2xl font-bold text-slate-900 truncate">{value}</div>
        {change && <div className="text-sm text-green-600 font-medium mt-1">{change}</div>}
      </div>
    </div>
  </div>
);

const StatistiquesPage = () => {
  return (
    <>
      {/* Header modernisé */}
      <header className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-blue-600/20 to-purple-600/20"></div>
        <Image
          src="/images/Analyse-statistiques-financieres.jpg"
          alt="Analyse des statistiques du marché financier"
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
                Données en temps réel
              </span>
            </div>
          </div>

          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Statistiques du Marché
            </h1>
            <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
              Visualisez les tendances et les indicateurs clés du marché des titres publics de la République du Congo.
            </p>
          </div>
        </div>
      </header>

      <main className="grow bg-linear-to-br from-slate-50 to-blue-50/30 py-12">
        <div className="container mx-auto px-6 max-w-7xl space-y-8">
          
          {/* Cartes de statistiques principales */}
          <section className="grid grid-cols-1 gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard 
                title="Encours Total" 
                value="1 850 Mds FCFA" 
                change="+5.2% depuis le T3"
                icon={TrendingUp}
              />
              <StatCard 
                title="Taux Moyen Pondéré (BTA)" 
                value="6.82%"
                icon={BarChart3}
              />
              <StatCard 
                title="Taux Moyen Pondéré (OTA)" 
                value="6.15%"
                icon={BarChart3}
              />
              <StatCard 
                title="Volume Annuel (2025)" 
                value="550 Mds FCFA"
                icon={DollarSign}
              />
            </div>
          </section>

          {/* Section des graphiques */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Large charts - 2/3 de la largeur */}
            <div className="lg:col-span-2 space-y-8">
              <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 h-[400px]">
                <QuarterlyVolumeChart />
              </div>
              <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 h-[400px]">
                <YieldCurveChart />
              </div>
            </div>

            {/* Right column - 1/3 de la largeur */}
            <div className="space-y-8">
              <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 h-[400px]">
                <InstrumentPieChart />
              </div>
              <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 h-[400px]">
                <MaturityDistributionChart />
              </div>
            </div>
          </section>

          {/* Tableau des adjudications */}
          <section className="w-full">
            <IssuanceTable />
          </section>

          {/* Section d'export des données */}
          <section className="w-full bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-3">Export des Données</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Téléchargez l&apos;ensemble des données statistiques pour vos analyses approfondies
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-blue-50/50 rounded-xl border border-blue-200 hover:border-blue-500 transition-all duration-200 group cursor-pointer">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Download className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Données Brutes</h3>
                <p className="text-sm text-slate-600">Export CSV complet</p>
              </div>
              
              <div className="text-center p-6 bg-green-50/50 rounded-xl border border-green-200 hover:border-green-500 transition-all duration-200 group cursor-pointer">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Rapport Trimestriel</h3>
                <p className="text-sm text-slate-600">PDF détaillé</p>
              </div>
              
              <div className="text-center p-6 bg-purple-50/50 rounded-xl border border-purple-200 hover:border-purple-500 transition-all duration-200 group cursor-pointer">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Calendar className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Historique Complet</h3>
                <p className="text-sm text-slate-600">Données depuis 2020</p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
};

export default StatistiquesPage;
