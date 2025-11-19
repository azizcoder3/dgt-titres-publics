// src/pages/devenir-investisseur.tsx
import Head from "next/head";
import Link from "next/link";
import Image from 'next/image';
import { GetStaticProps } from "next";
import React from "react";
import { ArrowLeft, Download, FileText, HelpCircle, Users, Calendar, TrendingUp, Shield, BanknoteIcon } from 'lucide-react';

type DocItem = {
  name: string;
  url: string;
  ext: string;
  excelPreview?: {
    sheetName: string;
    headers: string[];
    rows: Array<Record<string, unknown>>;
  } | null;
};

type Props = {
  docs: DocItem[];
};

const FeatureCard = ({ icon: Icon, title, description }: { icon: React.ElementType; title: string; description: string }) => (
  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:shadow-md transition-all duration-200">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shrink-0">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div>
        <h3 className="font-semibold text-slate-900 mb-1">{title}</h3>
        <p className="text-sm text-slate-600">{description}</p>
      </div>
    </div>
  </div>
);

const DocumentCard = ({ document }: { document: DocItem }) => (
  <div className="flex items-center gap-4 p-4 bg-white/50 rounded-xl border border-white/20 hover:border-blue-300 hover:bg-blue-50/30 transition-all duration-200 group">
    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
      <FileText className="w-6 h-6 text-blue-600" />
    </div>
    <div className="flex-1 min-w-0">
      <div className="font-medium text-slate-900 group-hover:text-blue-700 transition-colors truncate">
        {document.name}
      </div>
      <div className="text-xs text-slate-500 mt-1">{document.ext.toUpperCase()}</div>
      {document.excelPreview && (
        <div className="text-xs text-slate-600 mt-1">
          Aperçu: <strong>{document.excelPreview.sheetName}</strong> • {document.excelPreview.rows.length} lignes
        </div>
      )}
    </div>
    <a 
      href={document.url} 
      target="_blank" 
      rel="noreferrer" 
      className="inline-flex items-center gap-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
    >
      <Download className="w-4 h-4" />
      Télécharger
    </a>
  </div>
);

