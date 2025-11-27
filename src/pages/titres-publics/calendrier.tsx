import { useMemo, useState } from 'react';
import { GetServerSideProps } from 'next';
import InteractiveCalendar from '@/components/emissions/InteractiveCalendar';
import { supabase } from '@/lib/supabase';
import { Titre } from '@/lib/supabaseTypes';
import Link from 'next/link';
import Image from 'next/image';
import * as XLSX from 'xlsx';

// Récupération des données depuis Supabase
export const getServerSideProps: GetServerSideProps = async () => {
  try {
    const { data: titres, error } = await supabase
      .from('titres')
      .select('*')
      .order('auction_date', { ascending: true });

    if (error) {
      console.error('Erreur lors de la récupération des titres:', error);
      return { props: { titres: [] } };
    }

    return {
      props: {
        titres: titres || [],
      },
    };
  } catch (error) {
    console.error('Erreur:', error);
    return { props: { titres: [] } };
  }
}

interface CalendrierPageProps {
  titres: Titre[];
}

const CalendrierPage = ({ titres }: CalendrierPageProps) => {
  const allEmissions = titres;
  
  // Filtrer les émissions à venir et planifiées
  const upcomingEmissions = useMemo(() => 
    allEmissions.filter(t => t.status === 'a_venir' || t.status === 'planifie'), 
    [allEmissions]
  );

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
      return (t.name && t.name.toLowerCase().includes(s)) || 
             (t.code && t.code.toLowerCase().includes(s)) || 
             (t.isin && t.isin.toLowerCase().includes(s));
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
      Nom: r.name || 'N/A',
      Code: r.code || 'N/A',
      Type: r.type || 'N/A',
      Statut: r.status || 'N/A',
      'Date (adjudication)': r.auction_date || 'N/A',
      'Date (échéance)': r.maturity_date || 'N/A',
      'Maturité (mois)': r.maturity_months || 'N/A',
      'Montant offert (M FCFA)': r.amount_offered ?? 'N/A',
      'Valeur nominale': r.valeur_nominale ? `${r.valeur_nominale} FCFA` : 'N/A',
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Emissions');
    XLSX.writeFile(wb, `calendrier_emissions_${new Date().toISOString().slice(0,10)}.xlsx`);
  };

  // Impression style "PDF"
  const exportToPdf = (rows: Titre[]) => {
    const htmlRows = rows.map(r => `
      <tr>
        <td style="padding:8px;border:1px solid #ddd">${r.isin}</td>
        <td style="padding:8px;border:1px solid #ddd">${r.name || 'N/A'}</td>
        <td style="padding:8px;border:1px solid #ddd">${r.code || 'N/A'}</td>
        <td style="padding:8px;border:1px solid #ddd">${r.type || 'N/A'}</td>
        <td style="padding:8px;border:1px solid #ddd">${r.auction_date || '--'}</td>
        <td style="padding:8px;border:1px solid #ddd">${r.maturity_date || '--'}</td>
      </tr>`).join('\n');

    const html = `
      <html><head><title>Calendrier des Émissions</title>
      <style>
        body{font-family:Arial,Helvetica,sans-serif; margin:20px}
        table{border-collapse:collapse;width:100%; margin-top:20px}
        h2{color:#1e293b; border-bottom:2px solid #1e293b; padding-bottom:10px}
        th{background-color:#f8fafc; font-weight:600}
      </style>
      </head><body>
      <h2>Calendrier des Émissions - ${new Date().toLocaleDateString('fr-FR')}</h2>
      <p><strong>${rows.length} émission(s) trouvée(s)</strong></p>
      <table border="1" cellpadding="0" cellspacing="0">
        <thead>
          <tr>
            <th style="padding:12px;border:1px solid #ddd">ISIN</th>
            <th style="padding:12px;border:1px solid #ddd">Nom</th>
            <th style="padding:12px;border:1px solid #ddd">Code</th>
            <th style="padding:12px;border:1px solid #ddd">Type</th>
            <th style="padding:12px;border:1px solid #ddd">Date adjudication</th>
            <th style="padding:12px;border:1px solid #ddd">Échéance</th>
          </tr>
        </thead>
        <tbody>
          ${htmlRows}
        </tbody>
      </table>
      </body></html>
    `;
    const w = window.open('', '_blank', 'noopener,noreferrer');
    if (!w) { 
      alert('Ouverture de fenêtre bloquée par le navigateur. Autorisez les pop-ups.'); 
      return; 
    }
    w.document.write(html);
    w.document.close();
    w.focus();
    setTimeout(() => { w.print(); }, 500);
  };

  const short = (s?: string | null) => s ? s.length > 40 ? s.slice(0,40)+'…' : s : '--';

