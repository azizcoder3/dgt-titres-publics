// src/components/stats/MaturityDistributionChart.tsx
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, PieLabelRenderProps } from 'recharts';
import { mockEncoursBTA, mockEncoursOTA } from '@/lib/mockData';

const COLORS = ['#3b82f6', '#06b6d4', '#f59e0b', '#10b981'];

type Bucket = { name: string; value: number };

const MaturityDistributionChart: React.FC = () => {
  const data = useMemo<Bucket[]>(() => {
    const all = [...mockEncoursBTA, ...mockEncoursOTA];
    const buckets: Record<string, number> = {
      '0-1 an': 0,
      '1-3 ans': 0,
      '3-5 ans': 0,
      '> 5 ans': 0,
    };

    all.forEach(row => {
      const s = row.echeance;
      const m = s.match(/(\d{4})-(\d{2})-(\d{2})/);
      const years = m ? Math.max(0, Number(m[1]) - new Date().getFullYear()) : 0;

      if (years <= 1) buckets['0-1 an'] += row.encours;
      else if (years <= 3) buckets['1-3 ans'] += row.encours;
      else if (years <= 5) buckets['3-5 ans'] += row.encours;
      else buckets['> 5 ans'] += row.encours;
    });

    return Object.entries(buckets).map(([k, v]) => ({ name: k, value: v }));
  }, []);

  const hasData = data.some(d => d.value > 0);
  if (!hasData) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-slate-500">
        <div className="text-sm mb-2">Données d&apos;encours manquantes</div>
        <div className="text-xs">Impossible d&apos;afficher la répartition par maturité</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <h3 className="text-lg font-bold text-slate-900 mb-6">Répartition par Maturité</h3>
      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={50}
            outerRadius={90}
            label={({ name, percent }: PieLabelRenderProps) => {
              if (typeof name !== 'string' || typeof percent !== 'number') {
                return '';
              }
              return `${name} (${(percent * 100).toFixed(0)}%)`;
            }}
          >
            {data.map((entry, i) => (
              <Cell key={`c-${i}`} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(v: number) => [`${v.toLocaleString('fr-FR')} M FCFA`, 'Encours']}
            contentStyle={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '12px'
            }}
          />
          <Legend 
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="circle"
            iconSize={8}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MaturityDistributionChart;
