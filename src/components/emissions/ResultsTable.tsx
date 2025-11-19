// src/components/emissions/ResultsTable.tsx

import { Titre } from '@/lib/mockData';

interface ResultsTableProps {
  titres: Titre[];
}

const ResultsTable = ({ titres }: ResultsTableProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-linear-to-r from-blue-50 to-indigo-50">
            <tr>
              <th scope="col" className="px-8 py-5 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                Désignation
              </th>
              <th scope="col" className="px-8 py-5 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                Instrument
              </th>
              <th scope="col" className="px-8 py-5 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                Date d&apos;adjudication
              </th>
              <th scope="col" className="px-8 py-5 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                Montant alloué
              </th>
              <th scope="col" className="px-8 py-5 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                Taux moyen
              </th>
              <th scope="col" className="px-8 py-5 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                Échéance
              </th>
              <th scope="col" className="px-8 py-5 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                Maturité
              </th>
              <th scope="col" className="px-8 py-5 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {titres.map((titre, index) => (
              <tr 
                key={titre.isin} 
                className={`transition-all duration-200 hover:bg-blue-50/50 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'
                }`}
              >
                <td className="px-8 py-6">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      titre.type === 'BTA' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}></div>
                    <div>
                      <div className="font-bold text-gray-900 text-lg">{titre.name}</div>
                      <div className="text-sm text-gray-500 font-mono mt-1">{titre.code}</div>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    titre.type === 'BTA' 
                      ? 'bg-yellow-100 text-yellow-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {titre.type}
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="text-gray-900 font-medium">
                    {new Date(titre.auction_date).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </div>
                  <div className="text-sm text-gray-500 mt-1">
                    {new Date(titre.auction_date).toLocaleDateString('fr-FR', {
                      weekday: 'long'
                    })}
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="text-green-600 font-bold text-lg">
                    {titre.amount_allocated?.toLocaleString('fr-FR')} M FCFA
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="text-blue-600 font-bold text-lg">
                    {titre.yield_rate}
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="text-gray-900 font-medium">
                    {new Date(titre.maturity_date).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="text-gray-900 font-semibold">{titre.maturity_months} mois</div>
                </td>
                <td className="px-8 py-6">
                  <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Plus d&apos;infos
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {titres.length === 0 && (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucune émission réalisée</h3>
          <p className="text-gray-500">Aucune adjudication n&apos;a été réalisée pour le moment.</p>
        </div>
      )}
    </div>
  );
};

export default ResultsTable;