// 1. On récupère la LISTE des émissions confirmées (statut 'a_venir')
  const confirmedList = filtered.filter(t => t.status === 'a_venir');

  // 2. On récupère la liste des émissions planifiées (statut 'planifie')
  const plannedList = filtered.filter(t => t.status === 'planifie');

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
              <span>Données en temps réel depuis Supabase</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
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
                      disabled={filtered.length === 0}
                      className="inline-flex items-center gap-2 bg-linear-to-r from-green-600 to-green-700 text-white px-4 py-2 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-md hover:shadow-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m4 8a9 9 0 110-18 9 9 0 010 18z" />
                      </svg>
                      Exporter XLSX
                    </button>
                    <button 
                      onClick={() => exportToPdf(filtered)} 
                      disabled={filtered.length === 0}
                      className="inline-flex items-center gap-2 border border-slate-300 text-slate-700 px-4 py-2 rounded-xl hover:bg-white hover:shadow-md transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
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
                  <div className="ml-auto text-sm text-slate-600">
                    {filtered.length} émission(s) trouvée(s)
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
  
              {/* CARTE 1 : PROCHAINES ADJUDICATIONS (Toutes les confirmées) */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/10 rounded-bl-full -mr-8 -mt-8"></div>
                
                <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                    </span>
                    Prochaines Adjudications
                    </h4>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-bold">
                        {confirmedList.length}
                    </span>
                </div>

                {/* BOUCLE SUR TOUTES LES ÉMISSIONS CONFIRMÉES */}
                {confirmedList.length > 0 ? (
                  <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">
                    {confirmedList.map((item) => (
                        <div key={item.isin} className="p-4 bg-blue-50 rounded-xl border border-blue-100 hover:border-blue-300 transition-colors">
                            <div className="flex justify-between items-start mb-2">
                                <span className={`inline-flex px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded ${item.type === 'BTA' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                                {item.type}
                                </span>
                                <span className="text-xs font-bold text-slate-500">Confirmé</span>
                            </div>
                            <div className="text-sm font-bold text-slate-900 leading-tight mb-1">
                                {short(item.name)}
                            </div>
                            <div className="text-xs text-slate-600 font-mono mb-3">
                                {item.code}
                            </div>
                            <div className="flex items-center gap-2 text-sm font-bold text-slate-800 pt-2 border-t border-blue-200/50">
                                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                {item.auction_date ? new Date(item.auction_date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Date N/A'}
                            </div>
                            <button onClick={() => setSelected(item)} className="mt-3 w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs font-medium">
                                Détails
                            </button>
                        </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                    <p className="text-sm text-slate-500">Aucune adjudication confirmée.</p>
                  </div>
                )}
              </div>

              {/* CARTE 2 : CALENDRIER PRÉVISIONNEL (Rien ne change ici) */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-slate-900">Calendrier Prévisionnel</h3>
                  <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded-full text-xs font-bold">
                    {plannedList.length}
                  </span>
                </div>
                
                <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                  {plannedList.length > 0 ? (
                    plannedList.map((e) => (
                      <li key={e.isin} className="list-none group">
                        <button onClick={() => setSelected(e)} className="w-full text-left p-3 rounded-xl border border-transparent hover:border-slate-200 hover:bg-slate-50 transition-all">
                          <div className="flex items-start gap-3">
                            <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-1 ${e.type === 'BTA' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                <span className="text-[10px] font-bold">{e.type}</span>
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-sm font-medium text-slate-700 group-hover:text-slate-900 truncate">{short(e.name)}</div>
                              <div className="text-xs text-slate-400 font-mono mt-0.5">{e.code}</div>
                              <div className="flex items-center gap-1.5 mt-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                                <span className="text-xs text-slate-500">Prévu : {e.auction_date ? new Date(e.auction_date).toLocaleDateString('fr-FR') : 'Date N/A'}</span>
                              </div>
                            </div>
                          </div>
                        </button>
                      </li>
                    ))
                  ) : (
                    <div className="text-center py-6"><p className="text-slate-400 text-sm">Aucune prévision disponible.</p></div>
                  )}
                </div>
                
                <div className="mt-4 pt-4 border-t border-slate-200 text-center">
                  <Link href="/operations/calendrier-indicatif" className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-600 font-medium text-sm transition-colors">
                    <span>Consulter le calendrier complet</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </Link>
                </div>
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
                <h2 className="text-2xl font-bold text-slate-900">{selected.name || 'Titre sans nom'}</h2>
                <div className="text-sm text-slate-500 mt-1 font-mono">{selected.code || 'N/A'}</div>
              </div>
              <button 
                onClick={() => setSelected(null)} 
                className="text-slate-400 hover:text-slate-600 transition-colors p-1 hover:bg-slate-100 rounded-lg"
                aria-label="Fermer"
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
                      <span className="font-medium text-slate-900">{selected.type || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Statut :</span>
                      <span className="font-medium text-slate-900">{selected.status || 'N/A'}</span>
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
                      <span className="font-medium text-slate-900">
                        {selected.maturity_date ? new Date(selected.maturity_date).toLocaleDateString('fr-FR') : '—'}
                      </span>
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
                      {selected.amount_offered.toLocaleString('fr-FR')} Millions FCFA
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
                  className="inline-flex items-center gap-2 bg-linear-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg font-medium text-sm" 
                  href={`/titres-publics/titre/${selected.isin}`}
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