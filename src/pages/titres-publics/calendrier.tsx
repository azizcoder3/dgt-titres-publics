// src/pages/titres-publics/calendrier.tsx
import { useMemo, useState } from 'react';
import InteractiveCalendar from '@/components/emissions/InteractiveCalendar';
import { mockTitres, Titre } from '@/lib/mockData';
import Link from 'next/link';
import Image from 'next/image';
import * as XLSX from 'xlsx';

// const monthNamesFR = [
//   'Janvier','Février','Mars','Avril','Mai','Juin',
//   'Juillet','Août','Septembre','Octobre','Novembre','Décembre'
// ];

const CalendrierPage = () => {
  const allEmissions = mockTitres;
  const upcomingEmissions = useMemo(() => allEmissions.filter(t => t.status === 'a_venir' || t.status === 'planifie' ), [allEmissions]);

  // UI states
  const [instrumentFilter, setInstrumentFilter] = useState<'all'|'BTA'|'OTA'>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Titre | null>(null);

  // Filtrer et rechercher
  const filtered = useMemo(() => {
    return upcomingEmissions.filter(t => {
      if (instrumentFilter !== 'all' && t.type !== instrumentFilter) return false;
      if (!search) return true;
      const s = search.toLowerCase();
      return (t.name && t.name.toLowerCase().includes(s)) || (t.code && t.code.toLowerCase().includes(s)) || (t.isin && t.isin.toLowerCase().includes(s));
    }).sort((a,b) => {
      const da = a.auction_date || '';
      const db = b.auction_date || '';
      if (da && db) return new Date(da).getTime() - new Date(db).getTime();
      return (a.name || '').localeCompare(b.name || '');
    });
  }, [upcomingEmissions, instrumentFilter, search]);

  // Export XLSX
  const exportToExcel = (rows: Titre[]) => {
    const ws = XLSX.utils.json_to_sheet(rows.map(r => ({
      ISIN: r.isin,
      Nom: r.name,
      Code: r.code,
      Type: r.type,
      Statut: r.status,
      'Date (adjudication)': r.auction_date,
      'Date (échéance)': r.maturity_date,
      'Maturité (mois)': r.maturity_months,
      'Montant offert (M FCFA)': r.amount_offered ?? '',
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Emissions');
    XLSX.writeFile(wb, `emissions_${new Date().toISOString().slice(0,10)}.xlsx`);
  };

  // Impression style "PDF"
  const exportToPdf = (rows: Titre[]) => {
    const htmlRows = rows.map(r => `
      <tr>
        <td style="padding:8px;border:1px solid #ddd">${r.isin}</td>
        <td style="padding:8px;border:1px solid #ddd">${r.name}</td>
        <td style="padding:8px;border:1px solid #ddd">${r.code}</td>
        <td style="padding:8px;border:1px solid #ddd">${r.type}</td>
        <td style="padding:8px;border:1px solid #ddd">${r.auction_date || '--'}</td>
        <td style="padding:8px;border:1px solid #ddd">${r.maturity_date || '--'}</td>
      </tr>`).join('\n');

    const html = `
      <html><head><title>Emissions</title>
      <style>body{font-family:Arial,Helvetica,sans-serif}table{border-collapse:collapse;width:100%}</style>
      </head><body>
      <h2>Export - Émissions (${new Date().toLocaleDateString('fr-FR')})</h2>
      <table border="1" cellpadding="0" cellspacing="0">
        <thead>
          <tr>
            <th style="padding:8px;border:1px solid #ddd">ISIN</th><th style="padding:8px;border:1px solid #ddd">Nom</th><th style="padding:8px;border:1px solid #ddd">Code</th><th style="padding:8px;border:1px solid #ddd">Type</th><th style="padding:8px;border:1px solid #ddd">Date adjudication</th><th style="padding:8px;border:1px solid #ddd">Échéance</th>
          </tr>
        </thead>
        <tbody>
          ${htmlRows}
        </tbody>
      </table>
      </body></html>
    `;
    const w = window.open('', '_blank', 'noopener,noreferrer');
    if (!w) { alert('Ouverture de fenêtre bloquée par le navigateur. Autorisez les pop-ups.'); return; }
    w.document.write(html);
    w.document.close();
    w.focus();
    setTimeout(() => { w.print(); }, 300);
  };

  const short = (s?: string) => s ? s.length > 40 ? s.slice(0,40)+'…' : s : '--';

  return (
    <>
      {/* Header modernisé */}
      <header className="relative bg-slate-900">
        <Image
          src="/images/hero/calendrier-emissions-bg.png"
          alt="Calendrier des émissions de titres publics"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative container mx-auto px-40 py-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">Planification & Investissement</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Calendrier des Émissions
            </h1>
            <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
              Suivez le calendrier des prochaines adjudications de titres publics. 
              Explorez les dates clés et planifiez vos investissements.
            </p>
            <div className="mt-6 flex items-center gap-2 text-white/80">
              <span>Pour plus de détails planifiés, voir la page</span>
              <Link href="/operations/calendrier-indicatif" className="text-green-300 font-semibold underline hover:text-green-200 transition-colors">
                Calendrier Indicatif
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="grow bg-linear-to-br from-white to-blue-50/80 py-12">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Colonne principale - Calendrier */}
            <div className="lg:col-span-3 space-y-6">
              {/* Barre de filtres modernisée */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative">
                      <select 
                        aria-label="Filtrer par instrument" 
                        value={instrumentFilter} 
                        onChange={e => setInstrumentFilter(e.target.value as 'all' | 'BTA' | 'OTA')} 
                        className="appearance-none bg-white border border-slate-300 rounded-xl pl-4 pr-10 py-3 transition-all cursor-pointer text-sm text-slate-600"
                      >
                        <option value="all">Tous les instruments</option>
                        <option value="BTA">BTA</option>
                        <option value="OTA">OTA</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                        <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>

                    <div className="relative flex-1">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                      <input
                        type="search"
                        placeholder="Rechercher par nom, code ou ISIN..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl text-sm text-slate-600 transition-all"
                        aria-label="Recherche émissions"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => exportToExcel(filtered)} 
                      className="inline-flex items-center gap-2 bg-linear-to-r from-green-600 to-green-700 text-white px-4 py-2 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-md hover:shadow-lg font-medium"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m4 8a9 9 0 110-18 9 9 0 010 18z" />
                      </svg>
                      Exporter XLSX
                    </button>
                    <button 
                      onClick={() => exportToPdf(filtered)} 
                      className="inline-flex items-center gap-2 border border-slate-300 text-slate-700 px-4 py-2 rounded-xl hover:bg-white hover:shadow-md transition-all duration-200 font-medium"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Imprimer / PDF
                    </button>
                  </div>
                </div>

                {/* Légende modernisée */}
                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-200">
                  <span className="text-sm font-medium text-slate-700">Légende :</span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-2 text-sm text-slate-600">
                      <span className="w-3 h-3 block rounded-full bg-amber-500 shadow-sm" /> 
                      BTA
                    </span>
                    <span className="inline-flex items-center gap-2 text-sm text-slate-600">
                      <span className="w-3 h-3 block rounded-full bg-emerald-500 shadow-sm" /> 
                      OTA / Syndication
                    </span>
                  </div>
                </div>
              </div>

              {/* Conteneur du calendrier modernisé */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 min-h-[600px] border border-white/20">
                <InteractiveCalendar
                  emissions={filtered}
                  onSelect={(evt: Titre) => setSelected(evt)}
                />
              </div>
            </div>

            {/* Sidebar modernisée */}
            <aside className="lg:col-span-1 space-y-6">
              {/* Liste des émissions à venir */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-slate-900">À venir</h3>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">
                    {filtered.length}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mb-4">Cliquez pour voir les détails</p>

                <ul className="space-y-3">
                  {filtered.slice(0, 8).map((e) => (
                    <li key={e.isin} className="group">
                      <button 
                        onClick={() => setSelected(e)} 
                        className="w-full text-left p-3 rounded-xl border border-transparent hover:border-blue-200 hover:bg-blue-50/50 transition-all duration-200 group-hover:scale-[1.02]"
                      >
                        <div className="flex items-start gap-3">
                          <span className={`shrink-0 w-3 h-3 mt-1.5 rounded-full ${e.type === 'BTA' ? 'bg-amber-500' : 'bg-emerald-500'} shadow-sm`} aria-hidden />
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                              {short(e.name)}
                            </div>
                            <div className="text-xs text-slate-500 font-mono mt-1">
                              {e.code} · {e.auction_date ? new Date(e.auction_date).toLocaleDateString('fr-FR') : '—'}
                            </div>
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>

                {filtered.length === 0 && (
                  <div className="text-center py-6">
                    <svg className="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-slate-500 text-sm">Aucune émission trouvée pour ces critères</p>
                  </div>
                )}

                <div className="mt-4 pt-4 border-t border-slate-200">
                  <Link 
                    href="/operations/calendrier-indicatif" 
                    className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors"
                  >
                    <span>Voir le calendrier indicatif</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>

              {/* Prochaine adjudication */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20">
                <h4 className="text-sm font-semibold text-slate-900 mb-4">Prochaine adjudication</h4>
                {filtered.length ? (
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                      <div className="text-sm font-medium text-slate-900">{filtered[0].name}</div>
                      <div className="text-xs text-slate-600 font-mono mt-1">{filtered[0].code}</div>
                      <div className="flex items-center gap-2 mt-2 text-xs text-blue-700">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {filtered[0].auction_date ? new Date(filtered[0].auction_date).toLocaleDateString('fr-FR') : 'Date non définie'}
                      </div>
                    </div>
                    <button 
                      onClick={() => setSelected(filtered[0])}
                      className="w-full text-center py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-sm font-medium"
                    >
                      Voir les détails
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <svg className="w-8 h-8 text-slate-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-slate-500 text-sm">Aucune émission planifiée</p>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* Modal détails modernisé */}
      {selected && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-auto p-6 z-10 border border-white/20">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{selected.name}</h2>
                <div className="text-sm text-slate-500 mt-1 font-mono">{selected.code}</div>
              </div>
              <button 
                onClick={() => setSelected(null)} 
                className="text-slate-400 hover:text-slate-600 transition-colors p-1 hover:bg-slate-100 rounded-lg"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-xl">
                  <h3 className="font-semibold text-slate-900 mb-3">Informations générales</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Type :</span>
                      <span className="font-medium text-slate-900">{selected.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Statut :</span>
                      <span className="font-medium text-slate-900">{selected.status}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">ISIN :</span>
                      <span className="font-medium text-slate-900 font-mono">{selected.isin}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-xl">
                  <h3 className="font-semibold text-slate-900 mb-3">Dates clés</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Adjudication :</span>
                      <span className="font-medium text-slate-900">
                        {selected.auction_date ? new Date(selected.auction_date).toLocaleDateString('fr-FR') : '—'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Échéance :</span>
                      <span className="font-medium text-slate-900">{selected.maturity_date || '—'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Maturité :</span>
                      <span className="font-medium text-slate-900">
                        {selected.maturity_months ? `${selected.maturity_months} mois` : '—'}
                      </span>
                    </div>
                  </div>
                </div>

                {selected.amount_offered && (
                  <div className="p-4 bg-green-50 rounded-xl">
                    <h3 className="font-semibold text-slate-900 mb-3">Montant</h3>
                    <div className="text-lg font-bold text-green-700">
                      {(selected.amount_offered as number).toLocaleString('fr-FR')} Millions FCFA
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="flex justify-between items-center">
                {selected.rendement_description && (
                  <div className="text-sm text-slate-600">
                    <strong>Rendement :</strong> {selected.rendement_description}
                  </div>
                )}
                <Link 
                  className="inline-flex items-center gap-2 bg-linear-to-r from-blue-600 to-blue-700 text-white px-2 py-2 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg font-medium text-sm" 
                  href={`/titres-publics/${selected.isin}`}
                >
                  Voir la fiche complète
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CalendrierPage;