// src/components/stats/InstrumentPieChart.tsx

import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, PieLabelRenderProps } from 'recharts';
import { Titre } from '@/lib/supabaseTypes';

const COLORS = ['#3b82f6', '#10b981']; // Bleu pour BTA, Vert pour OTA

interface Props {
  titres: Titre[];
}

// Fonction de label personnalisée (comme vu précédemment)
const renderCustomizedLabel = (props: PieLabelRenderProps) => {
  const { cx, cy, midAngle, innerRadius, outerRadius, percent, name } = props;
  if (typeof cx !== 'number' || typeof cy !== 'number' || typeof midAngle !== 'number' || typeof innerRadius !== 'number' || typeof outerRadius !== 'number' || typeof percent !== 'number') return null;

  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontWeight="bold" fontSize="12">
      {`${name} ${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const InstrumentPieChart = ({ titres }: Props) => {
  
  // --- LOGIQUE : Calculer les sommes par type ---
  const data = useMemo(() => {
    const realized = titres.filter(t => t.status === 'clos');
    
    const btaSum = realized
      .filter(t => t.type === 'BTA')
      .reduce((acc, t) => acc + (t.amount_allocated || 0), 0);

    const otaSum = realized
      .filter(t => t.type === 'OTA')
      .reduce((acc, t) => acc + (t.amount_allocated || 0), 0);

    // On ne retourne que les segments qui ont une valeur > 0
    const result = [];
    if (btaSum > 0) result.push({ name: 'BTA', value: btaSum });
    if (otaSum > 0) result.push({ name: 'OTA', value: otaSum });
    
    return result;
  }, [titres]);

  if (data.length === 0) {
    return <div className="flex items-center justify-center h-full text-gray-400">Pas de données disponibles</div>;
  }

  return (
    <div className="w-full h-full">
      <h3 className="text-lg font-bold text-slate-900 mb-6">Répartition par Instrument</h3>
      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderCustomizedLabel}
            outerRadius={120}
            fill="#8884d8"
            dataKey="value"
            nameKey="name"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value: number) => [`${value.toLocaleString('fr-FR')} M FCFA`, 'Volume']} />
          <Legend wrapperStyle={{ paddingTop: '10px' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default InstrumentPieChart;





// // src/components/stats/InstrumentPieChart.tsx
// import React from 'react';
// import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, PieLabelRenderProps } from 'recharts';
// import { mockInstrumentDistribution } from '@/lib/mockData';

// const COLORS = ['#3b82f6', '#10b981'];

// const InstrumentPieChart = () => {
//   return (
//     <div className="w-full h-full">
//       <h3 className="text-lg font-bold text-slate-900 mb-6">Répartition par Type d&apos;Instrument</h3>
//       <ResponsiveContainer width="100%" height="90%">
//         <PieChart>
//           <Pie
//             data={mockInstrumentDistribution}
//             cx="50%"
//             cy="50%"
//             labelLine={false}
//             label={({ name, percent }: PieLabelRenderProps) => {
//               if (typeof name !== 'string' || typeof percent !== 'number') {
//                 return '';
//               }
//               return `${name} (${(percent * 100).toFixed(0)}%)`;
//             }}
//             outerRadius={100}
//             innerRadius={40}
//             dataKey="value"
//             nameKey="name"
//           >
//             {mockInstrumentDistribution.map((entry, index) => (
//               <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//             ))}
//           </Pie>
//           <Tooltip 
//             formatter={(value: number) => [`${value.toLocaleString('fr-FR')} Mds FCFA`, 'Volume']}
//             contentStyle={{ 
//               backgroundColor: 'rgba(255, 255, 255, 0.9)',
//               backdropFilter: 'blur(10px)',
//               border: '1px solid rgba(255, 255, 255, 0.2)',
//               borderRadius: '12px',
//               boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
//             }}
//           />
//           <Legend 
//             wrapperStyle={{ 
//               paddingTop: '20px',
//               fontSize: '12px'
//             }}
//             iconType="circle"
//             iconSize={8}
//           />
//         </PieChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };
// export default InstrumentPieChart;