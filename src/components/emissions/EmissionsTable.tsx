// src/components/emissions/EmissionsTable.tsx

import React from 'react';
import Link from 'next/link';
import { Titre } from '@/lib/mockData'; // On importe le "type" de nos données

// On définit les "props" que notre composant va accepter
interface EmissionsTableProps {
  titres: Titre[];
}

const EmissionsTable = ({ titres }: EmissionsTableProps) => {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="min-w-full text-sm text-left text-gray-700">
        <thead className="bg-gray-100 text-xs text-gray-700 uppercase">
          <tr>
            <th scope="col" className="px-6 py-3">Désignation</th>
            <th scope="col" className="px-6 py-3">Type</th>
            <th scope="col" className="px-6 py-3">Date d&apos;adjudication</th>
            <th scope="col" className="px-6 py-3">Montant Offert</th>
            <th scope="col" className="px-6 py-3">Statut</th>
            <th scope="col" className="px-6 py-3"></th>
          </tr>
        </thead>
        <tbody>
          {titres.map((titre) => (
            <tr key={titre.isin} className="border-b hover:bg-gray-50">
              <td className="px-6 py-4 font-bold text-gray-900">
                {titre.name}
                <span className="block text-xs font-normal text-gray-500">ISIN: {titre.isin}</span>
              </td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 text-xs font-bold rounded-full ${
                  titre.type === 'BTA' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                }`}>
                  {titre.type}
                </span>
              </td>
              <td className="px-6 py-4">{new Date(titre.auction_date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })}</td>
              <td className="px-6 py-4">{titre.amount_offered?.toLocaleString('fr-FR')} M FCFA</td>
              <td className="px-6 py-4">
                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                  À venir
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                <Link href={`/titres-publics/${titre.isin}`} className="font-bold text-blue-600 hover:underline">
                  Détails
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmissionsTable;