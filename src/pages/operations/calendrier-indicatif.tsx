// src/pages/operations/calendrier-indicatif.tsx

import React, { useState, useMemo } from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import * as XLSX from "xlsx";
import { supabase } from "@/lib/supabase";
import { CalendrierRow } from "@/lib/supabaseTypes";

// --- BACKEND ---
export async function getServerSideProps() {
  const { data, error } = await supabase
    .from("calendrier_indicatif")
    .select("*")
    .order("annee", { ascending: false })
    .order("id", { ascending: true });

  if (error) {
    console.error(error);
    return { props: { initialData: [] } };
  }

  return { props: { initialData: data } };
}

// --- UTILS ---
const formatNumber = (n?: number | string | null) =>
  typeof n === "number" ? n.toLocaleString("fr-FR") : n || "-";
const formatDate = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString("fr-FR") : "-";

const parseAmount = (amountStr: string | null) => {
  if (!amountStr) return 0;
  const numbers = amountStr.replace(/\s/g, "").match(/\d+/g);
  if (numbers && numbers.length > 0) {
    return parseInt(numbers[numbers.length - 1], 10);
  }
  return 0;
};

const BadgeSyndication = ({ text = "SYNDICATION" }: { text?: string }) => (
  <span className="inline-flex items-center px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded bg-amber-100 text-amber-800 border border-amber-200 ml-2">
    {text}
  </span>
);

