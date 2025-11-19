// src/components/simulateur/DashboardLayout.tsx
import React from "react";
import Link from "next/link";

const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="bg-gray-50">
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-slate-900">DGT — Simulateur Titres Publics (CEMAC)</h1>
            <p className="text-sm text-slate-600">BTA (précompté) & OTA (coupon)</p>
          </div>

          <nav className="flex items-center gap-4 text-sm">
            <Link href="/" className="text-slate-600 hover:text-slate-900">Accueil</Link>
            <Link href="/titres-publics" className="text-slate-600 hover:text-slate-900">Titres publics</Link>
            <Link href="/operations/calendrier-indicatif" className="text-slate-600 hover:text-slate-900">Calendrier</Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">{children}</main>
    </div>
  );
};

export default DashboardLayout;
