// src/components/stats/VolumeChart.tsx

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { mockTitres } from '@/lib/mockData';

const VolumeChart = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border h-[400px]">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Volume total levé par mois (en Milliards FCFA)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={mockTitres}
          margin={{ top: 5, right: 20, left: 10, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc', fontSize: '14px' }}
            labelStyle={{ fontWeight: 'bold' }}
          />
          <Legend wrapperStyle={{ fontSize: '14px', paddingTop: '20px' }} />
          <Bar dataKey="totalLevé" fill="#2563eb" name="Montant levé" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default VolumeChart;