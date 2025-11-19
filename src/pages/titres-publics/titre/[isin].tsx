// src/pages/titres-publics/titre/[isin].tsx

import { useRouter } from 'next/router';
import { mockTitres, mockEncoursBTA, mockEncoursOTA, mockAdjudicationHistory } from '@/lib/mockData';
import Head from 'next/head';
import React from 'react';
import { ArrowLeft, Download, TrendingUp, Calendar, DollarSign, FileText } from 'lucide-react';
import Link from 'next/link';

const FeatureCard = ({ label, value, icon: Icon }: { label: string; value: React.ReactNode; icon?: React.ElementType }) => (
  <div className="w-full bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-white/20 hover:shadow-md transition-all duration-200">
    <div className="flex items-start gap-4">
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

const DocumentLink = ({ title, href }: { title: string; href: string }) => (
  <a 
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-3 p-4 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all duration-200 group w-full"
  >
    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
      <FileText className="w-5 h-5 text-blue-600" />
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-sm font-medium text-slate-900 group-hover:text-blue-700 transition-colors truncate">
        {title}
      </div>
    </div>
    <Download className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
  </a>
);

const FicheTitrePage: React.FC = () => {
  const router = useRouter();
  const { isin } = router.query;

  const titreInfo = mockTitres.find(t => t.isin === isin);
  const encoursInfo = [...mockEncoursBTA, ...mockEncoursOTA].find(e => e.codeISIN === isin);
  const historyInfo = mockAdjudicationHistory.find(h => h.isin === isin);

  if (!titreInfo) {
    return (
      <main className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50/30 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Chargement...</p>
        </div>
      </main>
    );
  }

  const isBTA = titreInfo.type === 'BTA';

  return (
    <>
      <Head>
        <title>{titreInfo.code} - Fiche Titre | DGT Titres Publics</title>
      </Head>

      {/* Header modernisé */}
      <header className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="relative container mx-auto px-55 py-8">
          <div className="flex items-center gap-4 mb-6">
            <Link 
              href="/titres-publics/encours"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux encours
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
              {titreInfo.code}
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              {titreInfo.name}
            </p>
            <div className="flex items-center gap-4 mt-4 text-white/80">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                <span className="font-mono text-sm">{titreInfo.isin}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="grow bg-linear-to-br from-white to-blue-50/80 py-12">
        <div className="container mx-auto px-6 max-w-6xl">
          
          {/* Cartes principales - maintenant en pleine largeur */}
          <div className="grid grid-cols-1 gap-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FeatureCard 
                label="Encours actuel" 
                value={`${encoursInfo?.encours.toLocaleString('fr-FR') || '0'} M FCFA`}
                icon={TrendingUp}
              />
              <FeatureCard 
                label="Échéance" 
                value={new Date(titreInfo.maturity_date).toLocaleDateString('fr-FR', { 
                  day: '2-digit', 
                  month: 'long', 
                  year: 'numeric' 
                })}
                icon={Calendar}
              />
              <FeatureCard 
                label="Valeur nominale" 
                value={`${titreInfo.valeur_nominale?.toLocaleString('fr-FR') || 'N/A'} FCFA`}
                icon={DollarSign}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {/* Informations détaillées */}
            <div className="space-y-6">
              <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Caractéristiques du titre</h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-slate-100 last:border-b-0">
                    <span className="text-slate-600 font-medium">Nature du titre</span>
                    <span className="text-slate-900 font-semibold">
                      {isBTA ? 'Bon du Trésor Assimilable' : 'Obligation du Trésor Assimilable'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-slate-100 last:border-b-0">
                    <span className="text-slate-600 font-medium">Devise d&apos;émission</span>
                    <span className="text-slate-900 font-semibold">Franc CFA (XAF)</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-slate-100 last:border-b-0">
                    <span className="text-slate-600 font-medium">Amortissement</span>
                    <span className="text-slate-900 font-semibold">{titreInfo.remboursement}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-slate-100 last:border-b-0">
                    <span className="text-slate-600 font-medium">Coupon</span>
                    <span className="text-slate-900 font-semibold">
                      {isBTA ? 'Zéro coupon (intérêts précomptés)' : `${titreInfo.yield_rate || 'N/A'}`}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-slate-600 font-medium">Procédure d&apos;émission</span>
                    <span className="text-slate-900 font-semibold">Adjudication</span>
                  </div>
                </div>
              </div>

              {/* Documents légaux */}
              <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Textes d&apos;émission</h2>
                <div className="space-y-3">
                  <DocumentLink 
                    title="Règlement n° 03/08/CEMAC/UMAC/CM"
                    href="/files/reglement-cemac-titres-publics-001.pdf"
                  />
                  <DocumentLink 
                    title="Règlement général de la CEMAC"
                    href="/files/reglement-cemac-relatif-au-marche-des-valeurs-du-tresor-001.pdf"
                  />
                  <DocumentLink 
                    title="Règlement COSUMAF du 23 mai 2023"
                    href="/files/Reglement-COSUMAF-du-23-mai-2023.pdf"
                  />
                </div>
              </div>
            </div>

            {/* Historique des adjudications */}
            {historyInfo && historyInfo.history.length > 0 && (
              <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden">
                <div className="px-6 py-4 bg-linear-to-r from-slate-900 to-blue-900">
                  <h2 className="text-xl font-bold text-white">Historique des adjudications</h2>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="px-6 py-4 text-left font-semibold text-slate-700 bg-slate-50/50">Date</th>
                        <th className="px-6 py-4 text-left font-semibold text-slate-700 bg-slate-50/50">Type d&apos;opération</th>
                        <th className="px-6 py-4 text-right font-semibold text-slate-700 bg-slate-50/50">Volume émis (M FCFA)</th>
                        <th className="px-6 py-4 text-right font-semibold text-slate-700 bg-slate-50/50">Taux moyen (%)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {historyInfo.history.map((item, index) => (
                        <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4 text-slate-700 whitespace-nowrap">
                            {new Date(item.date).toLocaleDateString('fr-FR')}
                          </td>
                          <td className="px-6 py-4 text-slate-700">
                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                              item.type.includes('émission') 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-blue-100 text-blue-800'
                            }`}>
                              {item.type}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right font-semibold text-slate-900 whitespace-nowrap">
                            {item.volumeEmis.toLocaleString('fr-FR')}
                          </td>
                          <td className="px-6 py-4 text-right font-semibold text-slate-900">
                            {item.tauxMoyen}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Note informative */}
          <div className="mt-8 w-full bg-blue-50/50 border border-blue-200 rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center mt-0.5 shrink-0">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-blue-900 mb-1">À propos de l&apos;encours</h3>
                <p className="text-blue-800 text-sm leading-relaxed">
                  Le montant de l&apos;encours d&apos;un titre est égal au montant total des volumes émis diminué du montant total des rachats effectués sur ce même titre.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default FicheTitrePage;
