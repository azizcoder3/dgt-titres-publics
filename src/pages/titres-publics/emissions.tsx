// src/pages/titres-publics/emissions.tsx

import EmissionsTabs from '@/components/emissions/EmissionsTabs';
import ProfessionalsCta from '@/components/emissions/ProfessionalsCta';
import FaqLink from '@/components/emissions/FaqLink';
import Image from 'next/image';
import { supabase } from '@/lib/supabase';
import { Titre } from '@/lib/supabaseTypes'; // Assurez-vous que le chemin est bon (types.ts ou supabaseTypes.ts)

export async function getServerSideProps() {
  try {
    // Récupérer tous les titres pour les différents onglets
    const { data: titres, error } = await supabase
      .from('titres')
      .select('*')
      .order('auction_date', { ascending: false });

    if (error) {
      console.error('Erreur lors de la récupération des titres:', error);
      return { props: { titres: [] } };
    }

    return {
      props: {
        titres: titres || [],
      },
    };
  } catch (error) {
    console.error('Erreur:', error);
    return { props: { titres: [] } };
  }
}

interface EmissionsPageProps {
  titres: Titre[];
}

const EmissionsPage = ({ titres }: EmissionsPageProps) => {
  return (
    <>
      <header className="relative h-96">
        <Image
          src="/images/analyste-marche-financier-congo.jpg"
          alt="Analyste financier travaillant sur le marché des titres publics"
          layout="fill"
          objectFit="cover"
          quality={80}
          className="-z-10"
        />

        <div className="absolute inset-0 bg-slate-900/60" />

        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Émissions de Titres Publics</h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Consultez les adjudications réalisées, les émissions à venir ainsi que le calendrier indicatif des émissions planifiées par le Trésor Public.
            </p>
          </div>
        </div>
      </header>

      <main className="grow bg-gray-50 pt-12 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            
            {/* --- NOUVEAU BLOC DE TEXTE AJOUTÉ ICI --- */}
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-3">Communiqués d&apos;Annonce</h2>
                <h3 className="text-xl font-semibold text-blue-600 mb-4">Bons et Obligations du Trésor Assimilables</h3>
                <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    Le Trésor Public de la République du Congo émet régulièrement des titres publics (BTA et OTA) par voie d&apos;adjudication pour assurer le financement des besoins de trésorerie et soutenir le développement économique du pays. Retrouvez ici tous les détails des opérations.
                </p>
            </div>
            {/* ---------------------------------------- */}

            {/* On passe les données réelles à EmissionsTabs */}
            <EmissionsTabs titres={titres} />
          </div>
        </div>
      </main>

      <ProfessionalsCta />
      <FaqLink />
    </>
  );
};

export default EmissionsPage;