const DevenirInvestisseurPage: React.FC<Props> = ({ docs }) => {
  return (
    <>
      <Head>
        <title>Devenir Investisseur — Titres Publics | DGT Congo</title>
        <meta name="description" content="Guide complet pour investir dans les titres publics de la République du Congo - BTA, OTA et syndication domestique" />
      </Head>

      {/* Header modernisé */}
      <header className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-blue-600/20 to-purple-600/20"></div>
        <Image
          src="/images/hero/croissance-investissement-congo.jpg"
          alt="Illustration de la croissance d'un investissement financier"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative container mx-auto px-40 py-8">
          <div className="flex items-center gap-4 mb-6">
            <Link 
              href="/titres-publics/produits"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux produits
            </Link>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">
                Guide d&apos;Investissement
              </span>
            </div>
          </div>

          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Devenir Investisseur
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Guide pratique pour participer aux adjudications de Bons et Obligations du Trésor en République du Congo.
            </p>
          </div>
        </div>
      </header>

      <main className="grow bg-linear-to-br from-white to-blue-50/80 py-12">
        <div className="container mx-auto px-6 max-w-7xl">
          
          {/* Cartes de fonctionnalités */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <FeatureCard 
              icon={TrendingUp}
              title="Instruments Diversifiés"
              description="BTA pour le court terme, OTA pour le moyen/long terme"
            />
            <FeatureCard 
              icon={Shield}
              title="Sécurité Garantie"
              description="Investissements sécurisés par l'État congolais"
            />
            <FeatureCard 
              icon={Users}
              title="Accès via SVT"
              description="Spécialistes en Valeurs du Trésor agréés"
            />
            <FeatureCard 
              icon={Calendar}
              title="Calendrier Prévisible"
              description="Programmation trimestrielle et annuelle"
            />
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contenu principal */}
            <div className="lg:col-span-2 space-y-8">
              {/* Vue d'ensemble */}
              <section className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
                <div className="flex items-center gap-3 mb-6">
                  <BanknoteIcon className="w-6 h-6 text-blue-600" />
                  <h2 className="text-2xl font-bold text-slate-900">Vue d&apos;ensemble des Instruments</h2>
                </div>
                
                <div className="prose prose-slate max-w-none">
                  <p className="text-slate-700 text-lg leading-relaxed">
                    Les émissions publiques au Congo utilisent principalement deux familles d&apos;instruments : 
                    <strong className="text-blue-700"> les Bons du Trésor Assimilables (BTA)</strong> — court terme — et
                    <strong className="text-blue-700"> les Obligations du Trésor Assimilables (OTA)</strong> — moyen/long terme.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-200">
                      <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        Objectifs de la stratégie d&apos;émission
                      </h3>
                      <ul className="space-y-2 text-blue-800">
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                          Gérer la trésorerie courante de l&apos;État (via BTA)
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                          Financer le moyen/long terme (via OTA)
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                          Maintenir un calendrier indicatif publié
                        </li>
                      </ul>
                    </div>

                    <div className="bg-green-50/50 rounded-xl p-4 border border-green-200">
                      <h3 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        Syndication Domestique
                      </h3>
                      <p className="text-green-800 text-sm leading-relaxed">
                        Procédure permettant à l&apos;État de placer une émission auprès d&apos;un groupe de banques/SVT 
                        constituant un syndicat dirigé par un chef de file, sous le contrôle de la BEAC.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Processus de souscription */}
              <section className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
                <div className="flex items-center gap-3 mb-6">
                  <Users className="w-6 h-6 text-blue-600" />
                  <h2 className="text-2xl font-bold text-slate-900">Comment Souscrire</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-4 text-lg">Étapes Pratiques</h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-blue-600 font-bold text-sm">1</span>
                        </div>
                        <div>
                          <div className="font-medium text-slate-900">Choisir un SVT agréé</div>
                          <div className="text-sm text-slate-600">Banque ou établissement financier</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-blue-600 font-bold text-sm">2</span>
                        </div>
                        <div>
                          <div className="font-medium text-slate-900">Ouvrir un compte-titres</div>
                          <div className="text-sm text-slate-600">Chez le SVT sélectionné</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-blue-600 font-bold text-sm">3</span>
                        </div>
                        <div>
                          <div className="font-medium text-slate-900">Transmettre l&apos;ordre</div>
                          <div className="text-sm text-slate-600">Avant la date limite</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-blue-600 font-bold text-sm">4</span>
                        </div>
                        <div>
                          <div className="font-medium text-slate-900">Règlement à J+2</div>
                          <div className="text-sm text-slate-600">Modalité usuelle</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900 mb-4 text-lg">Conseils aux Investisseurs</h3>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 p-3 bg-amber-50/50 rounded-lg border border-amber-200">
                        <div className="w-5 h-5 bg-amber-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-amber-600 text-xs">💡</span>
                        </div>
                        <div className="text-sm text-amber-800">
                          Vérifiez les annonces officielles publiées avant chaque adjudication
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-green-50/50 rounded-lg border border-green-200">
                        <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-green-600 text-xs">🔍</span>
                        </div>
                        <div className="text-sm text-green-800">
                          Comparez les offres de plusieurs SVT (frais, service)
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-blue-50/50 rounded-lg border border-blue-200">
                        <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-blue-600 text-xs">📊</span>
                        </div>
                        <div className="text-sm text-blue-800">
                          Pour des montants importants, renseignez-vous sur les opérations par syndication
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* FAQ */}
              <section className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
                <div className="flex items-center gap-3 mb-6">
                  <HelpCircle className="w-6 h-6 text-blue-600" />
                  <h2 className="text-2xl font-bold text-slate-900">Questions Fréquentes</h2>
                </div>

                <div className="space-y-6">
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h3 className="font-semibold text-slate-900 mb-2">Qu&apos;est-ce qu&apos;une « syndication domestique » ?</h3>
                    <p className="text-slate-700">
                      C&apos;est une émission placée auprès d&apos;un syndicat de banques/SVT nationaux, dirigé par un chef de file. 
                      Ce mécanisme permet d&apos;assurer le placement d&apos;une importante émission et de bénéficier d&apos;une distribution 
                      organisée par des intermédiaires locaux, sous le contrôle de la BEAC.
                    </p>
                  </div>

                  <div className="border-l-4 border-green-500 pl-4">
                    <h3 className="font-semibold text-slate-900 mb-2">Les BTA sont-ils précomptés ?</h3>
                    <p className="text-slate-700">
                      Oui — classiquement les BTA sont vendus au prix net (intérêts précomptés) ; 
                      l&apos;investisseur paie le prix net et reçoit la valeur nominale à l&apos;échéance.
                    </p>
                  </div>

                  <div className="border-l-4 border-purple-500 pl-4">
                    <h3 className="font-semibold text-slate-900 mb-2">Où télécharger les communiqués et historiques ?</h3>
                    <p className="text-slate-700">
                      Les communiqués d&apos;annonce et les résultats sont publiés par la DGT. 
                      Dans cette page nous fournissons les fichiers disponibles pour téléchargement direct.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Sidebar - Documents */}
            <aside className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
                <div className="flex items-center gap-3 mb-6">
                  <Download className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-bold text-slate-900">Documents Officiels</h3>
                </div>
                
                <div className="space-y-4">
                  {docs.length === 0 ? (
                    <div className="text-center py-8 text-slate-500">
                      <FileText className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                      <p>Aucun document disponible</p>
                    </div>
                  ) : (
                    docs.map((doc) => (
                      <DocumentCard key={doc.url} document={doc} />
                    ))
                  )}
                </div>
              </div>

              {/* Aide et contact */}
              <div className="bg-linear-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
                <h3 className="font-semibold text-blue-900 mb-3 text-lg">Besoin d&apos;Aide ?</h3>
                <p className="text-blue-800 text-sm mb-4 leading-relaxed">
                  Contactez la Direction Générale du Trésor ou l&apos;un des SVT listés sur notre site pour obtenir des conseils personnalisés.
                </p>
                <Link 
                  href="/contact" 
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  <Users className="w-4 h-4" />
                  Nous Contacter
                </Link>
              </div>

              {/* Information importante */}
              <div className="bg-amber-50/50 border border-amber-200 rounded-2xl p-6">
                <h3 className="font-semibold text-amber-900 mb-3">Information Importante</h3>
                <p className="text-amber-800 text-sm leading-relaxed">
                  Les investissements dans les titres publics comportent des risques. 
                  Il est recommandé de consulter un conseiller financier avant toute décision d&apos;investissement.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </>
  );
};

