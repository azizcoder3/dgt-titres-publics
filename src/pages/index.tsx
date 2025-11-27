// src/pages/index.tsx

import HeroSlider from '@/components/homepage/HeroSlider';
import EmissionsBanner from '@/components/homepage/EmissionsBanner';
import KeyStats from '@/components/homepage/KeyStats';
import StrategicLinks from '@/components/homepage/StrategicLinks';
import PartnersSlider from '@/components/homepage/PartnersSlider';
import FichesTitresCta from '@/components/homepage/FichesTitresCta';
import { supabase } from '@/lib/supabase';
import { Titre } from '@/lib/supabaseTypes';
import { GetServerSideProps } from 'next';

interface StatsData {
  totalVolume: number;
  avgRateBTA: number; // Nouveau champ
  avgRateOTA: number; // Nouveau champ
  operationCount: number;
  currentYear: number;
}

interface HomePageProps {
  upcoming: Titre[];
  latest: Titre[];
  stats: StatsData;
}

export const getServerSideProps: GetServerSideProps = async () => {
  const currentYear = new Date().getFullYear();
  
  const emptyStats: StatsData = {
    totalVolume: 0,
    avgRateBTA: 0,
    avgRateOTA: 0,
    operationCount: 0,
    currentYear
  };

  try {
    // 1. Prochaines émissions
    const { data: upcoming } = await supabase
      .from('titres')
      .select('*')
      .eq('status', 'a_venir')
      .order('auction_date', { ascending: true })
      .limit(2);

    // 2. Derniers résultats
    const { data: latest } = await supabase
      .from('titres')
      .select('*')
      .eq('status', 'clos')
      .order('auction_date', { ascending: false })
      .limit(2);

    // 3. Stats de l'année
    const { data: yearStats } = await supabase
      .from('titres')
      .select('amount_allocated, yield_rate, type') // On récupère aussi le type
      .eq('status', 'clos')
      .gte('auction_date', `${currentYear}-01-01`)
      .lte('auction_date', `${currentYear}-12-31`);

    // --- CALCULS DÉTAILLÉS ---
    let totalVolume = 0;
    
    // Variables pour BTA
    let totalRateBTA = 0;
    let countBTA = 0;

    // Variables pour OTA
    let totalRateOTA = 0;
    let countOTA = 0;

    if (yearStats) {
      yearStats.forEach(t => {
        totalVolume += (t.amount_allocated || 0);

        if (t.yield_rate) {
            const rateString = String(t.yield_rate).replace(',', '.').replace('%', '').trim();
            const rateVal = parseFloat(rateString);
            
            if (!isNaN(rateVal)) {
                if (t.type === 'BTA') {
                    totalRateBTA += rateVal;
                    countBTA++;
                } else if (t.type === 'OTA') {
                    totalRateOTA += rateVal;
                    countOTA++;
                }
            }
        }
      });
    }

    // Calcul des moyennes distinctes
    const avgRateBTA = countBTA > 0 ? totalRateBTA / countBTA : 0;
    const avgRateOTA = countOTA > 0 ? totalRateOTA / countOTA : 0;
    const operationCount = yearStats ? yearStats.length : 0;

    return {
      props: {
        upcoming: upcoming || [],
        latest: latest || [],
        stats: {
          totalVolume, // On garde la valeur en millions (ex: 852)
          avgRateBTA,
          avgRateOTA,
          operationCount,
          currentYear
        }
      }
    };

  } catch (error) {
    console.error('Erreur:', error);
    return {
      props: {
        upcoming: [],
        latest: [],
        stats: emptyStats
      }
    };
  }
}

const HomePage = ({ upcoming, latest, stats }: HomePageProps) => {
  const safeStats = stats || { totalVolume: 0, avgRateBTA: 0, avgRateOTA: 0, operationCount: 0, currentYear: new Date().getFullYear() };

  return (
    <div className="min-h-screen bg-linear-to-br from-white to-blue-50/80">
      <HeroSlider />
      <KeyStats 
        totalVolume={safeStats.totalVolume} 
        avgRateBTA={safeStats.avgRateBTA} // On passe les deux taux
        avgRateOTA={safeStats.avgRateOTA} 
        operationCount={safeStats.operationCount}
        currentYear={safeStats.currentYear}
      />
      <EmissionsBanner upcomingEmissions={upcoming} latestResults={latest} />
      <FichesTitresCta />
      <StrategicLinks />
      <PartnersSlider />
    </div>
  );
};

export default HomePage;