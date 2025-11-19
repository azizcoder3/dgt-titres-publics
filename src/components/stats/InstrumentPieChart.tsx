// src/components/stats/InstrumentPieChart.tsx
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, PieLabelRenderProps } from 'recharts';
import { mockInstrumentDistribution } from '@/lib/mockData';

const COLORS = ['#3b82f6', '#10b981'];

const InstrumentPieChart = () => {
  return (
    <div className="w-full h-full">
      <h3 className="text-lg font-bold text-slate-900 mb-6">Répartition par Type d&apos;Instrument</h3>
      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie
            data={mockInstrumentDistribution}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }: PieLabelRenderProps) => {
              if (typeof name !== 'string' || typeof percent !== 'number') {
                return '';
              }
              return `${name} (${(percent * 100).toFixed(0)}%)`;
            }}
            outerRadius={100}
            innerRadius={40}
            dataKey="value"
            nameKey="name"
          >
            {mockInstrumentDistribution.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value: number) => [`${value.toLocaleString('fr-FR')} Mds FCFA`, 'Volume']}
            contentStyle={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '12px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
          />
          <Legend 
            wrapperStyle={{ 
              paddingTop: '20px',
              fontSize: '12px'
            }}
            iconType="circle"
            iconSize={8}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
export default InstrumentPieChart;