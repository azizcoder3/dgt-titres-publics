// src/pages/strategie-emission.tsx
import fs from "fs";
import path from "path";
import * as XLSX from "xlsx";
import { GetStaticProps } from "next";
import Head from "next/head";
import React, { useMemo, useState } from "react";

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
      documents.push({ name: f, url: `/documents/${encodeURIComponent(f)}`, ext });

      if (ext === ".xlsx" || ext === ".xls" || ext === ".csv") {
        try {
          const fullPath = path.join(docsDir, f);
          const wb = XLSX.readFile(fullPath, { cellDates: true });
          const firstSheet = wb.SheetNames[0];
          const sheet = wb.Sheets[firstSheet];
          const rows = XLSX.utils.sheet_to_json(sheet, { defval: "" }).slice(0, 50);

          // --- CORRECTION 1 : On utilise 'as' pour typer le résultat ---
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

export default function StrategieEmissionPage({ documents, excelPreviews }: {
  documents: DocumentFile[];
  excelPreviews: ExcelPreview[];
}) {
  const [q, setQ] = useState("");
  const filteredDocs = useMemo(() => {
    if (!q) return documents;
    const norm = q.trim().toLowerCase();
    return documents.filter(d => d.name.toLowerCase().includes(norm));
  }, [q, documents]);

  return (
    <>
      <Head>
        <title>Stratégie d&apos;émission — Direction Générale du Trésor (Congo)</title>
        <meta name="description" content="Synthèse de la stratégie d'émission des titres publics (BTA, OTA, syndication domestique) pour la République du Congo / CEMAC." />
      </Head>

      <div className="bg-gray-50 min-h-screen">
        {/* Header / Hero */}
      <header
        className="bg-cover bg-center"
        style={{ backgroundImage: `url('/images/hero/strategie-emission-bg.jpg')` }}
      >
        <div className="bg-black/40 h-full w-full flex items-center">
          <div className="container mx-auto px-6 h-64 flex flex-col justify-center">
            <h1 className="text-white text-3xl md:text-4xl font-bold">Stratégie d&apos;émission des titres publics</h1>
            <p className="text-white/90 mt-2 max-w-2xl">
              Objectifs, instruments et méthodes utilisés par la Direction Générale du Trésor.
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Main content */}
            <section className="lg:col-span-2 space-y-6">

              {/* Résumé stratégique */}
              <article className="bg-white border rounded-lg p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-3 text-slate-800">Vue d&apos;ensemble</h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  La stratégie d&apos;émission vise à financer les besoins budgétaires de l&apos;État tout en maintenant la soutenabilité de la dette,
                  réduire le risque de refinancement, développer une courbe de taux locale et favoriser la liquidité du marché domestique.
                  Les axes opérationnels incluent un calendrier d&apos;adjudications régulier, le recours à la syndication pour des volumes longs,
                  et la mise en place d&apos;une relation structurée avec les Spécialistes en Valeurs du Trésor (SVT). 
                </p>

                <div className="mt-4 grid sm:grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-green-700">Objectifs principaux</h3>
                    <ul className="list-disc list-inside text-sm text-slate-600 mt-2">
                      <li>Assurer le financement à coût contrôlé.</li>
                      <li>Gérer le profil d&apos;échéance et le risque de refinancement.</li>
                      <li>Développer des titres benchmark (liquidité / courbe de taux).</li>
                      <li>Maintenir transparence et prévisibilité (calendrier).</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-green-700">Instruments courants</h3>
                    <ul className="list-disc list-inside text-sm text-slate-600 mt-2">
                      <li><strong>BTA</strong> — Bons du Trésor Assimilables (court terme, intérêts précomptés).</li>
                      <li><strong>OTA</strong> — Obligations du Trésor Assimilables (moyen/long terme, coupons).</li>
                      <li><strong>Syndication domestique</strong> — procédure utilisée pour émettre de grosses lignes à moyen/long terme via un syndicat de banques locales (méthode de placement, pas un instrument distinct).</li>
                    </ul>
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-500">
                  Notes : la stratégie suit les bonnes pratiques internationales de gestion de la dette (cadre MTDS, gestion des risques et transparence).
                </p>
              </article>

              {/* Méthodes d'émission */}
              <article className="bg-white border rounded-lg p-6 shadow-sm">
                <h2 className="text-lg font-semibold mb-3 text-slate-800">Méthodes d&apos;émission et calendrier</h2>
                <p className="text-sm text-slate-700">
                  Les émissions régulières (BTA/OTA) sont conduites par adjudication publique (enchères compétitives). 
                  En complément, pour des besoins de financement ponctuels ou pour créer des benchmarks à long terme, l&apos;État peut recourir à la syndication domestique,
                  organisée avec un syndicat de banques locales (SVT). Cette approche facilite la distribution de grandes émissions et la prise en charge par investisseurs institutionnels.
                </p>
                <div className="mt-4">
                  <strong className="text-sm fond-semibold text-slate-800">Calendrier indicatif :</strong>
                  <p className="text-sm text-slate-600 mt-2">Le calendrier est publié trimestriellement et indique les instruments, dates d&apos;annonce et d&apos;adjudication et montants indicatifs.</p>
                </div>
              </article>

              {/* Gouvernance & transparence */}
              <article className="bg-white border rounded-lg p-6 shadow-sm">
                <h2 className="text-lg font-semibold mb-3 text-slate-800">Gouvernance, SVT et transparence</h2>
                <p className="text-sm text-slate-700">
                  La DGT coordonne avec la banque centrale régionale (BEAC) et les SVT (intermédiaires agréés). La transparence (publication d&apos;annonces, résultats, calendriers et rapports annuels) est essentielle pour développer la confiance des investisseurs et la liquidité du marché. Les principes de conception de la stratégie suivent les recommandations internationales (cadre MTDS / IMF).
                </p>
              </article>

            </section>

            {/* Sidebar : downloads & previews */}
            <aside className="space-y-6">
              <div className="bg-white border rounded-lg p-4 shadow-sm">
                <h3 className="font-semibold text-slate-800">Téléchargements</h3>
                <p className="text-sm text-slate-600 mt-2">Fichiers (PDF / Excel).</p>

                <div className="mt-3">
                  <input
                    type="search"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Filtrer par nom..."
                    className="w-full border rounded px-3 py-2 text-sm text-slate-400"
                  />
                </div>

                <ul className="mt-3 space-y-2 max-h-56 overflow-auto">
                  {filteredDocs.length === 0 ? (
                    <li className="text-sm text-slate-500">Aucun fichier présent.</li>
                  ) : filteredDocs.map(d => (
                    <li key={d.url} className="text-sm">
                      <a className="text-blue-600 hover:underline" href={d.url} target="_blank" rel="noopener noreferrer">{d.name}</a>
                      <div className="text-xs text-slate-500">.{d.ext.replace(".", "")}</div>
                    </li>
                  ))}
                </ul>
              </div>

              {excelPreviews.length > 0 && (
                <div className="bg-white border rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold text-slate-800">Aperçu Excel</h4>
                  <p className="text-xs text-slate-500 mt-2">Aperçu (server-side) des premières lignes des fichiers Excel.</p>

                  {excelPreviews.map(pre => (
                    <div key={pre.file} className="mt-3">
                      <div className="text-sm font-medium">{pre.file}</div>
                      <div className="text-xs text-slate-600 mt-1">
                        {pre.rows.length === 0 ? (
                          <div className="text-xs text-slate-500">Aucune ligne détectée.</div>
                        ) : (
                          <div className="mt-2 overflow-auto border rounded">
                            <table className="w-full text-xs">
                              <thead className="bg-gray-100">
                                <tr>
                                  {Object.keys(pre.rows[0]).slice(0, 6).map((k) => <th key={k} className="px-2 py-1 text-left">{k}</th>)}
                                </tr>
                              </thead>
                              <tbody>
                                {pre.rows.slice(0, 6).map((r, i) => (
                                  <tr key={i} className={i % 2 ? "bg-white" : "bg-gray-50"}>
                                    {Object.keys(pre.rows[0]).slice(0, 6).map((k) => <td key={k} className="px-2 py-1">{String(r[k]).slice(0, 40)}</td>)}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                      <div className="text-right mt-2">
                        <a href={`/documents/${encodeURIComponent(pre.file)}`} className="text-xs text-blue-600 hover:underline" target="_blank" rel="noreferrer">Télécharger le fichier</a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </aside>

          </div>

          {/* Mini-FAQ */}
          <section className="mt-8">
            <div className="bg-white border rounded-lg p-6 shadow-sm">
              <h3 className="font-semibold text-slate-800">FAQ rapide</h3>

              <div className="mt-3 space-y-3 text-sm text-slate-700">
                <div>
                  <strong>Syndication domestique — qu&apos;est-ce que c&apos;est ?</strong>
                  <p className="mt-1 text-slate-600">Procédure par laquelle l&apos;émetteur (État) mandate un groupe de banques locales (un syndicat) pour placer une émission importante auprès d&apos;investisseurs institutionnels locaux. C&apos;est une méthode d&apos;émission — utile pour créer des lignes long terme ou placer de gros volumes.</p>
                </div>

                <div>
                  <strong>Pourquoi publier un calendrier ?</strong>
                  <p className="mt-1 text-slate-600">La prévisibilité réduit l&apos;incertitude du marché, améliore la participation des investisseurs et facilite la gestion du profil d&apos;échéance.</p>
                </div>
              </div>
            </div>
          </section>

      </main>
      </div>
    </>
  );
}
