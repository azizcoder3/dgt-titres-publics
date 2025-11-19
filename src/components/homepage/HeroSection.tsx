// src/components/homepage/HeroSection.tsx

import Link from 'next/link';

const HeroSection = () => {
  return (
    <div className="bg-gray-100">
      <div className="container mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800">
          Le marché des titres publics de la République du Congo
        </h1>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          La plateforme de référence pour les émissions de la Direction Générale du Trésor et de la Comptabilité Publique.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/titres-publics/calendrier" className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors">
            Voir le calendrier
          </Link>
          <Link href="/devenir-investisseur" className="bg-white text-blue-600 font-bold py-3 px-6 rounded-lg border border-blue-600 hover:bg-gray-50 transition-colors">
            Comment investir ?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;