// src/components/stats/QuarterlyVolumeChart.tsx

import React, { useMemo } from 'react';
import { BarChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Titre } from '@/lib/supabaseTypes';

interface Props {
  titres: Titre[];
}

const QuarterlyVolumeChart = ({ titres }: Props) => {

  // --- LOGIQUE : Grouper par Trimestre ---
  const data = useMemo(() => {
    const realized = titres.filter(t => t.status === 'clos' && t.auction_date);
    const groups: Record<string, { volume: number; count: number; sortKey: string }> = {};

    realized.forEach(t => {
      const date = new Date(t.auction_date!);
      const year = date.getFullYear();
      const month = date.getMonth(); // 0-11
      const quarter = Math.floor(month / 3) + 1;
      const key = `T${quarter} ${year}`;
      const sortKey = `${year}-${quarter}`; // Pour trier chronologiquement

      if (!groups[key]) {
        groups[key] = { volume: 0, count: 0, sortKey };
      }
      groups[key].volume += (t.amount_allocated || 0);
      groups[key].count += 1;
    });

    // Transformer en tableau et trier
    return Object.entries(groups)
      .map(([key, val]) => ({
        trimestre: key,
        volumeLevé: val.volume,
        nbOperations: val.count,
        sortKey: val.sortKey
      }))
      .sort((a, b) => a.sortKey.localeCompare(b.sortKey));
  }, [titres]);

  return (
    <div className="w-full h-full">
      <h3 className="text-lg font-bold text-slate-900 mb-6">Évolution Trimestrielle des Émissions</h3>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="trimestre" 
            tick={{ fontSize: 12, fill: '#64748b' }} 
            axisLine={{ stroke: '#e2e8f0' }}
          />
          <YAxis 
            yAxisId="left" 
            orientation="left" 
            stroke="#3b82f6" 
            tick={{ fontSize: 12, fill: '#64748b' }}
            axisLine={{ stroke: '#e2e8f0' }}
          />
          <YAxis 
            yAxisId="right" 
            orientation="right" 
            stroke="#10b981" 
            tick={{ fontSize: 12, fill: '#64748b' }}
            axisLine={{ stroke: '#e2e8f0' }}
          />
          <Tooltip 
            contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
            formatter={(value: number, name: string) => [
              name === 'Volume Levé (Mds FCFA)' ? `${value.toLocaleString('fr-FR')} M` : value,
              name
            ]}
          />
          <Legend wrapperStyle={{ paddingTop: '10px' }} />
          <Bar 
            yAxisId="left" 
            dataKey="volumeLevé" 
            fill="#3b82f6" 
            name="Volume (Millions FCFA)" 
            radius={[4, 4, 0, 0]} 
          />
          <Line 
            yAxisId="right" 
            type="monotone" 
            dataKey="nbOperations" 
            stroke="#10b981" 
            name="Nb. Opérations" 
            strokeWidth={2}
            dot={{ r: 4, fill: "#10b981" }}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default QuarterlyVolumeChart;










// // src/components/stats/QuarterlyVolumeChart.tsx
// import React from 'react';
// import { BarChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
// import { mockQuarterlyStats } from '@/lib/mockData';

// const QuarterlyVolumeChart = () => {
//   return (
//     <div className="w-full h-full">
//       <h3 className="text-lg font-bold text-slate-900 mb-6">Évolution Trimestrielle des Émissions</h3>
//       <ResponsiveContainer width="100%" height="90%">
//         <BarChart data={mockQuarterlyStats}>
//           <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
//           <XAxis 
//             dataKey="trimestre" 
//             tick={{ fontSize: 12, fill: '#64748b' }}
//             axisLine={{ stroke: '#e2e8f0' }}
//           />
//           <YAxis 
//             yAxisId="left" 
//             orientation="left" 
//             stroke="#3b82f6" 
//             tick={{ fontSize: 12, fill: '#64748b' }}
//             axisLine={{ stroke: '#e2e8f0' }}
//           />
//           <YAxis 
//             yAxisId="right" 
//             orientation="right" 
//             stroke="#10b981" 
//             tick={{ fontSize: 12, fill: '#64748b' }}
//             axisLine={{ stroke: '#e2e8f0' }}
//           />
//           <Tooltip 
//             contentStyle={{ 
//               backgroundColor: 'rgba(255, 255, 255, 0.95)',
//               backdropFilter: 'blur(10px)',
//               border: '1px solid rgba(255, 255, 255, 0.2)',
//               borderRadius: '12px',
//               boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
//             }}
//           />
//           <Legend 
//             wrapperStyle={{ paddingTop: '20px' }}
//             iconType="circle"
//             iconSize={8}
//           />
//           <Bar 
//             yAxisId="left" 
//             dataKey="volumeLevé" 
//             fill="#3b82f6" 
//             name="Volume Levé (Mds FCFA)" 
//             radius={[4, 4, 0, 0]}
//           />
//           <Line 
//             yAxisId="right" 
//             type="monotone" 
//             dataKey="nbOperations" 
//             stroke="#10b981" 
//             name="Nombre d'Opérations" 
//             strokeWidth={2}
//             dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
//           />
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };
// export default QuarterlyVolumeChart;