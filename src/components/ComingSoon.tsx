// src/components/ComingSoon.tsx

import React from 'react';

// Icône pour un effet visuel
const ClockIcon = () => (
  <svg className="w-16 h-16 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

interface ComingSoonProps {
  pageTitle: string;
  message: React.ReactNode; // Permet de passer du texte enrichi si besoin
}

const ComingSoon = ({ pageTitle, message }: ComingSoonProps) => {
  return (
    <main className="grow bg-gray-50 py-24">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-2xl mx-auto bg-white p-12 rounded-lg shadow-md border">
          <div className="mx-auto mb-6">
            <ClockIcon />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{pageTitle}</h1>
          <p className="text-gray-600 leading-relaxed">
            {message}
          </p>
          <p className="mt-6 text-sm text-gray-500">
            Cette section est actuellement en cours de construction. Veuillez revenir ultérieurement.
          </p>
        </div>
      </div>
    </main>
  );
};

export default ComingSoon;