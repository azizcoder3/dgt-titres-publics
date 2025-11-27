// src/components/stats/YieldCurveChart.tsx

import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Titre } from '@/lib/supabaseTypes';

interface Props {
  titres: Titre[];
}

const YieldCurveChart = ({ titres }: Props) => {

  // --- LOGIQUE : Extraire et nettoyer les taux ---
  const data = useMemo(() => {
    const realized = titres.filter(t => t.status === 'clos' && t.yield_rate && t.maturity_months);
    const points: Record<number, { sum: number; count: number }> = {};

    realized.forEach(t => {
      // Nettoyage du taux : "6,50%" -> 6.5
      const rateString = t.yield_rate?.replace(',', '.').replace('%', '').trim();
      const rate = parseFloat(rateString || '0');
      const months = t.maturity_months || 0;

      if (!isNaN(rate) && months > 0) {
        if (!points[months]) points[months] = { sum: 0, count: 0 };
        points[months].sum += rate;
        points[months].count += 1;
      }
    });

    // Calculer la moyenne par maturité
    return Object.entries(points)
      .map(([months, val]) => ({
        months: Number(months),
        label: Number(months) >= 12 ? `${Number(months)/12} an(s)` : `${months} mois`,
        yield: parseFloat((val.sum / val.count).toFixed(2))
      }))
      .sort((a, b) => a.months - b.months); // Trier du court terme au long terme
  }, [titres]);

  return (
    <div className="w-full h-full">
      <h3 className="text-lg font-bold text-slate-900 mb-6">Courbe des Rendements (Moyens)</h3>
      {data.length > 0 ? (
        <ResponsiveContainer width="100%" height="85%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="label" 
              tick={{ fontSize: 12, fill: '#64748b' }}
              axisLine={{ stroke: '#e2e8f0' }}
            />
            <YAxis 
              unit="%" 
              tick={{ fontSize: 12, fill: '#64748b' }}
              domain={['dataMin - 0.5', 'dataMax + 0.5']} // Ajuste l'échelle automatiquement
            />
            <Tooltip 
               contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
               formatter={(value: number) => [`${value}%`, 'Taux moyen']}
            />
            <Line 
              type="monotone" 
              dataKey="yield" 
              stroke="#ef4444" 
              strokeWidth={3} 
              dot={{ r: 5, fill: "#ef4444" }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex items-center justify-center h-64 text-slate-400">
          Pas assez de données de taux pour tracer la courbe.
        </div>
      )}
    </div>
  );
};

export default YieldCurveChart;









// // src/components/stats/YieldCurveChart.tsx
// import React, { useMemo } from 'react';
// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
// import { mockTitres } from '@/lib/mockData';

// type Point = { label: string; months: number; yieldPct: number };

// function parseYield(y?: string | number): number | null {
//   if (y === undefined || y === null) return null;
//   if (typeof y === 'number') return y;
//   const s = String(y).trim().replace('%', '').replace(',', '.');
//   const n = Number(s);
//   return Number.isFinite(n) ? n : null;
// }

// const monthsLabel = (m: number) => {
//   if (m % 12 === 0) return `${m / 12} an${m / 12 > 1 ? 's' : ''}`;
//   return `${m} mois`;
// };

// const YieldCurveChart: React.FC = () => {
//   const data = useMemo(() => {
//     const map = new Map<number, number[]>();
//     mockTitres.forEach(t => {
//       const months = Number(t.maturity_months || 0);
//       const val = parseYield(t.yield_rate);
//       if (!months || val == null) return;
//       if (!map.has(months)) map.set(months, []);
//       map.get(months)!.push(val);
//     });

//     const pts: Point[] = [];
//     map.forEach((arr, months) => {
//       const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
//       pts.push({ label: monthsLabel(months), months, yieldPct: Number(avg.toFixed(2)) });
//     });
//     return pts.sort((a, b) => a.months - b.months);
//   }, []);

//   if (data.length === 0) {
//     return (
//       <div className="w-full h-full flex flex-col items-center justify-center text-slate-500">
//         <div className="text-sm mb-2">Données de rendement insuffisantes</div>
//         <div className="text-xs">Impossible d&apos;afficher la courbe des rendements</div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full h-full">
//       <h3 className="text-lg font-bold text-slate-900 mb-6">Courbe des Rendements</h3>
//       <ResponsiveContainer width="100%" height="90%">
//         <LineChart data={data}>
//           <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
//           <XAxis 
//             dataKey="label" 
//             tick={{ fontSize: 12, fill: '#64748b' }}
//             axisLine={{ stroke: '#e2e8f0' }}
//           />
//           <YAxis 
//             tick={{ fontSize: 12, fill: '#64748b' }} 
//             unit="%"
//             axisLine={{ stroke: '#e2e8f0' }}
//           />
//           <Tooltip 
//             formatter={(v: number) => [`${v}%`, 'Taux moyen']}
//             contentStyle={{ 
//               backgroundColor: 'rgba(255, 255, 255, 0.95)',
//               backdropFilter: 'blur(10px)',
//               border: '1px solid rgba(255, 255, 255, 0.2)',
//               borderRadius: '12px',
//               boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
//             }}
//           />
//           <Line 
//             name="Taux moyen (%)" 
//             type="monotone" 
//             dataKey="yieldPct" 
//             stroke="#ef4444" 
//             strokeWidth={3} 
//             dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
//             activeDot={{ r: 6, fill: '#dc2626' }}
//           />
//         </LineChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };

// export default YieldCurveChart;



