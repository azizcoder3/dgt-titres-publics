// src/pages/titres-publics/dernieres-adjudications.tsx

import React, { useMemo, useState } from "react";
import { GetServerSideProps } from 'next';
import Link from "next/link";
import Image from "next/image";
import { supabase } from '@/lib/supabase';
import { Titre } from '@/lib/supabaseTypes'; // Assurez-vous d'importer le bon type
//import * as XLSX from 'xlsx';

// --- 1. BACKEND : Récupération des données (SSR) ---
export const getServerSideProps: GetServerSideProps = async () => {
  try {
    // On récupère uniquement les titres "clos" (résultats publiés)
    const { data: titres, error } = await supabase
      .from('titres')
      .select('*')
      .eq('status', 'clos')
      .order('auction_date', { ascending: false }); // Les plus récents en premier

    if (error) {
      console.error('Erreur Supabase:', error);
      return { props: { initialTitres: [] } };
    }

    return {
      props: {
        initialTitres: titres || [],
      },
    };
  } catch (error) {
    console.error('Erreur:', error);
    return { props: { initialTitres: [] } };
  }
}

// --- 2. FONCTIONS UTILITAIRES ---

function formatDate(date?: string | null) {
  if (!date) return "";
  try {
    return new Date(date).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
  } catch {
    return date || "";
  }
}