// --- COMPOSANT PRINCIPAL ---
const CalendrierIndicatifPage = ({ initialData }: { initialData: CalendrierRow[] }) => {
  const [activeTab, setActiveTab] = useState<"annuel" | "trimestriel" | "mensuel">("trimestriel");

  const availableYears = useMemo(
    () => Array.from(new Set(initialData.map((d) => d.annee))).sort((a, b) => b - a),
    [initialData]
  );
  const [selectedYear, setSelectedYear] = useState<number>(availableYears[0] || new Date().getFullYear());

  const trimestreOptions = [
    "1er trimestre",
    "2ème trimestre",
    "3ème trimestre",
    "4ème trimestre",
  ];
  const moisOptions = [
    "Janvier",
    "Février",
    "Mars",
    "Avril",
    "Mai",
    "Juin",
    "Juillet",
    "Août",
    "Septembre",
    "Octobre",
    "Novembre",
    "Décembre",
  ];

  const [selectedTrimestre, setSelectedTrimestre] = useState<string>("1er trimestre");
  const [selectedMois, setSelectedMois] = useState<string>("Janvier");

  // Filtrage global
  const filteredData = useMemo(() => {
    return initialData.filter((d) => d.annee === selectedYear && d.type === activeTab);
  }, [initialData, selectedYear, activeTab]);

  // URL PDF courant selon filtre
  const currentPdfUrl = useMemo(() => {
    let relevantData = filteredData;
    if (activeTab === "trimestriel") relevantData = filteredData.filter((d) => d.periode === selectedTrimestre);
    if (activeTab === "mensuel") relevantData = filteredData.filter((d) => d.periode === selectedMois);

    const itemWithFile = relevantData.find((d) => d.file_url);
    return itemWithFile?.file_url;
  }, [filteredData, activeTab, selectedTrimestre, selectedMois]);

  const mensuelRows = filteredData.filter((d) => d.periode === selectedMois);
  const annuelRows = useMemo(() => {
    return [...filteredData].sort((a, b) => {
      const isTotalA = a.instrument?.toUpperCase().includes("TOTAL");
      const isTotalB = b.instrument?.toUpperCase().includes("TOTAL");
      if (isTotalA && !isTotalB) return 1;
      if (!isTotalA && isTotalB) return -1;
      return 0;
    });
  }, [filteredData]);

  const { trimestrielRows, totalTrimestre } = useMemo(() => {
    const rows = filteredData.filter((d) => d.periode === selectedTrimestre);
    let total = 0;
    rows.forEach((r) => {
      total += parseAmount(r.montant || null);
    });
    return { trimestrielRows: rows, totalTrimestre: total };
  }, [filteredData, selectedTrimestre]);

  const getRowSpan = (rows: CalendrierRow[], currentIndex: number) => {
    const currentMois = rows[currentIndex].mois_label;
    if (currentIndex > 0 && rows[currentIndex - 1].mois_label === currentMois) return 0;
    let count = 1;
    for (let i = currentIndex + 1; i < rows.length; i++) {
      if (rows[i].mois_label === currentMois) count++;
      else break;
    }
    return count;
  };

  const exportToExcel = () => {
    const dataToExport =
      activeTab === "annuel"
        ? annuelRows
        : activeTab === "trimestriel"
        ? trimestrielRows
        : mensuelRows;
    const ws = XLSX.utils.json_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, `Calendrier_${activeTab}_${selectedYear}`);
    XLSX.writeFile(wb, `Calendrier_${activeTab}_${selectedYear}.xlsx`);
  };

  const openPdf = () => {
    if (currentPdfUrl) {
      window.open(currentPdfUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <>
      <Head>
        <title>Calendrier Indicatif — République du Congo</title>
      </Head>

      <div className="min-h-screen bg-linear-to-br from-white to-blue-50/80">
        <header className="relative bg-slate-900">
          <Image
            src="/images/hero/calendrier-emissions-bg.png"
            alt="Calendrier indicatif"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="relative container mx-auto px-6 lg:px-40 py-20">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-white/90 text-sm font-medium">Planification & Prévisions</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">Calendrier Indicatif</h1>
              <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
                Consultez les prévisions d&apos;émissions (BTA & OTA) pour l&apos;année {selectedYear}.
              </p>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-6 py-12 max-w-7xl">
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 mb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 border border-white/20 shadow-lg overflow-x-auto">
              <div className="flex gap-1 min-w-max">
                {(["annuel", "trimestriel", "mensuel"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveTab(t)}
                    className={`px-6 py-3 text-sm font-semibold rounded-xl transition-all duration-200 ${
                      activeTab === t
                        ? "bg-linear-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/20"
                        : "text-slate-700 hover:text-slate-900 hover:bg-white/50"
                    }`}
                  >
                    {t === "annuel" ? "Annuel" : t === "trimestriel" ? "Trimestriel" : "Mensuel"}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center flex-wrap">
              <div className="relative">
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(Number(e.target.value))}
                  className="appearance-none bg-white border border-slate-300 rounded-xl pl-4 pr-10 py-3 cursor-pointer text-slate-900 font-bold"
                >
                  {availableYears.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">▼</div>
              </div>

              {activeTab === "trimestriel" && (
                <div className="relative">
                  <select
                    value={selectedTrimestre}
                    onChange={(e) => setSelectedTrimestre(e.target.value)}
                    className="appearance-none bg-white border border-slate-300 rounded-xl pl-4 pr-10 py-3 cursor-pointer text-slate-600"
                  >
                    {trimestreOptions.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">▼</div>
                </div>
              )}

              {activeTab === "mensuel" && (
                <div className="relative">
                  <select
                    value={selectedMois}
                    onChange={(e) => setSelectedMois(e.target.value)}
                    className="appearance-none bg-white border border-slate-300 rounded-xl pl-4 pr-10 py-3 cursor-pointer text-slate-600"
                  >
                    {moisOptions.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">▼</div>
                </div>
              )}

              <div className="flex items-center gap-3 ml-auto sm:ml-0">
                {currentPdfUrl && (
                  <button
                    onClick={openPdf}
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl transition-colors font-medium shadow-sm"
                    title="Ouvrir le document officiel"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                      />
                    </svg>
                    PDF Officiel
                  </button>
                )}

                <button
                  onClick={exportToExcel}
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl transition-colors font-medium shadow-sm"
                >
                  Export Excel
                </button>
                <Link
                  href="/operations"
                  className="inline-flex items-center gap-2 border border-slate-300 text-slate-700 px-4 py-2 rounded-xl hover:bg-white transition-colors font-medium"
                >
                  Retour
                </Link>
              </div>
            </div>
          </div>

          <section className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 mb-8">
            <p className="text-slate-700 leading-relaxed">
              Ce calendrier présente les opérations prévues (adjudications ou syndication domestique) par mois/trimestre/année.
              Les montants sont exprimés en <strong className="text-slate-900">millions de FCFA</strong> lorsque précisés.
            </p>
          </section>

          {activeTab === "annuel" && (
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1200px] text-sm">
                  <thead>
                    <tr className="bg-linear-to-r from-slate-900 to-blue-900 text-white">
                      <th className="px-4 py-4 text-left">Instrument</th>
                      {["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"].map((m) => (
                        <th key={m} className="px-2 py-4 text-center">
                          {m}
                        </th>
                      ))}
                      <th className="px-4 py-4 text-center font-bold bg-blue-900/50">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {annuelRows.length === 0 ? (
                      <tr>
                        <td colSpan={14} className="p-8 text-center text-slate-500">
                          Aucune donnée annuelle pour {selectedYear}
                        </td>
                      </tr>
                    ) : (
                      annuelRows.map((r, i) => (
                        <tr
                          key={i}
                          className={`hover:bg-slate-50/80 transition-colors ${
                            r.instrument?.toUpperCase().includes("TOTAL")
                              ? "bg-blue-50 font-bold border-t-2 border-blue-100"
                              : ""
                          }`}
                        >
                          <td className="px-6 py-4 border-r border-slate-200 font-medium text-slate-900">{r.instrument}</td>
                          <td className="px-2 py-3 text-center text-slate-600 border-r border-slate-200">{formatNumber(r.janv)}</td>
                          <td className="px-2 py-3 text-center text-slate-600 border-r border-slate-200">{formatNumber(r.fevr)}</td>
                          <td className="px-2 py-3 text-center text-slate-600 border-r border-slate-200">{formatNumber(r.mars)}</td>
                          <td className="px-2 py-3 text-center text-slate-600 border-r border-slate-200">{formatNumber(r.avr)}</td>
                          <td className="px-2 py-3 text-center text-slate-600 border-r border-slate-200">{formatNumber(r.mai)}</td>
                          <td className="px-2 py-3 text-center text-slate-600 border-r border-slate-200">{formatNumber(r.juin)}</td>
                          <td className="px-2 py-3 text-center text-slate-600 border-r border-slate-200">{formatNumber(r.juil)}</td>
                          <td className="px-2 py-3 text-center text-slate-600 border-r border-slate-200">{formatNumber(r.aout)}</td>
                          <td className="px-2 py-3 text-center text-slate-600 border-r border-slate-200">{formatNumber(r.sept)}</td>
                          <td className="px-2 py-3 text-center text-slate-600 border-r border-slate-200">{formatNumber(r.oct)}</td>
                          <td className="px-2 py-3 text-center text-slate-600 border-r border-slate-200">{formatNumber(r.nov)}</td>
                          <td className="px-2 py-3 text-center text-slate-600 border-r border-slate-200">{formatNumber(r.dec)}</td>
                          <td className="px-4 py-3 text-center font-bold text-blue-700 bg-blue-50/30">{formatNumber(r.total_annuel)}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "trimestriel" && (
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1000px] text-sm">
                  <thead>
                    <tr className="bg-linear-to-r from-slate-900 to-green-900 text-white">
                      <th className="px-6 py-4 text-left font-semibold border-r border-white/20 w-32">MOIS</th>
                      <th className="px-6 py-4 text-left font-semibold border-r border-white/20">INSTRUMENT</th>
                      <th className="px-6 py-4 text-left font-semibold border-r border-white/20">MATURITÉ</th>
                      <th className="px-4 py-4 text-center font-semibold border-r border-white/20">DATE D&apos;ANNONCE</th>
                      <th className="px-4 py-4 text-center font-semibold border-r border-white/20">DATE D&apos;ADJUDICATION</th>
                      <th className="px-4 py-4 text-center font-semibold border-r border-white/20">DATE DE VALEUR</th>
                      <th className="px-4 py-4 text-center font-semibold border-r border-white/20">DATE D&apos;ÉCHÉANCE</th>
                      <th className="px-6 py-4 text-right font-semibold">MONTANT</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {trimestrielRows.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="p-8 text-center text-slate-500">
                          Aucune donnée pour {selectedTrimestre} {selectedYear}
                        </td>
                      </tr>
                    ) : (
                      <>
                        {trimestrielRows.map((r, i) => {
                          const rowspan = getRowSpan(trimestrielRows, i);
                          const showMonth = rowspan > 0;
                          return (
                            <tr key={i} className="hover:bg-slate-50">
                              {showMonth && (
                                <td rowSpan={rowspan} className="px-6 py-4 font-semibold text-slate-900 border-r border-slate-200 align-top">
                                  {r.mois_label}
                                </td>
                              )}
                              <td className="px-6 py-4 border-r border-slate-200">
                                <div className="font-semibold text-slate-800">{r.instrument}</div>
                                {r.instrument?.toUpperCase().includes("SYNDICATION") && (
                                  <div className="mt-1">
                                    <BadgeSyndication />
                                  </div>
                                )}
                              </td>
                              <td className="px-6 py-4 text-slate-700 border-r border-slate-200">{r.maturite}</td>
                              <td className="px-4 py-4 text-center text-slate-600 border-r border-slate-200">{formatDate(r.date_annonce)}</td>
                              <td className="px-4 py-4 text-center text-slate-600 border-r border-slate-200">{formatDate(r.date_adjudication)}</td>
                              <td className="px-4 py-4 text-center text-slate-600 border-r border-slate-200">{formatDate(r.date_valeur)}</td>
                              <td className="px-4 py-4 text-center text-slate-600 border-r border-slate-200">{formatDate(r.date_echeance)}</td>
                              <td className="px-6 py-4 text-right font-bold text-slate-900">{r.montant}</td>
                            </tr>
                          );
                        })}
                        <tr className="bg-blue-900 text-white font-bold">
                          <td colSpan={7} className="px-6 py-4 text-right border-r border-white/20">
                            Total {selectedTrimestre} {selectedYear}
                          </td>
                          <td className="px-6 py-4 text-right">{totalTrimestre.toLocaleString("fr-FR")}</td>
                        </tr>
                      </>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "mensuel" && (
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[800px] text-sm">
                  <thead>
                    <tr className="bg-linear-to-r from-slate-900 to-purple-900 text-white">
                      <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Période</th>
                      <th className="px-4 py-4 text-center font-semibold border-r border-white/20">Court Terme (Dates)</th>
                      <th className="px-4 py-4 text-center font-semibold border-r border-white/20">ONC (Dates)</th>
                      <th className="px-4 py-4 text-center font-semibold border-r border-white/20">Règlement (Dates)</th>
                      <th className="px-4 py-4 text-center font-semibold border-r border-white/20">Long Terme</th>
                      <th className="px-4 py-4 text-center font-semibold">Moyen Terme</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {mensuelRows.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-slate-500">
                          Aucune donnée pour {selectedMois} {selectedYear}
                        </td>
                      </tr>
                    ) : (
                      mensuelRows.map((r, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="px-6 py-4 font-semibold text-slate-900 border-r border-slate-200">{r.periode}</td>
                          <td className="px-4 py-4 text-center text-slate-700 border-r border-slate-200">{r.court_terme}</td>
                          <td className="px-4 py-4 text-center text-slate-700 border-r border-slate-200">{r.onc}</td>
                          <td className="px-4 py-4 text-center text-slate-700 border-r border-slate-200">{r.reglement}</td>
                          <td className="px-4 py-4 text-center text-slate-700 border-r border-slate-200">{r.long_terme}</td>
                          <td className="px-4 py-4 text-center text-slate-700">{r.moyen_terme}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <section className="mt-8 bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-500 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-slate-700 font-medium mb-3">
                  <strong>NB :</strong> Les montants indiqués sont exprimés en <strong className="text-slate-900">millions de FCFA</strong>.
                </p>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-1.5 shrink-0" />
                    <span>Le calendrier est indicatif et peut être modifié par la Direction Générale du Trésor.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-1.5 shrink-0" />
                    <span>
                      La mention <em>SYNDICATION DOMESTIQUE</em> indique la méthode d&apos;émission (par syndicat bancaire) — ce n&apos;est pas un instrument en soi.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default CalendrierIndicatifPage;