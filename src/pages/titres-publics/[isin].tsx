import { useRouter } from 'next/router';
import { GetServerSidePropsContext } from 'next';
import { supabase } from '@/lib/supabase';
import { Titre, SVT } from '@/lib/supabaseTypes';
import Link from 'next/link';
import { Tab } from '@headlessui/react';
import Image from 'next/image';
import { Disclosure, Transition } from '@headlessui/react';
import { ArrowLeft, Download, FileText, Building2, MapPin, Calendar, DollarSign, TrendingUp, Award } from 'lucide-react';

// Composants modernisés (inchangés)
const InfoRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="flex justify-between items-center py-4 px-6 border-b border-slate-100 last:border-b-0 hover:bg-slate-50/50 transition-colors">
    <dt className="text-sm font-medium text-slate-600">{label}</dt>
    <dd className="text-sm font-semibold text-slate-900 text-right">{value}</dd>
  </div>
);

const FeatureCard = ({ label, value, icon: Icon }: { label: string; value: React.ReactNode; icon?: React.ElementType }) => (
  <div className="w-full bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-white/20 hover:shadow-md transition-all duration-200">
    <div className="flex items-center gap-4">
      {Icon && (
        <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shrink-0">
          <Icon className="w-6 h-6 text-white" />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-slate-600 mb-1">{label}</div>
        <div className="text-lg font-semibold text-slate-900 truncate">{value}</div>
      </div>
    </div>
  </div>
);

const SvtTable = ({ svtList }: { svtList: SVT[] }) => (
  <>
    {svtList.map((svt) => (
      <tr key={svt.id} className="hover:bg-slate-50/50 transition-colors">
        <td className="px-6 py-4 font-medium text-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Building2 className="w-4 h-4 text-blue-600" />
            </div>
            <span>{svt.nom}</span>
          </div>
        </td>
        <td className="px-6 py-4 text-slate-700">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-slate-400" />
            {svt.adresse || 'N/A'}
          </div>
        </td>
      </tr>
    ))}
  </>
);

const DocumentLink = ({ label, type = 'default' }: { label: string; type?: string }) => {
  const getStyles = () => {
    switch (type) {
      case 'announcement':
        return 'bg-blue-50 text-blue-600 border-blue-200 hover:border-blue-500';
      case 'terms':
        return 'bg-green-50 text-green-600 border-green-200 hover:border-green-500';
      case 'results':
        return 'bg-orange-50 text-orange-600 border-orange-200 hover:border-orange-500';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-500';
    }
  };

  return (
    <Link 
      href="#" 
      className={`flex flex-col items-center p-6 rounded-xl border-2 transition-all duration-200 group w-full ${getStyles()} hover:shadow-md`}
    >
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${getStyles().split(' ')[0]}`}>
        <FileText className="w-6 h-6" />
      </div>
      <span className="font-semibold text-slate-900 text-center text-sm group-hover:text-blue-700 transition-colors leading-tight">
        {label}
      </span>
    </Link>
  );
};

const DocumentsSection = ({ isClosed }: { isClosed: boolean }) => {
  const documents = [
    { label: "AVIS D'APPEL D'OFFRES", type: 'announcement' },
    { label: "TERMES ET CONDITIONS", type: 'terms' },
    { label: "NOTE D'INFORMATION", type: 'default' },
    { label: "NOTE DE PRE-EMISSION", type: 'default' },
    { label: "ANNONCE", type: 'announcement' },
    { label: "COMPTE RENDU", type: 'results' },
  ];

  return (
    <section className="w-full bg-linear-to-br from-slate-50 to-blue-50/30 py-16 border-t border-slate-200">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Documents Officiels
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Téléchargez l&apos;ensemble des documents relatifs à cette émission de titres publics
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {documents.map((doc, index) => (
            <DocumentLink 
              key={index}
              label={doc.label}
              type={doc.type}
            />
          ))}
        </div>

        <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 p-8 shadow-lg">
          <h3 className="text-xl font-bold text-slate-900 mb-6">Téléchargements Principaux</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link 
              href="#" 
              className="flex items-center p-6 bg-blue-50/50 rounded-xl border border-blue-200 hover:border-blue-500 hover:bg-blue-100/50 transition-all duration-200 group w-full"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                <Download className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <span className="font-semibold text-blue-700 block text-lg">Communiqué d&apos;Annonce</span>
                <span className="text-sm text-slate-600">Document officiel d&apos;annonce de l&apos;émission</span>
              </div>
            </Link>
            
            {isClosed && (
              <Link 
                href="#" 
                className="flex items-center p-6 bg-green-50/50 rounded-xl border border-green-200 hover:border-green-500 hover:bg-green-100/50 transition-all duration-200 group w-full"
              >
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <span className="font-semibold text-green-700 block text-lg">Communiqué des Résultats</span>
                  <span className="text-sm text-slate-600">Résultats détaillés de l&apos;adjudication</span>
                </div>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const FaqSection = () => {
  const faqItems = [
    { question: 'Comment acheter des Bons et Obligations d\'État ?', answer: 'Dans le cas des titres émis par syndication, l\'investisseur devra se rapprocher d\'une SGI...' },
    { question: 'Quand est-ce que les intérêts des Obligations du Trésor sont payés ?', answer: 'Toutes les informations relatives aux émissions de titres publics (dates de paiement des intérêts, etc.) sont mentionnées dans les termes et conditions rédigés lors de chaque nouvelle émission.' },
    { question: 'Qui peut acheter des Bons et Obligations d\'État ?', answer: 'La souscription primaire des Bons et Obligations du Trésor est réservée aux Établissements de Crédits, aux Sociétés de Gestion et d\'Intermédiation (SGI)...' },
  ];

  return (
    <section className="w-full bg-white py-16">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Questions Fréquentes
          </h2>
          <p className="text-lg text-slate-600">
            Tout ce que vous devez savoir sur les Titres Publics
          </p>
        </div>
        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <Disclosure key={index}>
              {({ open }) => (
                <div className="border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                  <Disclosure.Button className="flex justify-between items-center w-full px-6 py-5 text-left bg-white hover:bg-slate-50 transition-colors">
                    <span className="text-lg font-semibold text-slate-900 pr-4">{item.question}</span>
                    <div className={`w-6 h-6 transform transition-transform ${open ? 'rotate-180' : ''}`}>
                      <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </Disclosure.Button>
                  <Transition
                    enter="transition duration-100 ease-out"
                    enterFrom="transform scale-95 opacity-0"
                    enterTo="transform scale-100 opacity-100"
                    leave="transition duration-75 ease-out"
                    leaveFrom="transform scale-100 opacity-100"
                    leaveTo="transform scale-95 opacity-0"
                  >
                    <Disclosure.Panel className="px-6 pt-2 pb-6 text-slate-700 bg-white">
                      {item.answer}
                    </Disclosure.Panel>
                  </Transition>
                </div>
              )}
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  );
};

// Fonction serveur pour récupérer les données
export async function getServerSideProps(context: GetServerSidePropsContext<{ isin: string }>) {
  const { isin } = context.params!;

  try {
    // Récupérer le titre spécifique
    const { data: titre, error: titreError } = await supabase
      .from('titres')
      .select('*')
      .eq('isin', isin)
      .single();

    // Récupérer la liste des SVT
    const { data: svtList, error: svtError } = await supabase
      .from('svt')
      .select('*')
      .order('nom');

    if (svtError) {
      console.error('Erreur lors de la récupération des SVT:', svtError);
    }

    if (titreError || !titre) {
      return {
        notFound: true,
      };
    }

    return {
      props: {
        titre,
        svtList: svtList || [],
      },
    };
  } catch (error) {
    console.error('Erreur:', error);
    return {
      notFound: true,
    };
  }
}

interface TitreDetailPageProps {
  titre: Titre;
  svtList: SVT[];
}

const TitreDetailPage = ({ titre, svtList }: TitreDetailPageProps) => {
  const router = useRouter();

  // Gestion du chargement/erreur
  if (router.isFallback) {
    return (
      <main className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50/30 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Chargement...</p>
        </div>
      </main>
    );
  }

  const isClosed = titre.status === 'clos';
  const isBTA = titre.type === 'BTA';

  return (
    <>
      {/* Header modernisé */}
      <header className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-blue-600/20 to-purple-600/20"></div>
        <Image
          src="/images/capital-market-banner.jpg"
          alt="Marché des capitaux"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative container mx-auto px-6 py-8">
          <div className="flex items-center gap-4 mb-6">
            <Link 
              href="/titres-publics/produits"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux produits
            </Link>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
              <div className={`w-2 h-2 rounded-full ${isBTA ? 'bg-green-400' : 'bg-blue-400'}`} />
              <span className="text-white/90 text-sm font-medium">
                {isBTA ? 'Bon du Trésor' : 'Obligation du Trésor'}
              </span>
            </div>
          </div>

          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              {titre.name || 'Titre sans nom'}
            </h1>
            <p className="text-xl text-white/90 leading-relaxed mb-4">
              {titre.code}
            </p>
            <div className="flex items-center gap-4 text-white/80">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                <span className="font-mono text-sm">{titre.isin}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Contenu principal */}
      <main className="grow bg-linear-to-br from-white to-blue-50/80 py-12">
        <div className="container mx-auto px-6 max-w-6xl">
          
          {/* Cartes principales */}
          <div className="grid grid-cols-1 gap-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <FeatureCard 
                label="Valeur Nominale" 
                value={titre.valeur_nominale ? `${titre.valeur_nominale.toLocaleString('fr-FR')} FCFA` : 'N/A'}
                icon={DollarSign}
              />
              <FeatureCard 
                label="Échéance" 
                value={titre.maturity_date ? new Date(titre.maturity_date).toLocaleDateString('fr-FR') : 'N/A'}
                icon={Calendar}
              />
              <FeatureCard 
                label="Maturité" 
                value={titre.maturity_months ? `${titre.maturity_months} mois` : 'N/A'}
                icon={Award}
              />
              <FeatureCard 
                label="Volume d'émission" 
                value={titre.amount_offered ? `${titre.amount_offered.toLocaleString('fr-FR')} M FCFA` : 'N/A'}
                icon={TrendingUp}
              />
            </div>
          </div>

          <Tab.Group>
            <Tab.List className="flex space-x-1 rounded-2xl bg-slate-900/5 p-1 mb-8 border border-white/20 backdrop-blur-sm">
              <Tab className={({ selected }) => `w-full rounded-xl py-3 text-sm font-semibold leading-5 transition-all duration-200 ${selected ? 'bg-white text-blue-700 shadow-lg' : 'text-slate-700 hover:bg-white/50'}`}>
                Caractéristiques
              </Tab>
              {isClosed && (
                <Tab className={({ selected }) => `w-full rounded-xl py-3 text-sm font-semibold leading-5 transition-all duration-200 ${selected ? 'bg-white text-blue-700 shadow-lg' : 'text-slate-700 hover:bg-white/50'}`}>
                  Résultats
                </Tab>
              )}
              <Tab className={({ selected }) => `w-full rounded-xl py-3 text-sm font-semibold leading-5 transition-all duration-200 ${selected ? 'bg-white text-blue-700 shadow-lg' : 'text-slate-700 hover:bg-white/50'}`}>
                Intermédiaires
              </Tab>
              <Tab className={({ selected }) => `w-full rounded-xl py-3 text-sm font-semibold leading-5 transition-all duration-200 ${selected ? 'bg-white text-blue-700 shadow-lg' : 'text-slate-700 hover:bg-white/50'}`}>
                Documents
              </Tab>
            </Tab.List>

            <Tab.Panels>
              {/* Onglet Caractéristiques */}
              <Tab.Panel className="space-y-8">
                <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden">
                  <div className="px-6 py-4 bg-linear-to-r from-slate-900 to-blue-900">
                    <h2 className="text-xl font-bold text-white">Caractéristiques du Titre</h2>
                  </div>
                  <div className="divide-y divide-slate-100">
                    <InfoRow label="Désignation" value={titre.name || 'N/A'} />
                    <InfoRow label="Code Émission" value={titre.code || 'N/A'} />
                    <InfoRow label="Forme des titres" value={titre.forme_titres || 'N/A'} />
                    <InfoRow label="Échéance" value={titre.maturity_date ? new Date(titre.maturity_date).toLocaleDateString('fr-FR') : 'N/A'} />
                    <InfoRow label="Maturité" value={titre.maturity_months ? `${titre.maturity_months} mois` : 'N/A'} />
                    <InfoRow label="Valeur Nominale" value={titre.valeur_nominale ? `${titre.valeur_nominale.toLocaleString('fr-FR')} FCFA` : 'N/A'} />
                    <InfoRow label="Remboursement" value={titre.remboursement || 'N/A'} />
                  </div>
                </div>

                <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden">
                  <div className="px-6 py-4 bg-linear-to-r from-slate-900 to-blue-900">
                    <h2 className="text-xl font-bold text-white">Dépôts et Soumissions</h2>
                  </div>
                  <div className="divide-y divide-slate-100">
                    <InfoRow label="Volume d'émission" value={titre.amount_offered ? `${titre.amount_offered.toLocaleString('fr-FR')} M FCFA` : 'N/A'} />
                    <InfoRow label="Date limite de soucription" value={titre.auction_date ? new Date(titre.auction_date).toLocaleDateString('fr-FR') : 'N/A'} />
                    <InfoRow label="Date d'annonce des résultats" value={titre.auction_date ? `${new Date(titre.auction_date).toLocaleDateString('fr-FR')} avant 15h00` : 'N/A'} />
                    <InfoRow label="Date de règlement" value="À déterminer" />
                    <InfoRow label="Date de valeur" value="À déterminer" />
                  </div>
                </div>
              </Tab.Panel>
              
              {/* Onglet Résultats */}
              {isClosed && (
                <Tab.Panel>
                  <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden">
                    <div className="px-6 py-4 bg-linear-to-r from-slate-900 to-blue-900">
                      <h2 className="text-xl font-bold text-white">Résultats de l&apos;Adjudication</h2>
                    </div>
                    <div className="divide-y divide-slate-100">
                      <InfoRow label="Montant Annoncé" value={titre.amount_offered ? `${titre.amount_offered.toLocaleString('fr-FR')} M FCFA` : 'N/A'} />
                      <InfoRow label="Montant Total Servi" value={titre.amount_allocated ? `${titre.amount_allocated.toLocaleString('fr-FR')} M FCFA` : 'N/A'} />
                      <InfoRow label="Taux de Couverture" value={titre.taux_couverture || 'N/A'} />
                      <InfoRow label="Taux Moyen Pondéré" value={titre.yield_rate || 'N/A'} />
                      <InfoRow label="Taux Limite" value={titre.taux_limite || 'N/A'} />
                      <InfoRow label="Taux Max. Proposé" value={titre.taux_max_propose || 'N/A'} />
                      <InfoRow label="Taux Min. Proposé" value={titre.taux_min_propose || 'N/A'} />
                      <InfoRow label="Nb. SVT Soumissionnaires" value={titre.svt_soumissionnaires || 'N/A'} />
                    </div>
                  </div>
                </Tab.Panel>
              )}

              {/* Onglet Intermédiaires */}
              <Tab.Panel>
                <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden">
                  <div className="px-6 py-4 bg-linear-to-r from-slate-900 to-blue-900">
                    <h2 className="text-xl font-bold text-white">Spécialistes en Valeurs du Trésor (SVT) Agréés</h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-200">
                          <th className="px-6 py-4 text-left font-semibold text-slate-700 bg-slate-50/50">Établissement</th>
                          <th className="px-6 py-4 text-left font-semibold text-slate-700 bg-slate-50/50">Adresse</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        <SvtTable svtList={svtList} />
                      </tbody>
                    </table>
                  </div>
                </div>
              </Tab.Panel>

              {/* Onglet Documentation */}
              <Tab.Panel>
                <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-8">
                  <h2 className="text-xl font-bold text-slate-900 mb-6">Documents Officiels</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <DocumentLink label="Télécharger le communiqué d'annonce" type="announcement" />
                    {isClosed && <DocumentLink label="Télécharger le communiqué des résultats" type="results" />}
                  </div>
                </div>
              </Tab.Panel>
            </Tab.Panels>
          </Tab.Group>

          {/* Sections supplémentaires */}
          <div className="mt-16">
            <DocumentsSection isClosed={isClosed} />
          </div>
          
          <div className="mt-16">
            <FaqSection />
          </div>
        </div>
      </main>
    </>
  );
};

export default TitreDetailPage;