// Fonction d'export Excel adaptée aux données Supabase
function exportCSV(rows: Titre[], filename = "dernieres-adjudications.csv") {
  const headers = [
    "Instrument",
    "Désignation",
    "Date adjudication",
    "Date de règlement",
    "Volume annoncé (En millions de Fcfa)",
    "Volume demandé (En millions de Fcfa)",
    "Volume adjugé (En millions de Fcfa)",
    "Prix limite (En Fcfa)",
    "Taux moyen pondéré (En %)",
    "Échéance",
    "ISIN",
  ];
  const csv = [
    headers.join(";"),
    ...rows.map((r) =>
      [
        r.type,
        `"${(r.name || "").replace(/"/g, '""')}"`,
        formatDate(r.auction_date),
        formatDate(r.date_reglement || r.auction_date), // Fallback si date_reglement est vide
        r.amount_offered ?? "",
        r.montant_soumissions ?? "",
        r.amount_allocated ?? "",
        r.taux_limite ?? "",
        r.yield_rate ?? "",
        formatDate(r.maturity_date),
        r.isin,
      ].join(";")
    ),
  ].join("\n");

  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// --- 3. COMPOSANT PRINCIPAL ---

export default function DernieresAdjudicationsPage({ initialTitres }: { initialTitres: Titre[] }) {
  // Calcul de la période par défaut (dernière adjudication disponible)
  const defaultPeriod = useMemo(() => {
    if (initialTitres.length > 0 && initialTitres[0].auction_date) {
      const d = new Date(initialTitres[0].auction_date);
      return {
        month: String(d.getMonth() + 1).padStart(2, "0"),
        year: String(d.getFullYear())
      };
    }
    return { month: "", year: "" };
  }, [initialTitres]);

  const [month, setMonth] = useState<string>(defaultPeriod.month);
  const [year, setYear] = useState<string>(defaultPeriod.year);
  const [period, setPeriod] = useState<{ month: string; year: string }>(defaultPeriod);

  // Calcul dynamique des années disponibles dans les données
  const years = useMemo(() => {
    const set = new Set<number>();
    initialTitres.forEach((d) => {
      if (d.auction_date) set.add(new Date(d.auction_date).getFullYear());
    });
    const arr = Array.from(set).sort((a, b) => b - a);
    return arr.length ? arr : [new Date().getFullYear()];
  }, [initialTitres]);

  // Filtrage des données selon la période sélectionnée
  const filtered = useMemo(() => {
    const { month: m, year: y } = period;
    return initialTitres.filter((d) => {
      if (!d.auction_date) return false;
      const dt = new Date(d.auction_date);
      if (y && String(dt.getFullYear()) !== y) return false;
      if (m && String(dt.getMonth() + 1).padStart(2, "0") !== m) return false;
      return true;
    });
  }, [period, initialTitres]);

  // Séparation OTA / BTA
  const oatRows = filtered.filter((r) => r.type === "OTA");
  const btfRows = filtered.filter((r) => r.type === "BTA");

  return (
    <div className="min-h-screen bg-linear-to-br from-white to-blue-50/80">
      {/* Header avec image de fond */}
      <header className="relative bg-slate-900">
        <Image
          src="/images/hero/adjudications-bg.jpg" // Assurez-vous que l'image existe
          alt="Adjudications des titres publics"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative container mx-auto px-6 lg:px-40 py-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">Marché Primaire</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Dernières adjudications
            </h1>
            <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
              Résultats détaillés des adjudications de BTA et OTA avec volumes, taux et indicateurs de marché.
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 max-w-7xl">
        
        {/* Filtres modernisés */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-900">Filtrer par période</h2>
              <p className="text-sm text-slate-600">
                Période sélectionnée :{" "}
                <span className="font-medium text-blue-600">
                  {period.month && period.year ? `${period.month}/${period.year}` : "—"}
                </span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex gap-3">
                <div className="relative">
                  <select
                    className="text-slate-800 appearance-none bg-white border border-slate-300 rounded-xl pl-4 pr-10 py-3 transition-all cursor-pointer"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    aria-label="Mois"
                  >
                    <option value="">Mois</option>
                    {Array.from({ length: 12 }).map((_, i) => {
                      const mm = String(i + 1).padStart(2, "0");
                      return <option key={mm} value={mm}>{mm}</option>;
                    })}
                  </select>
                </div>

                <div className="relative">
                  <select
                    className="text-slate-800 appearance-none bg-white border border-slate-300 rounded-xl pl-4 pr-10 py-3 transition-all cursor-pointer"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    aria-label="Année"
                  >
                    <option value="">Année</option>
                    {years.map((y) => <option key={y} value={String(y)}>{y}</option>)}
                  </select>
                </div>
              </div>

              <button
                onClick={() => setPeriod({ month, year })}
                className="bg-linear-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
              >
                Appliquer
              </button>
            </div>
          </div>
        </div>

        {/* --- TABLEAU OTA --- */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Adjudications d&apos;Obligations du Trésor (OTA)</h2>
              <div className="w-16 h-1 bg-linear-to-r from-blue-300 to-purple-300 rounded-full"></div>
            </div>
            <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
              {oatRows.length} résultat(s)
            </span>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-linear-to-r from-slate-700 to-blue-500 text-white">
                    <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Désignation</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Date d&apos;adjudication</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Volume annoncé (En millions de Fcfa)</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Volume demandé (En millions de Fcfa)</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Volume adjugé (En millions de Fcfa)</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Taux moyen (En %)</th>
                    <th className="px-6 py-4 text-center font-semibold">ISIN</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {oatRows.length > 0 ? (
                    oatRows.map((r) => (
                      <tr key={r.isin} className="hover:bg-slate-50/80 transition-colors group">
                        <td className="px-6 py-4 border-r border-slate-200">
                          <div className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                            {r.name}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200">
                          {formatDate(r.auction_date)}
                        </td>
                        {/* Note : J'utilise amount_offered pour 'annoncé', montant_soumissions pour 'demandé' etc. */}
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200 font-mono">
                          {r.amount_offered?.toLocaleString('fr-FR') ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200 font-mono">
                          {r.montant_soumissions?.toLocaleString('fr-FR') ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200 font-mono">
                          {r.amount_allocated?.toLocaleString('fr-FR') ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200 font-semibold">
                          {r.yield_rate ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <Link 
                            className="text-blue-600 hover:text-blue-700 hover:underline font-mono text-sm transition-colors" 
                            href={`/titres-publics/titre/${r.isin}`}
                          >
                            {r.isin}
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                        Aucune adjudication d&apos;OTA pour cette période.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* --- TABLEAU BTA --- */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Adjudications de Bons du Trésor (BTA)</h2>
              <div className="w-16 h-1 bg-linear-to-r from-green-500 to-emerald-500 rounded-full"></div>
            </div>
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
              {btfRows.length} résultat(s)
            </span>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-linear-to-r from-slate-700 to-green-500 text-white">
                    <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Désignation</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Date d&apos;adjudication</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Volume annoncé (En millions de Fcfa)</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Volume demandé (En millions de Fcfa)</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Volume adjugé (En millions de Fcfa)</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Taux moyen (En %)</th>
                    <th className="px-6 py-4 text-center font-semibold">ISIN</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {btfRows.length > 0 ? (
                    btfRows.map((r) => (
                      <tr key={r.isin} className="hover:bg-slate-50/80 transition-colors group">
                        <td className="px-6 py-4 border-r border-slate-200">
                          <div className="font-semibold text-slate-900 group-hover:text-green-600 transition-colors">
                            {r.name}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200">
                          {formatDate(r.auction_date)}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200 font-mono">
                          {r.amount_offered?.toLocaleString('fr-FR') ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200 font-mono">
                          {r.montant_soumissions?.toLocaleString('fr-FR') ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200 font-mono">
                          {r.amount_allocated?.toLocaleString('fr-FR') ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200 font-semibold">
                          {r.yield_rate ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <Link 
                            className="text-green-600 hover:text-green-700 hover:underline font-mono text-sm transition-colors" 
                            href={`/titres-publics/titre/${r.isin}`}
                          >
                            {r.isin}
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                        Aucune adjudication de BTA pour cette période.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Footer actions */}
        <div className="flex items-center justify-between mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20">
          <div className="text-sm text-slate-600">
            Pour plus d&apos;information, cliquez sur les codes ISIN pour accéder à la fiche détaillée.
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => exportCSV(filtered, `adjudications_${period.year}_${period.month}.csv`)}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors font-medium text-sm"
            >
              Exporter les résultats ({filtered.length})
            </button>
            <Link href="/titres-publics/emissions" className="px-4 py-2 border rounded text-slate-700 bg-white hover:bg-gray-50 transition-colors font-medium text-sm">
              Retour
            </Link>
          </div>
        </div>

        <p className="mt-6 text-sm text-slate-500 text-center">
          * Les montants sont indiqués en millions de FCFA. Mise à jour automatique.
        </p>
      </main>
    </div>
  );
}