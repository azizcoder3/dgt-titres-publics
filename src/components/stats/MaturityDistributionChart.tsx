// src/components/stats/MaturityDistributionChart.tsx

import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, PieLabelRenderProps } from 'recharts';
import { Titre } from '@/lib/supabaseTypes';

const COLORS = ['#3b82f6', '#06b6d4', '#f59e0b', '#10b981'];

interface Props {
  titres: Titre[];
}

// Fonction de label (identique à InstrumentPieChart)
const renderCustomizedLabel = (props: PieLabelRenderProps) => {
  const { cx, cy, midAngle, innerRadius, outerRadius, percent } = props;
  if (typeof cx !== 'number' || typeof cy !== 'number' || typeof midAngle !== 'number' || typeof innerRadius !== 'number' || typeof outerRadius !== 'number' || typeof percent !== 'number') return null;
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontWeight="bold" fontSize="11">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const MaturityDistributionChart = ({ titres }: Props) => {

  // --- LOGIQUE : Buckets de maturité ---
  const data = useMemo(() => {
    const realized = titres.filter(t => t.status === 'clos');
    const buckets = {
      'Court (< 1 an)': 0,
      'Moyen (1-3 ans)': 0,
      'Long (3-5 ans)': 0,
      'Très Long (> 5 ans)': 0,
    };

    realized.forEach(t => {
      const months = t.maturity_months || 0;
      const amount = t.amount_allocated || 0;

      if (months <= 12) buckets['Court (< 1 an)'] += amount;
      else if (months <= 36) buckets['Moyen (1-3 ans)'] += amount;
      else if (months <= 60) buckets['Long (3-5 ans)'] += amount;
      else buckets['Très Long (> 5 ans)'] += amount;
    });

    return Object.entries(buckets)
      .filter(([_, val]) => val > 0) // On enlève les catégories vides
      .map(([name, value]) => ({ name, value }));
  }, [titres]);

  return (
    <div className="w-full h-full">
      <h3 className="text-lg font-bold text-slate-900 mb-6">Répartition par Maturité</h3>
      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={40}
            outerRadius={100}
            labelLine={false}
            label={renderCustomizedLabel}
          >
            {data.map((entry, i) => (
              <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(v: number) => [`${v.toLocaleString('fr-FR')} M FCFA`, 'Volume']} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MaturityDistributionChart;









// // src/components/stats/MaturityDistributionChart.tsx
// import React, { useMemo } from 'react';
// import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, PieLabelRenderProps } from 'recharts';
// import { mockEncoursBTA, mockEncoursOTA } from '@/lib/mockData';

// const COLORS = ['#3b82f6', '#06b6d4', '#f59e0b', '#10b981'];

// type Bucket = { name: string; value: number };

// const MaturityDistributionChart: React.FC = () => {
//   const data = useMemo<Bucket[]>(() => {
//     const all = [...mockEncoursBTA, ...mockEncoursOTA];
//     const buckets: Record<string, number> = {
//       '0-1 an': 0,
//       '1-3 ans': 0,
//       '3-5 ans': 0,
//       '> 5 ans': 0,
//     };

//     all.forEach(row => {
//       const s = row.echeance;
//       const m = s.match(/(\d{4})-(\d{2})-(\d{2})/);
//       const years = m ? Math.max(0, Number(m[1]) - new Date().getFullYear()) : 0;

//       if (years <= 1) buckets['0-1 an'] += row.encours;
//       else if (years <= 3) buckets['1-3 ans'] += row.encours;
//       else if (years <= 5) buckets['3-5 ans'] += row.encours;
//       else buckets['> 5 ans'] += row.encours;
//     });

//     return Object.entries(buckets).map(([k, v]) => ({ name: k, value: v }));
//   }, []);

//   const hasData = data.some(d => d.value > 0);
//   if (!hasData) {
//     return (
//       <div className="w-full h-full flex flex-col items-center justify-center text-slate-500">
//         <div className="text-sm mb-2">Données d&apos;encours manquantes</div>
//         <div className="text-xs">Impossible d&apos;afficher la répartition par maturité</div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full h-full">
//       <h3 className="text-lg font-bold text-slate-900 mb-6">Répartition par Maturité</h3>
//       <ResponsiveContainer width="100%" height="85%">
//         <PieChart>
//           <Pie
//             data={data}
//             dataKey="value"
//             nameKey="name"
//             innerRadius={50}
//             outerRadius={90}
//             label={({ name, percent }: PieLabelRenderProps) => {
//               if (typeof name !== 'string' || typeof percent !== 'number') {
//                 return '';
//               }
//               return `${name} (${(percent * 100).toFixed(0)}%)`;
//             }}
//           >
//             {data.map((entry, i) => (
//               <Cell key={`c-${i}`} fill={COLORS[i % COLORS.length]} />
//             ))}
//           </Pie>
//           <Tooltip 
//             formatter={(v: number) => [`${v.toLocaleString('fr-FR')} M FCFA`, 'Encours']}
//             contentStyle={{ 
//               backgroundColor: 'rgba(255, 255, 255, 0.9)',
//               backdropFilter: 'blur(10px)',
//               border: '1px solid rgba(255, 255, 255, 0.2)',
//               borderRadius: '12px'
//             }}
//           />
//           <Legend 
//             wrapperStyle={{ paddingTop: '20px' }}
//             iconType="circle"
//             iconSize={8}
//           />
//         </PieChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };

// export default MaturityDistributionChart;
