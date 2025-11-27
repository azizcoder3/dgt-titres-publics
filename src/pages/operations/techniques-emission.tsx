// src/pages/opérations/techniques-emission.tsx
import fs from "fs";
import path from "path";
import * as XLSX from "xlsx";
import { GetStaticProps } from "next";
import Head from "next/head";
import React, { useMemo, useState } from "react";
import { TrendingUp, Shield, Calendar, FileText, Users } from "lucide-react";
type DocumentFile = {
  name: string;
  url: string;
  ext: string;
};

type ExcelPreview = {
  file: string;
  rows: Record<string, unknown>[];
};

export const getStaticProps: GetStaticProps<{
  documents: DocumentFile[];
  excelPreviews: ExcelPreview[];
}> = async () => {
  const docsDir = path.join(process.cwd(), "public", "documents");
  const documents: DocumentFile[] = [];
  const excelPreviews: ExcelPreview[] = [];

  if (fs.existsSync(docsDir)) {
    const files = fs.readdirSync(docsDir);
    for (const f of files) {
      const ext = path.extname(f).toLowerCase();
      const url = `/documents/${encodeURIComponent(f)}`;
      documents.push({ name: f, url, ext });

      if (ext === ".xlsx" || ext === ".xls" || ext === ".csv") {
        try {
          const fullPath = path.join(docsDir, f);
          const wb = XLSX.readFile(fullPath, { cellDates: true });
          const firstSheet = wb.SheetNames[0];
          const sheet = wb.Sheets[firstSheet];
          const rows = XLSX.utils.sheet_to_json(sheet, { defval: "" }).slice(0, 50);
          excelPreviews.push({ file: f, rows: rows as Record<string, unknown>[] });
        } catch (err) {
          console.warn("Failed to parse excel for preview:", f, err);
        }
      }
    }
  }

  return {
    props: {
      documents,
      excelPreviews,
    },
    revalidate: 60 * 60 * 6,
  };
};

