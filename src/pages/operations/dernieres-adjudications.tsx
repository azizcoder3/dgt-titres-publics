// src/pages/dernieres-adjudications.tsx
import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

type Adjudication = {
  id: string;
  title: string;
  instrument: "OTA" | "BTA";
  auction_date: string;
  settlement_date?: string;
  volume_annonce?: number;
  volume_demande?: number;
  volume_adjuge?: number;
  volume_total_emis?: number;
  prix_limite?: string;
  pourcentage_adj_a_prix_limite?: string;
  taux_moyen_pondere?: string;
  taux_moyen?: string;
  isin?: string;
  echeance?: string;
};

const mockData: Adjudication[] = [
  // OAT examples
  {
    id: "ota1",
    title: "OTA 25/11/2035 — 3,50 %",
    instrument: "OTA",
    auction_date: "2025-11-06",
    settlement_date: "2025-11-10",
    volume_annonce: 15500,
    volume_demande: 15467,
    volume_adjuge: 7200,
    volume_total_emis: 7200,
    prix_limite: "100,51 %",
    pourcentage_adj_a_prix_limite: "100.0 %",
    taux_moyen_pondere: "3,43 %",
    isin: "FR0014012II5",
    echeance: "2035-11-25",
  },
  {
    id: "ota2",
    title: "OTA 25/05/2042 — 3,60 %",
    instrument: "OTA",
    auction_date: "2025-11-06",
    settlement_date: "2025-11-10",
    volume_annonce: 11000,
    volume_demande: 6596,
    volume_adjuge: 2257,
    volume_total_emis: 2257,
    prix_limite: "96,11 %",
    pourcentage_adj_a_prix_limite: "100.0 %",
    taux_moyen_pondere: "3,92 %",
    isin: "FR001400WYO4",
    echeance: "2042-05-25",
  },
  {
    id: "ota3",
    title: "OTA 25/06/2049 — 3,00 %",
    instrument: "OTA",
    auction_date: "2025-11-06",
    settlement_date: "2025-11-10",
    volume_annonce: 11000,
    volume_demande: 4882,
    volume_adjuge: 1526,
    volume_total_emis: 1526,
    prix_limite: "83,20 %",
    pourcentage_adj_a_prix_limite: "100.0 %",
    taux_moyen_pondere: "4,12 %",
    isin: "FR001400NEF3",
    echeance: "2049-06-25",
  },

  // BTF examples
  {
    id: "bta1",
    title: "BTA 3 mois — 13 semaines",
    instrument: "BTA",
    auction_date: "2025-11-03",
    settlement_date: "2025-11-05",
    volume_annonce: 2800,
    volume_demande: 10343,
    volume_adjuge: 3200,
    volume_total_emis: 3200,
    prix_limite: "Taux limite: 2,01 %",
    pourcentage_adj_a_prix_limite: "40,4 %",
    taux_moyen_pondere: "2,01 %",
    isin: "FR0129878233",
    echeance: "2026-02-04",
  },
  {
    id: "bta2",
    title: "BTA 6 mois — 26 semaines",
    instrument: "BTA",
    auction_date: "2025-11-03",
    settlement_date: "2025-11-05",
    volume_annonce: 1000,
    volume_demande: 2737,
    volume_adjuge: 497,
    volume_total_emis: 497,
    prix_limite: "Taux limite: 2,03 %",
    pourcentage_adj_a_prix_limite: "51,31 %",
    taux_moyen_pondere: "2,02 %",
    isin: "FR0129878282",
    echeance: "2026-05-06",
  },
  {
    id: "bta3",
    title: "BTA 12 mois — 52 semaines",
    instrument: "BTA",
    auction_date: "2025-11-03",
    settlement_date: "2025-11-05",
    volume_annonce: 1700,
    volume_demande: 6609,
    volume_adjuge: 2100,
    volume_total_emis: 2100,
    prix_limite: "Taux limite: 2,06 %",
    pourcentage_adj_a_prix_limite: "59,34 %",
    taux_moyen_pondere: "2,09 %",
    isin: "FR0129879234",
    echeance: "2026-11-04",
  },
];

