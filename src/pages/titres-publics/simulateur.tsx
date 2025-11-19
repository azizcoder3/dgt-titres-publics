// src/pages/titres-publics/simulateur.tsx
import React, { useState, useEffect, useCallback } from "react";
import Head from "next/head";
import { ArrowLeft, Calculator, History, TrendingUp } from 'lucide-react';
import Link from "next/link";
import Image from "next/image";
//import DashboardLayout from "@/components/simulateur/DashboardLayout";
import SimulationHistory, { SimulationRecord } from "@/components/simulateur/SimulationHistory";
import SimulateurForm from "@/components/simulateur/SimulateurForm";
import { mockTitres } from "@/lib/mockData";

const STORAGE_KEY = "simulator_history_v1";

export default function SimulateurPage() {
  const [recordToLoad, setRecordToLoad] = useState<SimulationRecord | null>(null);
  const [history, setHistory] = useState<SimulationRecord[]>([]);

  // Charger l'historique uniquement côté client
  useEffect(() => {
    if (typeof window === "undefined" || !window.localStorage) return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.every((p) => p && typeof p === "object" && "id" in p && "instrument" in p)) {
        setTimeout(() => setHistory(parsed as SimulationRecord[]), 0);
      } else {
        try { localStorage.removeItem(STORAGE_KEY); } catch {}
        setTimeout(() => setHistory([]), 0);
      }
    } catch (err) {
      console.error("Erreur de chargement de l'historique:", err);
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
      setTimeout(() => setHistory([]), 0);
    }
  }, []);

  const handleSave = useCallback((record: SimulationRecord) => {
    setHistory((currentHistory) => {
      const newList = [record, ...currentHistory].slice(0, 40);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
      } catch (e) {
        console.error("Impossible d'enregistrer l'historique:", e);
      }
      return newList;
    });
  }, []);

  const handleDelete = useCallback(
    (id: string) => {
      setHistory((currentHistory) => {
        const newList = currentHistory.filter((item) => item.id !== id);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
        } catch (e) {
          console.error("Impossible de mettre à jour l'historique:", e);
        }
        if (recordToLoad?.id === id) setRecordToLoad(null);
        return newList;
      });
    },
    [recordToLoad, setRecordToLoad]
  );

  const handleClear = useCallback(() => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error("Impossible de supprimer l'historique:", e);
    }
    setRecordToLoad(null);
  }, [setRecordToLoad]);

  return (
    <>
      <Head>
        <title>Simulateur de Rendement — Titres Publics | DGT Congo</title>
        <meta name="description" content="Simulez vos investissements en titres publics congolais et estimez vos rendements potentiels" />
      </Head>

      {/* Header modernisé */}
      <header className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-blue-600/20 to-purple-600/20"></div>
        <Image
          src="/images/hero/financial-simulation-banner.jpg"
          alt="Simulation financière"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative container mx-auto px-40 py-8">
          <div className="flex items-center gap-4 mb-6">
            <Link 
              href="/titres-publics/produits"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux produits
            </Link>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">
                Outil de Simulation
              </span>
            </div>
          </div>

          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-linear-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                <Calculator className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                  Simulateur de Rendement
                </h1>
                <p className="text-xl text-white/90 leading-relaxed">
                  Estimez vos revenus potentiels sur les titres publics de la République du Congo
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="grow bg-linear-to-br from-white to-blue-50/80 py-12">
        <div className="container mx-auto px-6 max-w-7xl">
          
          {/* Section d'introduction */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Comment utiliser le simulateur ?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <span className="text-blue-600 font-bold text-lg">1</span>
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Sélectionnez un titre</h3>
                    <p className="text-sm text-slate-600">Choisissez parmi les BTA et OTA disponibles</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <span className="text-green-600 font-bold text-lg">2</span>
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Définissez votre investissement</h3>
                    <p className="text-sm text-slate-600">Entrez le montant que vous souhaitez investir</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <span className="text-purple-600 font-bold text-lg">3</span>
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Analysez les résultats</h3>
                    <p className="text-sm text-slate-600">Visualisez vos rendements potentiels</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-linear-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-bold text-slate-900">Pourquoi investir ?</h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Rendements compétitifs</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Sécurité des fonds garantie</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Liquidité contrôlée</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Fiscalité avantageuse</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contenu principal */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Formulaire de simulation - 3/4 de largeur */}
            <div className="lg:col-span-3">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden">
                <div className="px-6 py-4 bg-linear-to-r from-slate-900 to-blue-900">
                  <h2 className="text-xl font-bold text-white flex items-center gap-3">
                    <Calculator className="w-5 h-5" />
                    Nouvelle Simulation
                  </h2>
                </div>
                <div className="p-6">
                  <SimulateurForm
                    mockTitres={mockTitres}
                    onSave={handleSave}
                    recordToLoad={recordToLoad}
                  />
                </div>
              </div>
            </div>

            {/* Historique des simulations - 1/4 de largeur */}
            <div className="lg:col-span-1">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden h-full">
                <div className="px-6 py-4 bg-linear-to-r from-slate-900 to-blue-900">
                  <h2 className="text-xl font-bold text-white flex items-center gap-3">
                    <History className="w-5 h-5" />
                    Historique
                  </h2>
                </div>
                <div className="p-4">
                  <SimulationHistory
                    list={history}
                    onLoad={(rec) => setRecordToLoad(rec)}
                    onDelete={handleDelete}
                    onClear={handleClear}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section informative */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50/50 border border-blue-200 rounded-2xl p-6">
              <h3 className="font-semibold text-blue-900 mb-3">À propos des simulations</h3>
              <p className="text-sm text-blue-800 leading-relaxed">
                Les résultats présentés sont des estimations basées sur les conditions de marché actuelles. 
                Les rendements réels peuvent varier en fonction des conditions économiques et des décisions de la DGT.
              </p>
            </div>
            
            <div className="bg-amber-50/50 border border-amber-200 rounded-2xl p-6">
              <h3 className="font-semibold text-amber-900 mb-3">Informations importantes</h3>
              <p className="text-sm text-amber-800 leading-relaxed">
                Cet outil est fourni à titre informatif uniquement. Pour toute décision d&apos;investissement, 
                veuillez consulter un conseiller financier et vous référer aux documents officiels d&apos;émission.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}