// src/components/emissions/ProfessionalsCta.tsx

import Link from 'next/link';
import Image from 'next/image';

const ProfessionalsCta = () => {
  return (
    <section className="bg-white">
      <div className="flex flex-col lg:flex-row">
        {/* Colonne de gauche - Image pleine largeur */}
        <div className="lg:w-1/2 relative">
          <div className="relative h-64 lg:h-full min-h-[400px]">
            <Image 
              src="/images/agent-titre.jpg" 
              alt="Ville de Brazzaville" 
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute bottom-6 left-6">
              <Link 
                href="/titres-publics/calendrier" 
                className="inline-block bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Visiter le calendrier
              </Link>
            </div>
          </div>
        </div>

        {/* Colonne de droite - Contenu */}
        <div className="lg:w-1/2">
          <div className="p-8 lg:p-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Êtes-vous un professionnel du secteur financier ?
            </h2>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              Accédez à des données détaillées sur les émissions de titres publics, utilisez nos outils de filtrage avancés et exportez les informations pour optimiser vos analyses et placements.
            </p>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Accédez au calendrier des émissions</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Consultez toutes les émissions de titres publics de la République du Congo</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Accédez aux données historiques et aux émissions futures</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Filtrez par type de titre (Bons du Trésor, Obligations)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Visualisez les échéances et les taux d&apos;intérêt</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4">
                <Link 
                  href="/professionnels" 
                  className="inline-block bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Accédez à l&apos;espace professionnel
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfessionalsCta;