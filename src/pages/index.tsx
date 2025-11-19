// src/pages/index.tsx
import HeroSlider from '@/components/homepage/HeroSlider';
import EmissionsBanner from '@/components/homepage/EmissionsBanner';
import KeyStats from '@/components/homepage/KeyStats';
import StrategicLinks from '@/components/homepage/StrategicLinks';
import PartnersSlider from '@/components/homepage/PartnersSlider';
import FichesTitresCta from '@/components/homepage/FichesTitresCta';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-linear-gradient-to-br from-slate-50 to-blue-50/30">
      <HeroSlider />
      <KeyStats /> 
      <EmissionsBanner />
      <FichesTitresCta />
      <StrategicLinks />
      <PartnersSlider />
    </div>
  );
};

export default HomePage;