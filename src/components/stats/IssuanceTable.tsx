// src/components/stats/IssuanceTable.tsx
import React, { useMemo, useState } from 'react';
import { mockAdjudicationHistory, mockTitres } from '@/lib/mockData';
import { Download, Search } from 'lucide-react';

type Row = {
  isin: string;
  code?: string;
  name?: string;
  date: string;
  volumeEmis: number;
  tauxMoyen: string;
};

const flatten = (): Row[] => {
  const rows: Row[] = [];
  mockAdjudicationHistory.forEach(h => {
    h.history.forEach(item => {
      const t = mockTitres.find(tt => tt.isin === h.isin);
      rows.push({
        isin: h.isin,
        code: t?.code,
        name: t?.name,
        date: item.date,
        volumeEmis: item.volumeEmis,
        tauxMoyen: item.tauxMoyen,
      });
    });
  });
  // sort desc by date
  return rows.sort((a, b) => (new Date(b.date).getTime() - new Date(a.date).getTime()));
};

const downloadCSV = (rows: Row[], filename = 'adjudications.csv') => {
  const headers = ['ISIN', 'Code', 'Nom', 'Date', 'VolumeEmis', 'TauxMoyen'];
  const csv = [
    headers.join(','),
    ...rows.map(r =>
      [r.isin, `"${String(r.code ?? '')}"`, `"${String(r.name ?? '').replace(/"/g, '""')}"`, r.date, r.volumeEmis, `"${r.tauxMoyen}"`].join(',')
    )
  ].join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

const IssuanceTable: React.FC = () => {
  const base = useMemo(() => flatten(), []);
  const [q, setQ] = useState('');
  const filtered = useMemo(() => {
    if (!q) return base;
    const nq = q.trim().toLowerCase();
    return base.filter(r =>
      r.isin.toLowerCase().includes(nq) ||
      (r.code ?? '').toLowerCase().includes(nq) ||
      (r.name ?? '').toLowerCase().includes(nq)
    );
  }, [q, base]);

  return (
    <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <h3 className="text-xl font-bold text-slate-900">Adjudications Récentes</h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              placeholder="Recherche ISIN, code ou nom..."
              value={q}
              onChange={e => setQ(e.target.value)}
              className="pl-10 pr-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm w-full sm:w-64"
            />
          </div>
          <button 
            onClick={() => downloadCSV(filtered)} 
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-sm"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-linear-to-r from-slate-900 to-blue-900 text-white">
              <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Date</th>
              <th className="px-6 py-4 text-left font-semibold border-r border-white/20">ISIN</th>
              <th className="px-6 py-4 text-left font-semibold border-r border-white/20">Code / Nom</th>
              <th className="px-6 py-4 text-right font-semibold border-r border-white/20">Volume émis (M FCFA)</th>
              <th className="px-6 py-4 text-right font-semibold">Taux moyen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-500">
                  Aucune adjudication trouvée.
                </td>
              </tr>
            ) : filtered.map((r, idx) => (
              <tr key={`${r.isin}-${idx}`} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 text-slate-700 whitespace-nowrap">
                  {new Date(r.date).toLocaleDateString('fr-FR')}
                </td>
                <td className="px-6 py-4 font-mono text-slate-900">{r.isin}</td>
                <td className="px-6 py-4 text-slate-700">
                  <div>
                    <div className="font-medium text-slate-900">{r.code}</div>
                    <div className="text-sm text-slate-600">{r.name}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right font-semibold text-slate-900 whitespace-nowrap">
                  {r.volumeEmis.toLocaleString('fr-FR')}
                </td>
                <td className="px-6 py-4 text-right font-semibold text-blue-600">
                  {r.tauxMoyen}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IssuanceTable;