function formatDate(date?: string) {
  if (!date) return "";
  try {
    return new Date(date).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
  } catch {
    return date;
  }
}

function exportCSV(rows: Adjudication[], filename = "dernieres-adjudications.csv") {
  const headers = [
    "Instrument",
    "Désignation",
    "Date adjudication",
    "Date de règlement",
    "Volume annoncé (M)",
    "Volume demandé (M)",
    "Volume adjugé (M)",
    "Volume total émis (M)",
    "Prix limite",
    "Taux moyen pondéré",
    "Échéance",
    "ISIN",
  ];
  const csv = [
    headers.join(";"),
    ...rows.map((r) =>
      [
        r.instrument,
        `"${(r.title || "").replace(/"/g, '""')}"`,
        formatDate(r.auction_date),
        formatDate(r.settlement_date),
        r.volume_annonce ?? "",
        r.volume_demande ?? "",
        r.volume_adjuge ?? "",
        r.volume_total_emis ?? "",
        r.prix_limite ?? "",
        r.taux_moyen_pondere ?? "",
        formatDate(r.echeance),
        r.isin ?? "",
      ].join(";")
    ),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function DernieresAdjudicationsPage() {
  const [month, setMonth] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [period, setPeriod] = useState<{ month: string; year: string }>({ month: "", year: "" });

  const years = useMemo(() => {
    const set = new Set<number>();
    mockData.forEach((d) => {
      if (d.auction_date) set.add(new Date(d.auction_date).getFullYear());
    });
    const arr = Array.from(set).sort((a, b) => b - a);
    return arr.length ? arr : [new Date().getFullYear()];
  }, []);

  const filtered = useMemo(() => {
    const { month: m, year: y } = period;
    return mockData.filter((d) => {
      if (!d.auction_date) return false;
      const dt = new Date(d.auction_date);
      if (y && String(dt.getFullYear()) !== y) return false;
      if (m && String(dt.getMonth() + 1).padStart(2, "0") !== m) return false;
      return true;
    });
  }, [period]);

  const oatRows = filtered.filter((r) => r.instrument === "OTA");
  const btfRows = filtered.filter((r) => r.instrument === "BTA");

  React.useEffect(() => {
    if (!period.month && !period.year) {
      const sorted = [...mockData]
        .map((d) => (d.auction_date ? new Date(d.auction_date) : null))
        .filter(Boolean)
        .sort((a, b) => b!.getTime() - a!.getTime());
      if (sorted.length) {
        const d = sorted[0] as Date;
        setPeriod({ month: String(d.getMonth() + 1).padStart(2, "0"), year: String(d.getFullYear()) });
        setMonth(String(d.getMonth() + 1).padStart(2, "0"));
        setYear(String(d.getFullYear()));
      }
    }
  }, [period]);

  return (
    <div className="min-h-screen bg-linear-to-br from-white to-blue-50/80">
      {/* Header avec image de fond */}
      <header className="relative bg-slate-900">
        <Image
          src="/images/hero/adjudications-bg.jpg"
          alt="Adjudications des titres publics"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative container mx-auto px-40 py-20">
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
                      return (
                        <option key={mm} value={mm}>
                          {mm}
                        </option>
                      );
                    })}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <div className="relative">
                  <select
                    className="text-slate-800 appearance-none bg-white border border-slate-300 rounded-xl pl-4 pr-10 py-3 transition-all cursor-pointer"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    aria-label="Année"
                  >
                    <option value="">Année</option>
                    {years.map((y) => (
                      <option key={y} value={String(y)}>
                        {y}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setPeriod({ month, year })}
                className="bg-linear-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
              >
                Appliquer le filtre
              </button>
            </div>
          </div>
        </div>

        {/* Section OAT */}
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
                    <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Titre</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Date d&apos;adjudication</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Date de règlement</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Volume annoncé (M)</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Volume demandé (M)</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Volume adjugé (M)</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Prix limite</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Taux moyen pondéré</th>
                    <th className="px-6 py-4 text-center font-semibold">ISIN</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {oatRows.length > 0 ? (
                    oatRows.map((r) => (
                      <tr key={r.id} className="hover:bg-slate-50/80 transition-colors group">
                        <td className="px-6 py-4 border-r border-slate-200">
                          <div className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                            {r.title}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200">
                          {formatDate(r.auction_date)}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200">
                          {formatDate(r.settlement_date)}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200 font-mono">
                          {r.volume_annonce?.toLocaleString('fr-FR') ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200 font-mono">
                          {r.volume_demande?.toLocaleString('fr-FR') ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200 font-mono">
                          {r.volume_adjuge?.toLocaleString('fr-FR') ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200">
                          {r.prix_limite ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200 font-semibold">
                          {r.taux_moyen_pondere ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <Link 
                            className="text-blue-600 hover:text-blue-700 hover:underline font-mono text-sm transition-colors" 
                            href={`/titres-publics/${r.isin ?? ""}`}
                          >
                            {r.isin ?? "—"}
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={9} className="px-6 py-12 text-center text-slate-500">
                        <svg className="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <p className="text-lg">Aucune adjudication d&apos;OTA pour la période sélectionnée</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section BTF */}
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
                    <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Titre</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Date d&apos;adjudication</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Date de règlement</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Volume annoncé (M)</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Volume demandé (M)</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Volume adjugé (M)</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Taux limite / % adj</th>
                    <th className="px-6 py-4 text-center font-semibold border-r border-white/20">Taux moyen pondéré</th>
                    <th className="px-6 py-4 text-center font-semibold">ISIN</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {btfRows.length > 0 ? (
                    btfRows.map((r) => (
                      <tr key={r.id} className="hover:bg-slate-50/80 transition-colors group">
                        <td className="px-6 py-4 border-r border-slate-200">
                          <div className="font-semibold text-slate-900 group-hover:text-green-600 transition-colors">
                            {r.title}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200">
                          {formatDate(r.auction_date)}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200">
                          {formatDate(r.settlement_date)}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200 font-mono">
                          {r.volume_annonce?.toLocaleString('fr-FR') ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200 font-mono">
                          {r.volume_demande?.toLocaleString('fr-FR') ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200 font-mono">
                          {r.volume_adjuge?.toLocaleString('fr-FR') ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200">
                          {r.prix_limite ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center text-slate-700 border-r border-slate-200 font-semibold">
                          {r.taux_moyen_pondere ?? "--"}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <Link 
                            className="text-green-600 hover:text-green-700 hover:underline font-mono text-sm transition-colors" 
                            href={`/titres-publics/${r.isin ?? ""}`}
                          >
                            {r.isin ?? "—"}
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={9} className="px-6 py-12 text-center text-slate-500">
                        <svg className="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <p className="text-lg">Aucune adjudication de BTA pour la période sélectionnée</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20">
          <div className="text-sm text-slate-600 max-w-2xl">
            <p className="font-medium mb-2">ℹ️ Information importante</p>
            <p className="text-sm">
              Pour plus d&apos;information sur les titres, cliquez sur les codes ISIN afin d&apos;accéder à leurs fiches titres détaillées.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => exportCSV(filtered, `dernieres_adjudications_${period.year || "all"}_${period.month || "all"}.csv`)}
              className="inline-flex items-center justify-center gap-2 bg-linear-to-r from-green-600 to-green-700 text-white text-sm px-4 py-2 rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-md hover:shadow-lg font-medium"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m4 8a9 9 0 110-18 9 9 0 010 18z" />
              </svg>
              Exporter ({filtered.length})
            </button>

            <Link 
              href="/titres-publics" 
              className="inline-flex items-center justify-center gap-2 border border-slate-300 text-slate-700 text-sm px-4 py-2 rounded-lg hover:bg-white hover:shadow-md transition-all duration-200 font-medium"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Retour
            </Link>
          </div>
        </div>
        

        <p className="mt-6 text-sm text-slate-500 text-center">
          * Les montants sont indiqués en millions. Mise à jour : {formatDate(new Date().toISOString().slice(0, 10))}
        </p>
      </main>
    </div>
  );
}