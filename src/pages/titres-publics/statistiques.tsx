// src/pages/titres-publics/statistiques.tsx

import Image from "next/image";
import { TrendingUp, BarChart3, DollarSign } from 'lucide-react';
import QuarterlyVolumeChart from '@/components/stats/QuarterlyVolumeChart';
import InstrumentPieChart from '@/components/stats/InstrumentPieChart';
import YieldCurveChart from '@/components/stats/YieldCurveChart';
import MaturityDistributionChart from '@/components/stats/MaturityDistributionChart';
import IssuanceTable from '@/components/stats/IssuanceTable';
import { supabase } from '@/lib/supabase';
import { Titre } from '@/lib/supabaseTypes'; // ou '@/lib/types'
import { GetServerSideProps } from 'next';

// --- BACKEND : Récupération des données ---
export const getServerSideProps: GetServerSideProps = async () => {
  const { data: titres, error } = await supabase
    .from('titres')
    .select('*')
    .order('auction_date', { ascending: false });

  if (error) {
    console.error('Erreur stats:', error);
    return { props: { titres: [] } };
  }

  return {
    props: {
      titres: titres || [],
    },
  };
};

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
        {/* Ajout d'un title pour voir le chiffre entier au survol si c'est tronqué */}
        <div className="text-2xl font-bold text-slate-900 truncate" title={value}>{value}</div>
        {change && <div className="text-sm text-green-600 font-medium mt-1">{change}</div>}
      </div>
    </div>
  </div>
);

const StatistiquesPage = ({ titres }: { titres: Titre[] }) => {
  
  // --- CALCULS DES KPIs ---
  const encoursTotalMillions = titres.reduce((sum, t) => {
    const montant = t.status === 'clos' ? (t.amount_allocated || 0) : 0; 
    return sum + montant;
  }, 0);

  const volume2025Millions = titres
    .filter(t => t.auction_date && t.auction_date.startsWith('2025'))
    .reduce((sum, t) => sum + (t.amount_allocated || 0), 0);

  // --- CONVERSION EN UNITÉS RÉELLES (x 1 000 000) ---
  const encoursTotalReel = encoursTotalMillions * 1_000_000;
  const volume2025Reel = volume2025Millions * 1_000_000;

  // Moyenne des taux
  const btaTitles = titres.filter(t => t.type === 'BTA' && t.yield_rate);
  const otaTitles = titres.filter(t => t.type === 'OTA' && t.yield_rate);
  
  const parseRate = (r: string) => parseFloat(r.replace(',', '.').replace('%', ''));
  
  const avgRateBTA = btaTitles.length > 0 
    ? (btaTitles.reduce((acc, t) => acc + parseRate(t.yield_rate!), 0) / btaTitles.length).toFixed(2) 
    : '0';
    
  const avgRateOTA = otaTitles.length > 0 
    ? (otaTitles.reduce((acc, t) => acc + parseRate(t.yield_rate!), 0) / otaTitles.length).toFixed(2) 
    : '0';

  return (
    <>
      <header className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-blue-600/20 to-purple-600/20"></div>
        <Image
          src="/images/analyse-statistiques-financieres.jpg"
          alt="Statistiques"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative container mx-auto px-40 py-12 lg:py-20">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Statistiques du Marché
            </h1>
            <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
              Visualisez les tendances et les indicateurs clés du marché des titres publics.
            </p>
          </div>
        </div>
      </header>

      <main className="grow bg-gray-50 py-12">
        <div className="container mx-auto px-6 max-w-7xl space-y-8">
          
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              title="Encours Total" 
              value={`${encoursTotalReel.toLocaleString('fr-FR')} FCFA`} 
              change="Données réelles"
              icon={TrendingUp}
            />
            <StatCard 
              title="Taux Moyen (BTA)" 
              value={`${avgRateBTA}%`}
              icon={BarChart3}
            />
            <StatCard 
              title="Taux Moyen (OTA)" 
              value={`${avgRateOTA}%`}
              icon={BarChart3}
            />
            <StatCard 
              title="Volume Annuel (2025)" 
              value={`${volume2025Reel.toLocaleString('fr-FR')} FCFA`}
              icon={DollarSign}
            />
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="w-full bg-white rounded-2xl p-6 shadow-sm border h-[400px]">
                <QuarterlyVolumeChart titres={titres} />
              </div>
              <div className="w-full bg-white rounded-2xl p-6 shadow-sm border h-[400px]">
                <YieldCurveChart titres={titres} />
              </div>
            </div>

            <div className="space-y-8">
              <div className="w-full bg-white rounded-2xl p-6 shadow-sm border h-[400px]">
                <InstrumentPieChart titres={titres} />
              </div>
              <div className="w-full bg-white rounded-2xl p-6 shadow-sm border h-[400px]">
                <MaturityDistributionChart titres={titres} />
              </div>
            </div>
          </section>

          <section className="w-full">
            <IssuanceTable titres={titres} />
          </section>

        </div>
      </main>
    </>
  );
};

export default StatistiquesPage;