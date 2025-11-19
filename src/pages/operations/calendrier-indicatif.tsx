// src/pages/operations/calendrier-indicatif.tsx
import React, { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { mockCalendrierIndicatif as importedMock } from "@/lib/mockData";
import * as XLSX from 'xlsx';

type TrimestrielRow = {
  mois: string;
  instrument: string;
  maturite: string;
  dateAnnonce: string;
  dateAdjudication: string;
  dateValeur: string;
  dateEcheance: string;
  montant: string | number;
  fileUrl?: string;
};

type AnnuelRow = {
  instrument: string;
  janv: number;
  fevr: number;
  mars: number;
  avr: number;
  mai: number;
  juin: number;
  juil: number;
  aout: number;
  sept: number;
  oct: number;
  nov: number;
  dec: number;
  total: number;
  note?: string;
};

type MensuelRow = {
  periode: string;
  courtTerme?: string;
  onc?: string;
  reglement?: string;
  longTerme?: string;
  moyenTerme?: string;
};

// fallback mock
const fallbackMock = {
  annuel: [] as AnnuelRow[],
  trimestriel: {
    "1er trimestre": [
      { mois: "JANVIER", instrument: "BTA", maturite: "13 SEMAINES", dateAnnonce: "27/12/2022", dateAdjudication: "03/01/2023", dateValeur: "05/01/2023", dateEcheance: "06/04/2023", montant: "35 000" },
      { mois: "JANVIER", instrument: "SYNDICATION DOMESTIQUE (OTA)", maturite: "3 ANS", dateAnnonce: "17/01/2023", dateAdjudication: "24/01/2023", dateValeur: "26/01/2023", dateEcheance: "26/01/2026", montant: "10 000 - 15 000" },
    ],
  } as Record<string, TrimestrielRow[]>,
  mensuel: {
    Janvier: [{ periode: "Janvier 2024", courtTerme: "6,13,20,27", onc: "7,14,21,28", reglement: "8,15,22,29", longTerme: "2", moyenTerme: "16" }],
  } as Record<string, MensuelRow[]>,
};

// type guard
function isIndicatifStructured(x: unknown): x is { annuel?: AnnuelRow[]; trimestriel: Record<string, TrimestrielRow[]>; mensuel?: Record<string, MensuelRow[]> } {
  if (typeof x !== "object" || x === null || Array.isArray(x)) return false;
  const obj = x as Record<string, unknown>;
  return "trimestriel" in obj && typeof obj["trimestriel"] === "object";
}

const mockCalendrierIndicatif = isIndicatifStructured(importedMock) ? importedMock : fallbackMock;

const formatNumber = (n: number | string) => (typeof n === "string" ? n : n.toLocaleString("fr-FR"));
const BadgeSyndication = ({ text = "SYNDICATION DOMESTIQUE" }: { text?: string }) => (
  <span className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-amber-100 text-amber-800 border border-amber-200">
    {text}
  </span>
);

const CalendrierIndicatifPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"annuel" | "trimestriel" | "mensuel">("trimestriel");
  const trimestreOptions = ["1er trimestre","2ème trimestre","3ème trimestre","4ème trimestre"];
  const moisOptions = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
  ];

  const [selectedTrimestre, setSelectedTrimestre] = useState<string>(() => (trimestreOptions.includes("1er trimestre") ? "1er trimestre" : Object.keys(mockCalendrierIndicatif.trimestriel)[0] ?? "1er trimestre"));
  const [selectedMois, setSelectedMois] = useState<string>(() => (moisOptions.length ? moisOptions[0] : "Janvier"));

  const trimestrielRows = mockCalendrierIndicatif.trimestriel[selectedTrimestre] ?? [];
  const annuelRows = mockCalendrierIndicatif.annuel ?? [];
  const mensuelRows = (mockCalendrierIndicatif.mensuel ?? {})[selectedMois] ?? [];

  const exportToExcel = (data: Array<AnnuelRow | TrimestrielRow | MensuelRow>, name = 'calendrier'): void => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, name);
    XLSX.writeFile(wb, `${name}.xlsx`);
  };

  return (
    <>
      <Head>
        <title>Calendrier Indicatif d&apos;adjudication — République du Congo</title>
        <meta name="description" content="Calendrier prévisionnel des émissions de BTA et OTA - République du Congo" />
      </Head>

      <div className="min-h-screen bg-linear-to-br from-white to-blue-50/80">
        {/* Header modernisé */}
        <header className="relative bg-slate-900">
          <Image
            src="/images/hero/calendrier-bg.jpg"
            alt="Calendrier indicatif des adjudications"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="relative container mx-auto px-40 py-20">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-white/90 text-sm font-medium">Planification & Prévisions</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                Calendrier indicatif d&apos;adjudication
              </h1>
              <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
                Calendrier prévisionnel des émissions (BTA & OTA) — République du Congo
              </p>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-6 py-12 max-w-7xl">
          {/* Navigation et contrôles modernisés */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 border border-white/20 shadow-lg">
              <div className="flex flex-wrap gap-1">
                {(["annuel","trimestriel","mensuel"] as const).map(t => (
                  <button
                    key={t}
                    onClick={() => setActiveTab(t)}
                    className={`px-6 py-3 text-sm font-semibold rounded-xl transition-all duration-200 ${
                      activeTab === t 
                        ? "bg-linear-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/20" 
                        : "text-slate-700 hover:text-slate-900 hover:bg-white/50"
                    }`}
                  >
                    {t === "annuel" ? "Calendrier Annuel" : t === "trimestriel" ? "Calendrier Trimestriel" : "Calendrier Mensuel"}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              {activeTab === "trimestriel" && (
                <div className="relative">
                  <select
                    value={selectedTrimestre}
                    onChange={(e) => setSelectedTrimestre(e.target.value)}
                    className="appearance-none bg-white border border-slate-300 rounded-xl pl-4 pr-10 py-3 transition-all cursor-pointer text-slate-600"
                  >
                    {trimestreOptions.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              )}

              {activeTab === "mensuel" && (
                <div className="relative">
                  <select
                    value={selectedMois}
                    onChange={(e) => setSelectedMois(e.target.value)}
                    className="appearance-none bg-white border border-slate-300 rounded-xl pl-4 pr-10 py-3 transition-all cursor-pointer text-slate-600"
                  >
                    {moisOptions.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3">
                <button
                  onClick={() => exportToExcel(activeTab === 'annuel' ? annuelRows : activeTab === 'trimestriel' ? trimestrielRows : mensuelRows)}
                  className="inline-flex items-center gap-2 bg-linear-to-r from-green-600 to-green-700 text-white px-4 py-2 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-md hover:shadow-lg font-medium"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m4 8a9 9 0 110-18 9 9 0 010 18z" />
                  </svg>
                  Exporter XLSX
                </button>
                <Link 
                  href="/operations" 
                  className="inline-flex items-center gap-2 border border-green-800 text-slate-700 px-4 py-2 rounded-xl hover:bg-white hover:shadow-md transition-all duration-200 font-medium"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Retour
                </Link>
              </div>
            </div>
          </div>

          {/* Introduction modernisée */}
          <section className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 mb-8">
            <p className="text-slate-700 leading-relaxed">
              Ce calendrier présente les opérations prévues (adjudications ou syndication domestique) par mois/trimestre/année.
              Les montants sont exprimés en <strong className="text-slate-900">millions de FCFA</strong> lorsque précisés.
            </p>
          </section>

          {/* Contenu principal */}
          <section>
            {activeTab === "annuel" && (
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[900px] text-sm">
                    <thead>
                      <tr className="bg-linear-to-r from-slate-900 to-blue-900 text-white">
                        <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Instrument</th>
                        <th className="px-4 py-4 text-center font-semibold border-r border-white/20">Janv</th>
                        <th className="px-4 py-4 text-center font-semibold border-r border-white/20">Fév</th>
                        <th className="px-4 py-4 text-center font-semibold border-r border-white/20">Mar</th>
                        <th className="px-4 py-4 text-center font-semibold border-r border-white/20">Avr</th>
                        <th className="px-4 py-4 text-center font-semibold border-r border-white/20">Mai</th>
                        <th className="px-4 py-4 text-center font-semibold border-r border-white/20">Juin</th>
                        <th className="px-4 py-4 text-center font-semibold border-r border-white/20">Juil</th>
                        <th className="px-4 py-4 text-center font-semibold border-r border-white/20">Août</th>
                        <th className="px-4 py-4 text-center font-semibold border-r border-white/20">Sept</th>
                        <th className="px-4 py-4 text-center font-semibold border-r border-white/20">Oct</th>
                        <th className="px-4 py-4 text-center font-semibold border-r border-white/20">Nov</th>
                        <th className="px-4 py-4 text-center font-semibold border-r border-white/20">Déc</th>
                        <th className="px-6 py-4 text-center font-semibold">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {annuelRows.length === 0 ? (
                        <tr>
                          <td colSpan={14} className="px-6 py-12 text-center text-slate-500">
                            <svg className="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <p className="text-lg">Aucune donnée annuelle disponible</p>
                          </td>
                        </tr>
                      ) : (
                        annuelRows.map((r, idx) => (
                          <tr key={idx} className={`hover:bg-slate-50/80 transition-colors ${
                            r.instrument.toUpperCase().includes("TOTAL") ? "bg-slate-50 font-semibold" : ""
                          }`}>
                            <td className="px-6 py-4 border-r border-slate-200 font-medium text-slate-900">{r.instrument}</td>
                            <td className="px-4 py-4 text-center border-r border-slate-200 text-slate-700 font-mono">{formatNumber(r.janv)}</td>
                            <td className="px-4 py-4 text-center border-r border-slate-200 text-slate-700 font-mono">{formatNumber(r.fevr)}</td>
                            <td className="px-4 py-4 text-center border-r border-slate-200 text-slate-700 font-mono">{formatNumber(r.mars)}</td>
                            <td className="px-4 py-4 text-center border-r border-slate-200 text-slate-700 font-mono">{formatNumber(r.avr)}</td>
                            <td className="px-4 py-4 text-center border-r border-slate-200 text-slate-700 font-mono">{formatNumber(r.mai)}</td>
                            <td className="px-4 py-4 text-center border-r border-slate-200 text-slate-700 font-mono">{formatNumber(r.juin)}</td>
                            <td className="px-4 py-4 text-center border-r border-slate-200 text-slate-700 font-mono">{formatNumber(r.juil)}</td>
                            <td className="px-4 py-4 text-center border-r border-slate-200 text-slate-700 font-mono">{formatNumber(r.aout)}</td>
                            <td className="px-4 py-4 text-center border-r border-slate-200 text-slate-700 font-mono">{formatNumber(r.sept)}</td>
                            <td className="px-4 py-4 text-center border-r border-slate-200 text-slate-700 font-mono">{formatNumber(r.oct)}</td>
                            <td className="px-4 py-4 text-center border-r border-slate-200 text-slate-700 font-mono">{formatNumber(r.nov)}</td>
                            <td className="px-4 py-4 text-center border-r border-slate-200 text-slate-700 font-mono">{formatNumber(r.dec)}</td>
                            <td className="px-6 py-4 text-center font-semibold text-slate-900 font-mono">{formatNumber(r.total)}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "trimestriel" && (
              <div className="space-y-4">
                {trimestrielRows.length === 0 ? (
                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 text-center shadow-lg border border-white/20">
                    <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <h3 className="text-lg font-semibold text-slate-600 mb-2">Aucune donnée disponible</h3>
                    <p className="text-slate-500">Aucune donnée disponible pour {selectedTrimestre}.</p>
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[900px] text-sm">
                        <thead>
                          <tr className="bg-linear-to-r from-slate-900 to-green-900 text-white">
                            <th className="px-6 py-4 text-left font-semibold border-r border-white/20">MOIS</th>
                            <th className="px-6 py-4 text-left font-semibold border-r border-white/20">INSTRUMENT / MODE</th>
                            <th className="px-6 py-4 text-left font-semibold border-r border-white/20">MATURITÉ</th>
                            <th className="px-6 py-4 text-center font-semibold border-r border-white/20">DATE D&apos;ANNONCE</th>
                            <th className="px-6 py-4 text-center font-semibold border-r border-white/20">DATE D&apos;ADJUDICATION</th>
                            <th className="px-6 py-4 text-center font-semibold border-r border-white/20">DATE DE VALEUR</th>
                            <th className="px-6 py-4 text-center font-semibold border-r border-white/20">DATE D&apos;ÉCHÉANCE</th>
                            <th className="px-6 py-4 text-right font-semibold">MONTANT (M FCFA)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {trimestrielRows.map((row, i) => (
                            <tr key={i} className="hover:bg-slate-50/80 transition-colors">
                              <td className="px-6 py-4 border-r border-slate-200 font-semibold text-slate-900">{row.mois}</td>
                              <td className="px-6 py-4 border-r border-slate-200">
                                <div className="flex items-start justify-between gap-4">
                                  <div className="flex-1">
                                    <div className="text-sm font-semibold text-slate-800 mb-2">{row.instrument}</div>
                                    {row.instrument.toUpperCase().includes("SYNDICATION") && <BadgeSyndication />}
                                  </div>
                                  {row.fileUrl && (
                                    <a 
                                      href={row.fileUrl} 
                                      download 
                                      className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg bg-green-600 text-white hover:bg-green-700 transition-all duration-200 shadow-sm hover:shadow-md"
                                    >
                                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m4 8a9 9 0 110-18 9 9 0 010 18z" />
                                      </svg>
                                      Télécharger
                                    </a>
                                  )}
                                </div>
                              </td>
                              <td className="px-6 py-4 border-r border-slate-200 text-slate-700">{row.maturite}</td>
                              <td className="px-6 py-4 text-center border-r border-slate-200 text-slate-700">{row.dateAnnonce}</td>
                              <td className="px-6 py-4 text-center border-r border-slate-200 text-slate-700">{row.dateAdjudication}</td>
                              <td className="px-6 py-4 text-center border-r border-slate-200 text-slate-700">{row.dateValeur}</td>
                              <td className="px-6 py-4 text-center border-r border-slate-200 text-slate-700">{row.dateEcheance}</td>
                              <td className="px-6 py-4 text-right font-semibold text-slate-900">
                                {typeof row.montant === "number" ? formatNumber(row.montant) : row.montant}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "mensuel" && (
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[800px] text-sm">
                    <thead>
                      <tr className="bg-linear-to-r from-slate-900 to-purple-900 text-white">
                        <th className="px-6 py-4 text-left font-semibold border-r border-white/20">PÉRIODE</th>
                        <th className="px-6 py-4 text-center font-semibold border-r border-white/20">COURT TERME</th>
                        <th className="px-6 py-4 text-center font-semibold border-r border-white/20">ONC</th>
                        <th className="px-6 py-4 text-center font-semibold border-r border-white/20">DATE DE RÈGLEMENT</th>
                        <th className="px-6 py-4 text-center font-semibold border-r border-white/20">LONG TERME</th>
                        <th className="px-6 py-4 text-center font-semibold">MOYEN TERME</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {mensuelRows.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                            <svg className="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <p className="text-lg">Aucune donnée mensuelle disponible pour {selectedMois}</p>
                          </td>
                        </tr>
                      ) : (
                        mensuelRows.map((m, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                            <td className="px-6 py-4 border-r border-slate-200 font-semibold text-slate-900">{m.periode}</td>
                            <td className="px-6 py-4 text-center border-r border-slate-200 text-slate-700">{m.courtTerme}</td>
                            <td className="px-6 py-4 text-center border-r border-slate-200 text-slate-700">{m.onc}</td>
                            <td className="px-6 py-4 text-center border-r border-slate-200 text-slate-700">{m.reglement}</td>
                            <td className="px-6 py-4 text-center border-r border-slate-200 text-slate-700">{m.longTerme}</td>
                            <td className="px-6 py-4 text-center text-slate-700">{m.moyenTerme}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>

          {/* Notes modernisées */}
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
                    <span>La mention <em>SYNDICATION DOMESTIQUE</em> indique la méthode d&apos;émission (par syndicat bancaire) — ce n&apos;est pas un instrument en soi.</span>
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