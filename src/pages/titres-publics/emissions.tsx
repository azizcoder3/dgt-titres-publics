// src/pages/titres-publics/emissions.tsx

import EmissionsTabs from '@/components/emissions/EmissionsTabs';
import ProfessionalsCta from '@/components/emissions/ProfessionalsCta';
import FaqLink from '@/components/emissions/FaqLink';
import Image from 'next/image'; // Importez le composant Image

const EmissionsPage = () => {
  return (
    <>
      {/* --- DÉBUT DU BLOC CORRIGÉ --- */}
      <header className="relative h-96"> {/* Donnez une hauteur fixe au header */}
        
        {/* Couche 1 : L'Image de Fond */}
        {/* On utilise le composant next/image pour des performances optimisées */}
        <Image
          src="/images/analyste-marche-financier-congo.jpg"
          alt="Analyste financier travaillant sur le marché des titres publics" // Texte alternatif pour le SEO
          layout="fill"
          objectFit="cover" // Assure que l'image couvre tout l'espace sans se déformer
          quality={80} // Qualité de l'image
          className="-z-10" // --- CORRECTION CLÉ : Place l'image en arrière-plan ---
        />

        {/* Couche 2 : L'Overlay Sombre */}
        <div className="absolute inset-0 bg-slate-900/60" /> {/* Syntaxe plus courte pour l'opacité */}

        {/* Couche 3 : Le Contenu Textuel */}
        {/* flex et items-center/justify-center pour centrer le contenu verticalement et horizontalement */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Émissions de Titres Publics</h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Consultez les adjudications réalisées, les émissions à venir ainsi que le calendrier indicatif des émissions planifiées par le Trésor Public.
            </p>
          </div>
        </div>

      </header>
      {/* --- FIN DU BLOC CORRIGÉ --- */}

      <main className="grow bg-gray-50 py-12">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <EmissionsTabs />
          </div>
        </div>
      </main>

      <ProfessionalsCta />
      <FaqLink />
    </>
  );
};

export default EmissionsPage;