export default DevenirInvestisseurPage;

export const getStaticProps: GetStaticProps<Props> = async () => {
  const fs = await import("fs");
  const path = await import("path");
  const XLSX = await import("xlsx");

  const docsDir = path.join(process.cwd(), "public", "documents");
  let docs: DocItem[] = [];

  try {
    if (fs.existsSync(docsDir)) {
      const files = fs.readdirSync(docsDir) as string[];
      docs = files
        .filter((f: string) => !f.startsWith("."))
        .map((f: string) => {
          const ext = path.extname(f).toLowerCase().replace(".", "");
          const publicUrl = path.posix.join("/documents", f);
          return { name: f, url: publicUrl, ext, excelPreview: null as null | DocItem["excelPreview"] };
        });

      for (const d of docs) {
        if (d.ext === "xlsx" || d.ext === "xls") {
          try {
            const full = path.join(docsDir, d.name);
            const wb = XLSX.readFile(full, { cellDates: false });
            const sheetName = wb.SheetNames[0];
            const ws = wb.Sheets[sheetName];
            const json = XLSX.utils.sheet_to_json(ws, { defval: "" }) as Array<Record<string, unknown>>;
            const headers = json.length > 0 ? Object.keys(json[0]) : [];
            d.excelPreview = { sheetName, headers, rows: json.slice(0, 200) };
          } catch (err) {
            console.warn("Failed to parse excel preview for", d.name, err);
            d.excelPreview = null;
          }
        }
      }
    } else {
      docs = [];
    }
  } catch (e) {
    console.error("Erreur lecture documents:", e);
    docs = [];
  }

  return {
    props: { docs },
    revalidate: 60 * 60 * 24,
  };
};
