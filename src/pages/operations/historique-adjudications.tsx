// src/pages/operations/historique-adjudications.tsx
import fs from "fs";
import path from "path";
import Head from "next/head";
import React, { useState, useMemo } from "react";
import Image from "next/image";

type HistFile = {
  id: string;
  title: string;
  instrument: string; // "BTA" | "OTA" | "BTA / OTA"
  periodFrom: number;
  periodTo: number;
  asOfLabel?: string;
  datePublished?: string;
  url: string;
  filename?: string;
  isExternal?: boolean;
  description?: string;
};

export async function getStaticProps() {
  const dataPath = path.join(process.cwd(), "data", "historiqueFiles.json");
  let files: HistFile[] = [];
  try {
    const raw = fs.readFileSync(dataPath, "utf8");
    files = JSON.parse(raw) as HistFile[];
  } catch (e) {
    console.warn("⚠️ data/historiqueFiles.json introuvable ou invalide.", e);
  }

  return { props: { files } };
}

export default function HistoriqueAdjudicationsPage({ files }: { files?: HistFile[] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [instrumentFilter, setInstrumentFilter] = useState("Tous");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredFiles = useMemo(() => {
    const safeFiles = files ?? [];
    return safeFiles.filter((file) => {
      const matchesInstrument =
        instrumentFilter === "Tous" || file.instrument === instrumentFilter;
      const matchesSearch =
        file.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        file.description?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesInstrument && matchesSearch;
    });
  }, [files, searchTerm, instrumentFilter]);

  const totalPages = Math.ceil(filteredFiles.length / itemsPerPage);
  const paginatedFiles = filteredFiles.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <>
      <Head>
        <title>Historique des adjudications — République du Congo</title>
        <meta name="description" content="Archives téléchargeables des adjudications de BTA et OTA - République du Congo" />
      </Head>

      <div className="min-h-screen bg-linear-to-br from-white to-blue-50/80">
        {/* Header modernisé */}
        <header className="relative bg-slate-900">
          <Image
            src="/images/hero/historique-bg.jpg"
            alt="Historique des adjudications"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="relative container mx-auto px-40 py-20">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                <span className="text-white/90 text-sm font-medium">Archives & Documents</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                Historique des adjudications
              </h1>
              <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
                Archives téléchargeables (BTA & OTA). Utilisez la recherche et les filtres 
                pour retrouver rapidement un document.
              </p>
            </div>
          </div>
        </header>

        {/* Contenu principal */}
        <main className="container mx-auto px-6 py-12 max-w-7xl">
          {/* Section de filtres modernisée */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 mb-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div className="space-y-2">
                <h2 className="text-lg font-semibold text-slate-900">Filtrer les archives</h2>
                <p className="text-sm text-slate-600">
                  {filteredFiles.length} document{filteredFiles.length > 1 ? "s" : ""} trouvé{filteredFiles.length > 1 ? "s" : ""}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Rechercher par titre ou description..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl transition-all text-slate-600"
                  />
                </div>

                <div className="relative">
                  <select
                    value={instrumentFilter}
                    onChange={(e) => {
                      setInstrumentFilter(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="appearance-none bg-white border border-slate-300 rounded-xl pl-4 pr-10 py-3 transition-all cursor-pointer text-slate-600"
                  >
                    <option value="Tous">Tous les instruments</option>
                    <option value="BTA">BTA</option>
                    <option value="OTA">OTA</option>
                    <option value="Emprunt Obligataire">Emprunt Obligataire</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Liste des documents modernisée */}
          <section className="space-y-4">
            {paginatedFiles.length === 0 ? (
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 text-center shadow-lg border border-white/20">
                <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="text-lg font-semibold text-slate-600 mb-2">Aucun document trouvé</h3>
                <p className="text-slate-500">Aucun fichier ne correspond à vos critères de recherche.</p>
              </div>
            ) : (
              paginatedFiles.map((file) => (
                <article
                  key={file.id}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                        <h3 className="text-xl font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {file.title}
                        </h3>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            {file.instrument}
                          </span>
                          <span className="text-sm text-slate-500 font-medium">
                            {file.asOfLabel ?? `${file.periodFrom}-${file.periodTo}`}
                          </span>
                        </div>
                      </div>
                      
                      {file.description && (
                        <p className="text-slate-600 leading-relaxed mb-3">{file.description}</p>
                      )}
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                        {file.datePublished && (
                          <span className="flex items-center gap-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            Publié le {file.datePublished}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {file.isExternal ? (
                        <a
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-linear-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg font-medium"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          Ouvrir
                        </a>
                      ) : (
                        <a
                          href={file.url}
                          download={file.filename ?? ""}
                          className="inline-flex items-center gap-2 bg-linear-to-r from-green-600 to-green-700 text-white px-4 py-2 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-md hover:shadow-lg font-medium"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m4 8a9 9 0 110-18 9 9 0 010 18z" />
                          </svg>
                          Télécharger
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))
            )}
          </section>

          {/* Pagination modernisée */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 pt-8">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="inline-flex items-center gap-2 px-4 py-2 text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Précédent
              </button>

              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-slate-700">Page</span>
                <span className="px-3 py-1 bg-blue-600 text-white rounded-lg font-semibold">
                  {currentPage}
                </span>
                <span className="text-sm text-slate-600">sur {totalPages}</span>
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="inline-flex items-center gap-2 px-4 py-2 text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium"
              >
                Suivant
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </main>
      </div>
    </>
  );
}