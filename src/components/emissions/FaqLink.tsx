// src/components/emissions/FaqLink.tsx

import Link from 'next/link';

const FaqLink = () => {
  return (
    <section className="bg-gray-50 border-t border-b border-gray-200">
      <div className="container mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Des questions sur les Titres Publics ?<br />
          <span className="text-2xl font-semibold">Consultez la F.A.Q</span>
        </h2>
        
        <div className="max-w-4xl mx-auto mt-12 space-y-8 text-left">
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Comment acheter des Bons et Obligations d&apos;État ?
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Dans le cas des titres émis par syndication, l&apos;investisseur doit passer par une Société de Gestion et d&apos;Intermédiation (SGI) lors du placement primaire. Une fois les titres émis, ils pourront être échangés (achetés et vendus) sur la Bourse Régionale des Valeurs Mobilières (BRVM).
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Qui peut acheter des Bons et Obligations d&apos;État ?
            </h3>
            <p className="text-gray-600 leading-relaxed">
              La souscription primaire est réservée aux établissements de crédit, aux Sociétés de Gestion et d&apos;Intermédiation (SGI) ainsi qu&apos;aux organismes financiers disposant d&apos;un compte auprès de la Banque Centrale. Les autres investisseurs peuvent souscrire par l&apos;intermédiaire de ces établissements.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <Link 
            href="/faq-guide" 
            className="inline-block bg-green-600 text-white font-bold py-4 px-12 rounded-lg hover:bg-green-700 transition-colors text-lg"
          >
            Obtenir plus d&apos;assistance et d&apos;informations
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FaqLink;