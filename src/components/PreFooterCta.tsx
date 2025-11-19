// src/components/PreFooterCta.tsx

import Link from 'next/link';

const PreFooterCta = () => {
  return (
    <div className="bg-gray-50 border-t border-b">
      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x">

          {/* Section Newsletter */}
          <div className="text-center md:text-left py-4 md:pr-8 flex flex-col items-center md:items-start">
            <h3 className="text-xl font-bold text-gray-800">Découvrez nos lettres d&apos;informations</h3>
            <p className="text-gray-600 mt-2 mb-4">Restez informé des dernières actualités et publications du marché.</p>
            <Link href="/newsletter" className="inline-block bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700 transition-colors">
              Je m&apos;abonne
            </Link>
          </div>

          {/* --- SECTION MODIFIÉE : Liens Utiles --- */}
          <div className="text-center md:text-left py-4 md:pl-8 flex flex-col items-center md:items-start">
             <h3 className="text-xl font-bold text-gray-800 mb-4">Accès directs</h3>
             <ul className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
                <li>
                    <Link href="/contact" className="font-semibold text-gray-700 hover:text-blue-600 transition-colors">
                        Nous contacter
                    </Link>
                </li>
                <li>
                    <Link href="/faq-guide#glossaire" className="font-semibold text-gray-700 hover:text-blue-600 transition-colors">
                        Glossaire
                    </Link>
                </li>
                {/* Vous pouvez ajouter d'autres liens ici si besoin */}
                {/*
                <li>
                    <Link href="/carrieres" className="font-semibold text-gray-700 hover:text-blue-600 transition-colors">
                        L'AFT recrute
                    </Link>
                </li>
                */}
             </ul>
          </div>
          {/* --- FIN DE LA MODIFICATION --- */}
          
        </div>
      </div>
    </div>
  );
};

export default PreFooterCta;