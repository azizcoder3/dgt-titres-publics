// src/pages/titres-publics/titre/[isin].tsx

import { useRouter } from 'next/router';
import { GetServerSideProps } from 'next';
import { supabase } from '@/lib/supabase';
import { Titre, HistoriqueItem } from '@/lib/supabaseTypes';
import Head from 'next/head';
import React from 'react';
import { ArrowLeft, Download, TrendingUp, Calendar, DollarSign, FileText } from 'lucide-react';
import Link from 'next/link';

// --- COMPOSANTS UI ---

// Ligne du document officiel (CORRIGÉ : Sans les points)
const DocumentRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
    <div className="flex flex-col sm:flex-row border-b border-gray-200 last:border-b-0">
        <div className="sm:w-1/2 py-3 px-5 bg-gray-50/80 text-slate-700 font-semibold text-sm flex items-center">
            {label}
        </div>
        <div className="sm:w-1/2 py-3 px-5 text-slate-900 font-medium text-sm flex items-center bg-white">
            {value || '-'}
        </div>
    </div>
);

// Carte pour les chiffres clés en haut (Reste moderne)
const FeatureCard = ({ label, value, icon: Icon }: { label: string; value: React.ReactNode; icon?: React.ElementType }) => (
  <div className="w-full bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-sm border border-white/20 hover:shadow-md transition-all duration-200">
    <div className="flex items-start gap-4">
      {Icon && (
        <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center shrink-0 shadow-blue-500/20 shadow-lg">
          <Icon className="w-5 h-5 text-white" />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">{label}</div>
        <div className="text-lg font-bold text-slate-900 truncate">{value}</div>
      </div>
    </div>
  </div>
);

const DocumentLink = ({ title, href }: { title: string; href: string }) => (
  <a 
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all duration-200 group w-full cursor-pointer bg-white"
  >
    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
      <FileText className="w-4 h-4 text-blue-600" />
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-sm font-medium text-slate-900 group-hover:text-blue-700 transition-colors truncate">
        {title}
      </div>
    </div>
    <Download className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
  </a>
);

// --- BACKEND ---
export const getServerSideProps: GetServerSideProps = async (context) => {
  const { isin } = context.params!;

  try {
    const { data: titre, error: titreError } = await supabase
      .from('titres')
      .select('*')
      .eq('isin', isin)
      .single();

    if (titreError || !titre) {
      return { notFound: true };
    }

    const { data: history, error: historyError } = await supabase
      .from('historique_adjudications')
      .select('*')
      .eq('titre_isin', isin)
      .order('date', { ascending: false });

    if (historyError) console.error('Erreur historique:', historyError);

    return {
      props: {
        titre,
        historyInfo: history || [],
      },
    };
  } catch (error) {
    console.error('Erreur:', error);
    return { notFound: true };
  }
};

// --- FRONTEND ---
interface FicheTitrePageProps {
  titre: Titre;
  historyInfo: HistoriqueItem[];
}

const FicheTitrePage: React.FC<FicheTitrePageProps> = ({ titre, historyInfo }) => {
  const router = useRouter();
  if (router.isFallback) return <div>Chargement...</div>;

  const isBTA = titre.type === 'BTA';
  const encoursValue = titre.status === 'clos' ? titre.amount_allocated : titre.amount_offered;
  
  const dateAdjudicationLongue = titre.auction_date 
    ? new Date(titre.auction_date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) 
    : 'Date inconnue';

  return (
    <>
      <Head>
        <title>{titre.code} - Fiche Titre | DGT Titres Publics</title>
      </Head>

      <header className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-blue-900 to-slate-900"></div>
        <div className="relative container mx-auto px-52 py-10">
          <div className="flex items-center gap-4 mb-8">
            {/* CORRECTION ICI : Lien dynamique basé sur le type du titre */}
            <Link 
              href={`/titres-publics/encours/${(titre.type || '').toLowerCase()}`}
              //href={`/titres-publics/encours/${titre.type?.toLowerCase()}`} 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/10 text-white hover:bg-white/20 transition-all text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" /> 
              Retour aux encours {titre.type}
            </Link>
            
            <div className={`inline-flex items-center px-3 py-1 rounded-lg border border-white/10 text-white text-xs font-bold uppercase tracking-wider ${isBTA ? 'bg-amber-500/20' : 'bg-emerald-500/20'}`}>
              {titre.type}
            </div>
          </div>
          <div className="max-w-4xl">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 tracking-tight">{titre.code}</h1>
            <p className="text-lg text-blue-100 font-light">{titre.name}</p>
          </div>
        </div>
      </header>

      <main className="grow bg-gray-50 py-12">
        <div className="container mx-auto px-6 max-w-6xl">
          
          {/* 1. Indicateurs Clés */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <FeatureCard 
                label={titre.status === 'clos' ? "Encours Actuel" : "Montant Offert"} 
                value={`${encoursValue ? encoursValue.toLocaleString('fr-FR') : '0'} M FCFA`} 
                icon={TrendingUp} 
            />
            <FeatureCard 
                label="Échéance" 
                value={titre.maturity_date ? new Date(titre.maturity_date).toLocaleDateString('fr-FR') : 'Non définie'} 
                icon={Calendar} 
            />
            <FeatureCard 
                label="Valeur Nominale" 
                value={`${titre.valeur_nominale ? titre.valeur_nominale.toLocaleString('fr-FR') : 'N/A'} FCFA`} 
                icon={DollarSign} 
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* COLONNE GAUCHE : LE DOCUMENT RECONSTITUÉ */}
            <div className="lg:col-span-2 space-y-8">
                
                {/* --- BLOC PRINCIPAL : CARACTÉRISTIQUES --- */}
                <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                    <div className="p-8 border-b border-slate-100">
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">
                            Communiqué d&apos;annonce : Émission des {isBTA ? 'Bons' : 'Obligations'} du Trésor
                        </h2>
                        <div className="h-1 w-20 bg-blue-600 rounded-full"></div>
                        
                        <p className="mt-6 text-slate-700 leading-relaxed text-sm md:text-base">
                            Le Trésor Public de la République du Congo procèdera le, <strong className="text-slate-900">{dateAdjudicationLongue}</strong> à l&apos;émission par voie d&apos;adjudication, des {isBTA ? 'Bons' : 'Obligations'} du Trésor assimilables dont les caractéristiques sont les suivantes :
                        </p>
                    </div>

                    <div className="border-t border-gray-100">
                        <DocumentRow label="Désignation" value={titre.name} />
                        <DocumentRow label="Code Émission" value={titre.code} />
                        <DocumentRow label="Code ISIN" value={titre.isin} />
                        <DocumentRow label="Échéance" value={titre.maturity_date ? new Date(titre.maturity_date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '-'} />
                        <DocumentRow label="Remboursement" value={titre.remboursement || 'In fine'} />
                        <DocumentRow label="Forme des titres" value={titre.forme_titres || 'Titres dématérialisés'} />
                        <DocumentRow label="Volume d'émission (en millions de FCFA)" value={titre.amount_offered ? titre.amount_offered.toLocaleString('fr-FR') : '-'} />
                        <DocumentRow label="Valeur nominale unitaire (en FCFA)" value={titre.valeur_nominale ? titre.valeur_nominale.toLocaleString('fr-FR') : '-'} />
                        <DocumentRow label="Rendement" value={titre.rendement_description || (isBTA ? 'Intérêts précomptés sur la valeur nominale' : 'Taux fixe')} />
                        <DocumentRow label="Date limite de souscription" value={titre.auction_date ? new Date(titre.auction_date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '-'} />
                        <DocumentRow label="Lieu de souscription" value={titre.lieu_souscription || 'Auprès des banques et établissements Financiers de la CEMAC agréés'} />
                        <DocumentRow label="Date d'annonce des résultats" value={titre.date_annonce_resultats || (titre.auction_date ? `${new Date(titre.auction_date).toLocaleDateString('fr-FR')} avant 15 h 00` : '-')} />
                        <DocumentRow label="Date de règlement" value={titre.date_reglement || '-'} />
                        <DocumentRow label="Date de valeur" value={titre.date_valeur || '-'} />
                    </div>

                    <div className="p-6 bg-blue-50/50 border-t border-blue-100">
                        <p className="text-sm text-slate-700 leading-relaxed">
                            Les personnes physiques ou morales souhaitant acquérir ces titres doivent s&apos;adresser aux Établissements de crédits suivants, agréés comme{" "}
                            <Link href="/intermediaries/svt" className="text-blue-700 font-bold hover:underline">
                                &quot;Spécialistes en Valeurs du trésor (SVT)&quot;
                            </Link>.
                        </p>
                    </div>
                </div>

                {/* --- BLOC SECONDAIRE : RÉSULTATS (Si Clos) --- */}
                {titre.status === 'clos' && (
                    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                        <div className="p-6 border-b border-slate-100 bg-green-50/50">
                            <h2 className="text-xl font-bold text-green-900">Résultats de l&apos;Adjudication</h2>
                            <p className="text-sm text-green-800 mt-1">Séance du {dateAdjudicationLongue}</p>
                        </div>
                        <div className="border-t border-gray-100">
                            <DocumentRow label="Montant annoncé (en millions de FCFA)" value={titre.amount_offered?.toLocaleString('fr-FR')} />
                            <DocumentRow label="Montant total des soumissions (en millions)" value={titre.montant_soumissions?.toLocaleString('fr-FR')} />
                            <DocumentRow label="Montant total servi (en millions de FCFA)" value={titre.amount_allocated?.toLocaleString('fr-FR')} />
                            <DocumentRow label="Taux de couverture" value={titre.taux_couverture} />
                            <DocumentRow label="Taux moyen pondéré" value={titre.yield_rate} />
                            <DocumentRow label="Taux minimum proposé" value={titre.taux_min_propose} />
                            <DocumentRow label="Taux maximum proposé" value={titre.taux_max_propose} />
                            <DocumentRow label="Taux limite" value={titre.taux_limite} />
                            <DocumentRow label="Nombre de SVT soumissionnaires" value={titre.svt_soumissionnaires} />
                        </div>
                    </div>
                )}

                {/* --- BLOC HISTORIQUE --- */}
                {historyInfo && historyInfo.length > 0 && (
                    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                        <div className="p-6 border-b border-slate-100">
                            <h2 className="text-xl font-bold text-slate-900">Historique des opérations</h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-50 text-slate-500 uppercase font-semibold">
                                    <tr>
                                        <th className="px-6 py-3">Date</th>
                                        <th className="px-6 py-3">Opération</th>
                                        <th className="px-6 py-3 text-right">Volume (M)</th>
                                        <th className="px-6 py-3 text-right">Taux</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {historyInfo.map((item, index) => (
                                        <tr key={index} className="hover:bg-slate-50">
                                            <td className="px-6 py-4 text-slate-900 font-medium">{new Date(item.date).toLocaleDateString('fr-FR')}</td>
                                            <td className="px-6 py-4 text-slate-600">{item.type_operation}</td>
                                            <td className="px-6 py-4 text-right text-slate-900 font-mono">{item.volume_emis.toLocaleString('fr-FR')}</td>
                                            <td className="px-6 py-4 text-right text-blue-600 font-bold">{item.taux_moyen}%</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            {/* COLONNE DROITE : DOCUMENTS */}
            <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 sticky top-24">
                    
                    {/* 1. DOCUMENTS SPÉCIFIQUES AU TITRE */}
                    {(titre.fichier_annonce_url || titre.fichier_resultat_url) && (
                        <div className="mb-8 pb-6 border-b border-slate-100">
                            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <Download className="w-5 h-5 text-blue-600" />
                                Téléchargements
                            </h3>
                            <div className="space-y-3">
                                {/* Lien vers le Communiqué d'Annonce */}
                                {titre.fichier_annonce_url && (
                                    <DocumentLink 
                                        title="Communiqué d'Annonce (PDF)" 
                                        href={titre.fichier_annonce_url} 
                                    />
                                )}
                                
                                {/* Lien vers les Résultats (seulement si dispo) */}
                                {titre.fichier_resultat_url && (
                                    <DocumentLink 
                                        title="Résultats de l'Adjudication (PDF)" 
                                        href={titre.fichier_resultat_url} 
                                    />
                                )}
                            </div>
                        </div>
                    )}

                    {/* 2. TEXTES RÉGLEMENTAIRES (Généraux) */}
                    <div>
                        <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <FileText className="w-5 h-5 text-slate-400" />
                            Cadre Légal & Textes
                        </h3>
                        <div className="space-y-3">
                            <DocumentLink title="Règlement n° 03/08/CEMAC/UMAC/CM" href="/files/reglement-cemac-titres-publics-001.pdf" />
                            <DocumentLink title="Règlement général de la CEMAC" href="/files/reglement-cemac-relatif-au-marche-des-valeurs-du-tresor-001.pdf" />
                            <DocumentLink title="Règlement COSUMAF du 23 mai 2023" href="/files/Reglement-COSUMAF-du-23-mai-2023.pdf" />
                        </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-slate-100">
                        <p className="text-xs text-slate-500 leading-relaxed">
                            * Le montant de l&apos;encours d&apos;un titre est égal au montant total des volumes émis diminué du montant total des rachats effectués sur ce même titre.
                        </p>
                    </div>
                </div>
            </div>

          </div>
        </div>
      </main>
    </>
  );
};

export default FicheTitrePage;