const ProcessSteps = () => {
  const steps = [
    {
      num: 1,
      title: "Contactez votre gestionnaire de compte",
      desc: "Vous devez disposer d'un compte-titres dans une des institutions financières agréées (SVT). Votre banque pourra dès lors intervenir sur le marché en votre nom.",
      icon: Users,
    },
    {
      num: 2,
      title: "Suivez le calendrier",
      desc: "Le calendrier d'émission est publié sur une base trimestrielle. Consultez-le régulièrement afin de ne manquer aucune opportunité d'investissement.",
      icon: Calendar,
    },
    {
      num: 3,
      title: "Consultez l'avis d'appel d'offres",
      desc: "À la suite du calendrier, les avis d'appels d'offres précisent les caractéristiques de chaque émission. Vous pouvez alors donner vos instructions à votre gestionnaire.",
      icon: FileText,
    },
    {
      num: 4,
      title: "Découvrez les résultats",
      desc: "Les résultats des émissions sont publiés 24 heures au plus tard. Les résultats sont disponibles sur notre site, vous pourrez ainsi connaître votre rendement.",
      icon: TrendingUp,
    },
    {
      num: 5,
      title: "Profitez de votre investissement",
      desc: "Les modalités de remboursement du titre sont indiquées sur l'avis d'appel d'offres publié en amont.",
      icon: Shield,
    },
  ];

  return (
    <section className="bg-linear-to-r from-green-600 to-green-800 py-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Souscrivez en 5 Étapes Simples</h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Un processus clair et transparent pour investir en toute confiance dans les titres publics
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step) => {
            const IconComponent = step.icon;
            return (
              <div key={step.num} className="group">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 h-full group-hover:scale-105">
                  <div className="text-center mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-white/30 transition-colors">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-white text-2xl font-extrabold mb-2">{step.num}</div>
                    <h3 className="text-white font-bold text-lg mb-3 leading-tight">{step.title}</h3>
                  </div>
                  <p className="text-blue-100 text-sm leading-relaxed text-center">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default function EmissionPage({
  documents,
  excelPreviews,
}: {
  documents: DocumentFile[];
  excelPreviews: ExcelPreview[];
}) {
  const [activeTab, setActiveTab] = useState<"strategie" | "techniques" | "downloads">("strategie");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDocs = useMemo(() => {
    if (!searchQuery) return documents;
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return documents.filter((doc) => doc.name.toLowerCase().includes(normalizedQuery));
  }, [searchQuery, documents]);

  return (
    <>
      <Head>
        <title>Stratégie & Techniques d&apos;émission — DGT / République du Congo</title>
        <meta name="description" content="Stratégie d'émission et techniques d'adjudication (BTA, OTA, syndication) pour la République du Congo / CEMAC." />
      </Head>

      <div className="min-h-screen bg-linear-to-br from-white to-blue-50/80">
        {/* Header conservé avec image de fond */}
        <header
          className="relative bg-cover bg-center"
          style={{
            backgroundImage: `url('/images/hero/strategie-emission-bg.jpg')`,
          }}
        >
          <div className="absolute inset-0 bg-slate-900/60" />
          <div className="relative container mx-auto px-6 py-12">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-white/90 text-sm font-medium">Opérations & Émissions</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Stratégie & Techniques <br />d&apos;émission
              </h1>
              <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
                Vue d&apos;ensemble stratégique et modalités opérationnelles des émissions de titres publics 
                (BTA, OTA) — République du Congo / zone CEMAC.
              </p>
            </div>
          </div>
        </header>

        {/* Navigation modernisée */}
        <nav className="sticky top-0 z-10 bg-white/90 backdrop-blur-lg border-b border-slate-200 shadow-sm">
          <div className="container mx-auto px-6">
            <div className="flex space-x-2 py-4">
              {([
                { id: "strategie", label: "Stratégie d'émission" },
                { id: "techniques", label: "Techniques d'adjudication" },
                { id: "downloads", label: "Documents & Fichiers" }
              ] as const).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-linear-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/20"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white hover:shadow-md border border-transparent"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <main >
          <div className="container mx-auto px-6 py-16">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Content principal */}
              <div className="flex-1">
                {activeTab === "strategie" && (
                  <div className="space-y-8">
                    <section className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
                      <div className="mb-8">
                        <h2 className="text-3xl font-bold text-slate-900 mb-3">
                          Stratégie d&apos;émission
                        </h2>
                        <div className="w-20 h-1 bg-linear-to-r from-green-500 to-blue-500 rounded-full" />
                      </div>

                      <p className="text-lg text-slate-700 leading-relaxed mb-8">
                        La stratégie d&apos;émission vise à financer les besoins de l&apos;État tout en maintenant 
                        la soutenabilité de la dette, en gérant le profil d&apos;échéance, en développant une courbe 
                        de taux domestique et en favorisant la liquidité du marché.
                      </p>

                      <div className="grid lg:grid-cols-2 gap-8 mb-8">
                        <div className="space-y-6">
                          <div className="p-6 bg-linear-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-100">
                            <div className="flex items-center gap-3 mb-4">
                              <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                              </div>
                              <h3 className="text-xl font-semibold text-slate-900">Objectifs principaux</h3>
                            </div>
                            <ul className="space-y-3 text-slate-700">
                              {[
                                "Assurer le financement à coût contrôlé",
                                "Gérer le profil d'échéance et le risque de refinancement",
                                "Créer des titres benchmark pour améliorer la liquidité",
                                "Maintenir transparence et prévisibilité par calendrier"
                              ].map((item, index) => (
                                <li key={index} className="flex items-start gap-3">
                                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="space-y-6">
                          <div className="p-6 bg-linear-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100">
                            <div className="flex items-center gap-3 mb-4">
                              <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                              </div>
                              <h3 className="text-xl font-semibold text-slate-900">Instruments & méthodes</h3>
                            </div>
                            <div className="space-y-4">
                              {[
                                { title: "BTA", desc: "Bons du Trésor Assimilables (court terme, intérêts précomptés)" },
                                { title: "OTA", desc: "Obligations du Trésor Assimilables (moyen/long terme, coupons)" },
                                { title: "Syndication", desc: "Méthode de placement via syndicat bancaire" }
                              ].map((item, index) => (
                                <div key={index} className="border-l-4 border-blue-400 pl-4 py-1">
                                  <h4 className="font-semibold text-slate-800">{item.title}</h4>
                                  <p className="text-sm text-slate-600 mt-1">{item.desc}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-linear-to-r from-slate-900 to-blue-900 rounded-2xl p-6 text-white">
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-blue-500 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <p className="text-sm opacity-90">
                            <strong>Note :</strong> La stratégie suit les bonnes pratiques internationales (MTDS, IMF) 
                            et s&apos;appuie sur la coordination DGT / BEAC.
                          </p>
                        </div>
                      </div>
                    </section>

                    <div className="grid md:grid-cols-2 gap-8">
                      <section className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300">
                        <h3 className="text-xl font-semibold text-slate-900 mb-4">Gouvernance & transparence</h3>
                        <p className="text-slate-700 leading-relaxed">
                          La DGT coordonne la publication des annonces, résultats et calendriers avec la BEAC 
                          et les Spécialistes en Valeurs du Trésor (SVT).
                        </p>
                      </section>

                      <section className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300">
                        <h3 className="text-xl font-semibold text-slate-900 mb-4">Calendrier indicatif</h3>
                        <p className="text-slate-700 leading-relaxed">
                          Le calendrier est publié trimestriellement avec les instruments, dates d&apos;annonce, 
                          adjudications et montants indicatifs.
                        </p>
                      </section>
                    </div>
                  </div>
                )}

                {activeTab === "techniques" && (
                  <section className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
                    <div className="max-w-4xl">
                      <div className="mb-8">
                        <h2 className="text-3xl font-bold text-slate-900 mb-3">Techniques d&apos;émission</h2>
                        <div className="w-20 h-1 bg-linear-to-r from-blue-500 to-purple-500 rounded-full" />
                      </div>
                      
                      <div className="space-y-8">
                        <div>
                          <h3 className="text-2xl font-semibold text-slate-800 mb-4">Adjudication au prix demandé</h3>
                          <p className="text-lg text-slate-700 leading-relaxed mb-6">
                            Les adjudications sont menées de manière compétitive : les offres favorables sont servies 
                            jusqu&apos;à épuisement du montant. Les résultats sont publiés immédiatement.
                          </p>

                          <div className="grid md:grid-cols-2 gap-6 mb-8">
                            <div className="bg-linear-to-br from-slate-50 to-blue-50 rounded-2xl p-6 border border-slate-200">
                              <h4 className="font-semibold text-slate-800 mb-4">Modalités pratiques</h4>
                              <ul className="space-y-3 text-slate-700">
                                {[
                                  "Annonce publique avant l'adjudication",
                                  "Réception des offres via les SVT",
                                  "Règlement standard à J+1 ou J+2",
                                  "Possibilité de réouverture de ligne fongible"
                                ].map((item, index) => (
                                  <li key={index} className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="bg-linear-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
                              <h4 className="font-semibold text-slate-800 mb-4">Syndication domestique</h4>
                              <p className="text-slate-700">
                                Procédure par laquelle l&apos;État mandate un syndicat de banques pour distribuer 
                                une émission importante — utile pour créer des benchmarks longues maturités.
                              </p>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xl font-semibold text-slate-800 mb-6">Tableau récapitulatif</h4>
                          <div className="overflow-hidden rounded-2xl shadow-lg border border-slate-200">
                            <table className="w-full text-sm">
                              <thead className="bg-linear-to-r from-slate-900 to-blue-900 text-white">
                                <tr>
                                  {["Type", "Périodicité", "Prix", "Règlement"].map((header) => (
                                    <th key={header} className="px-6 py-4 text-left font-semibold">
                                      {header}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200">
                                {[
                                  {
                                    type: "BTA (court terme)",
                                    periodicite: "Hebdomadaire / selon calendrier",
                                    prix: "Taux précompté",
                                    reglement: "J+1 / J+2"
                                  },
                                  {
                                    type: "OTA (moyen / long)",
                                    periodicite: "Trimestriel / selon calendrier",
                                    prix: "Prix % du nominal",
                                    reglement: "J+1 / J+2"
                                  }
                                ].map((row, index) => (
                                  <tr key={index} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-900">{row.type}</td>
                                    <td className="px-6 py-4 text-slate-700">{row.periodicite}</td>
                                    <td className="px-6 py-4 text-slate-700">{row.prix}</td>
                                    <td className="px-6 py-4 text-slate-700">{row.reglement}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                )}

                {activeTab === "downloads" && (
                  <div className="space-y-8">
                    <section className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
                      <div className="mb-8">
                        <h2 className="text-3xl font-bold text-slate-900 mb-3">Documents & Fichiers</h2>
                        <div className="w-20 h-1 bg-linear-to-r from-purple-500 to-pink-500 rounded-full" />
                      </div>
                      <p className="text-slate-600 mb-8">Accédez à tous les documents et fichiers Excel disponibles</p>

                      <div className="relative mb-8">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                        </div>
                        <input
                          type="search"
                          placeholder="Rechercher un document..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        />
                      </div>

                      <div className="grid gap-4">
                        {filteredDocs.length === 0 ? (
                          <div className="text-center py-12">
                            <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <p className="text-slate-500 text-lg">Aucun document trouvé</p>
                          </div>
                        ) : (
                          filteredDocs.map((doc) => (
                            <div key={doc.url} className="flex items-center justify-between p-6 border border-slate-200 rounded-xl hover:shadow-lg transition-all duration-300 bg-white">
                              <div className="flex items-center gap-4">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                                  doc.ext === '.pdf' ? 'bg-red-100 text-red-600' : 
                                  doc.ext === '.xlsx' ? 'bg-green-100 text-green-600' : 
                                  'bg-blue-100 text-blue-600'
                                }`}>
                                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                  </svg>
                                </div>
                                <div>
                                  <h3 className="font-semibold text-slate-900 text-lg">{doc.name}</h3>
                                  <p className="text-sm text-slate-500">{doc.ext.toUpperCase()}</p>
                                </div>
                              </div>
                              <a
                                href={doc.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-5 py-2.5 bg-linear-to-r from-slate-900 to-slate-700 text-white rounded-xl hover:from-slate-800 hover:to-slate-600 transition-all duration-200 shadow-md hover:shadow-lg"
                              >
                                Télécharger
                              </a>
                            </div>
                          ))
                        )}
                      </div>
                    </section>

                    {excelPreviews.length > 0 && (
                      <section className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
                        <h3 className="text-2xl font-bold text-slate-900 mb-6">Aperçus Excel</h3>
                        <div className="space-y-6">
                          {excelPreviews.map((preview) => (
                            <div key={preview.file} className="border border-slate-200 rounded-2xl overflow-hidden shadow-lg">
                              <div className="bg-linear-to-r from-slate-900 to-blue-900 px-6 py-4">
                                <h4 className="font-semibold text-white text-lg">{preview.file}</h4>
                              </div>
                              <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                  <thead className="bg-slate-50">
                                    <tr>
                                      {Object.keys(preview.rows[0] || {}).slice(0, 6).map((key) => (
                                        <th key={key} className="px-4 py-3 text-left font-semibold text-slate-700 border-b">
                                          {key}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {preview.rows.slice(0, 6).map((row, index) => (
                                      <tr key={index} className="hover:bg-slate-50 transition-colors">
                                        {Object.keys(preview.rows[0] || {}).slice(0, 6).map((key) => (
                                          <td key={key} className="px-4 py-3 text-slate-600 border-b">
                                            {String(row[key] ?? "").slice(0, 80)}
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}
                  </div>
                )}
              </div>


              {/* Sidebar modernisée */}
              <aside className="lg:w-80 space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
                  <h4 className="font-semibold text-slate-900 text-lg mb-4">FAQ rapide</h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-50 rounded-xl">
                      <h5 className="font-semibold text-slate-800 mb-2">Syndication domestique</h5>
                      <p className="text-sm text-slate-600">
                        Méthode de placement via un syndicat bancaire — procédure utilisée pour les grosses émissions.
                      </p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-xl">
                      <h5 className="font-semibold text-slate-800 mb-2">Pourquoi un calendrier ?</h5>
                      <p className="text-sm text-slate-600">
                        La prévisibilité réduit l&apos;incertitude, augmente la participation et facilite la gestion des échéances.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-linear-to-r from-slate-900 to-blue-900 rounded-2xl p-6 text-white">
                  <h4 className="font-semibold text-lg mb-4">Liens utiles</h4>
                  <div className="space-y-3">
                    {[
                      { name: "BEAC", url: "https://www.beac.int" },
                      { name: "CEMAC", url: "https://www.cemac.int" },
                      { name: "Documents", url: "/documents" }
                    ].map((link) => (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                      >
                        <div className="w-2 h-2 bg-green-400 rounded-full" />
                        <span className="font-medium">{link.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
          <ProcessSteps />
        </main>
      </div>
    </>
  );
}