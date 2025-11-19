// src/components/simulateur/SimulateurForm.tsx
import React, { useMemo, useState, useEffect } from "react";
import { Titre } from "@/lib/mockData";
import { SimulationRecord } from "./SimulationHistory";

export type BtaInputs = { mode: "cash" | "nominal"; inputAmount: number; weeks: number; rate: number };
export type OtaInputs = { nominal: number; coupon: number; years: number; freq: number; buyPrice?: number | undefined };

// Fonctions utilitaires
const fmt = (n: number) =>
  Number.isFinite(n) ? n.toLocaleString("fr-FR", { maximumFractionDigits: 2 }) : "--";
const uid = () => Math.random().toString(36).slice(2, 9);
const weeksToDays = (w: number) => Math.round(w * 7);

function calcBTAFromCash({
  cash,
  tauxAnnuelPct,
  dureeJours,
}: {
  cash: number;
  tauxAnnuelPct: number;
  dureeJours: number;
}) {
  const r = tauxAnnuelPct / 100;
  const factor = 1 - r * (dureeJours / 360);
  if (factor <= 0) return { nominal: NaN, interets: NaN, prix: cash };
  const nominal = cash / factor;
  const interets = nominal - cash;
  return { nominal, interets, prix: cash };
}

function calcBTAFromNominal({
  nominal,
  tauxAnnuelPct,
  dureeJours,
}: {
  nominal: number;
  tauxAnnuelPct: number;
  dureeJours: number;
}) {
  const r = tauxAnnuelPct / 100;
  const interets = nominal * r * (dureeJours / 360);
  const prix = nominal - interets;
  return { nominal, interets, prix };
}

function calcOTA({
  nominal,
  couponPct,
  years,
  freq,
  buyPrice,
}: {
  nominal: number;
  couponPct: number;
  years: number;
  freq: number;
  buyPrice?: number | undefined;
}) {
  const couponAmount = (couponPct / 100) * nominal / freq;
  const periods = Math.round(years * freq);
  const totalCoupons = couponAmount * periods;
  const capitalGain = buyPrice ? nominal - buyPrice : 0;
  return { couponAmount, periods, totalCoupons, capitalGain };
}

type Props = {
  onSave: (record: SimulationRecord) => void;
  recordToLoad?: SimulationRecord | null;
  mockTitres?: Titre[]; // optionnel pour préremplir
};

const SimulateurForm: React.FC<Props> = ({ onSave, recordToLoad, mockTitres = [] }) => {
  // Instrument
  const [instrument, setInstrument] = useState<"BTA" | "OTA">("BTA");

  // BTA states (avec lazy init pour btaRate à partir de mockTitres)
  const computeInitialBtaRate = () => {
    try {
      const ex =
        mockTitres.find((t) => t.type === "BTA" && t.maturity_months === 6) ??
        mockTitres.find((t) => t.type === "BTA");
      if (ex?.yield_rate) {
        const parsed = Number(String(ex.yield_rate).replace(",", ".").replace("%", ""));
        if (!Number.isNaN(parsed)) return parsed;
      }
    } catch {
      // ignore parsing errors, fallback below
    }
    return 6.95;
  };

  const [btaInputMode, setBtaInputMode] = useState<"cash" | "nominal">("nominal");
  const [btaInputAmount, setBtaInputAmount] = useState<number>(1_000_000);
  const [btaRate, setBtaRate] = useState<number>(() => computeInitialBtaRate());
  const [btaWeeks, setBtaWeeks] = useState<number>(13);

  // OTA states
  const [otaNominal, setOtaNominal] = useState<number>(1_000_000);
  const [otaCoupon, setOtaCoupon] = useState<number>(6.25);
  const [otaYears, setOtaYears] = useState<number>(2);
  const [otaInputMode, setOtaInputMode] = useState<"nominal" | "cash">("nominal");
  const [otaBuyPrice, setOtaBuyPrice] = useState<number>(1_000_000);

  // Si on charge une simulation (recordToLoad), on ne setState que si nécessaire
  useEffect(() => {
    if (!recordToLoad) return;

    // instrument
    if (recordToLoad.instrument !== instrument) {
      setInstrument(recordToLoad.instrument);
    }

    if (recordToLoad.instrument === "BTA") {
      const inputs = recordToLoad.inputs as BtaInputs;
      if (inputs) {
        if (inputs.mode !== btaInputMode) setBtaInputMode(inputs.mode);
        if (inputs.inputAmount !== btaInputAmount) setBtaInputAmount(inputs.inputAmount);
        if (inputs.rate !== btaRate) setBtaRate(inputs.rate);
        if (inputs.weeks !== btaWeeks) setBtaWeeks(inputs.weeks);
      }
    } else {
      const inputs = recordToLoad.inputs as OtaInputs;
      if (inputs) {
        if (inputs.nominal !== otaNominal) setOtaNominal(inputs.nominal);
        if (inputs.coupon !== otaCoupon) setOtaCoupon(inputs.coupon);
        if (inputs.years !== otaYears) setOtaYears(inputs.years);
        if (inputs.buyPrice !== undefined) {
          if (otaInputMode !== "cash") setOtaInputMode("cash");
          if (otaBuyPrice !== inputs.buyPrice) setOtaBuyPrice(inputs.buyPrice);
        } else {
          if (otaInputMode !== "nominal") setOtaInputMode("nominal");
          if (otaBuyPrice !== inputs.nominal) setOtaBuyPrice(inputs.nominal);
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recordToLoad]); // volontairement minimal : nous comparons avant de setter

  // Calculs memoisés
  const btaResults = useMemo(() => {
    const days = weeksToDays(btaWeeks);
    if (btaInputMode === "cash") {
      return calcBTAFromCash({ cash: btaInputAmount, tauxAnnuelPct: btaRate, dureeJours: days });
    }
    return calcBTAFromNominal({ nominal: btaInputAmount, tauxAnnuelPct: btaRate, dureeJours: days });
  }, [btaWeeks, btaRate, btaInputMode, btaInputAmount]);

  const otaResults = useMemo(() => {
    return calcOTA({ nominal: otaNominal, couponPct: otaCoupon, years: otaYears, freq: 1 });
  }, [otaNominal, otaCoupon, otaYears]);

  // sauvegarde
  const handleSaveCurrent = () => {
    const id = uid();
    const createdAt = new Date().toISOString();

    if (instrument === "BTA") {
      const rec: SimulationRecord = {
        id,
        instrument: "BTA",
        createdAt,
        inputs: {
          mode: btaInputMode,
          inputAmount: btaInputAmount,
          weeks: btaWeeks,
          rate: btaRate,
        } as BtaInputs,
        results: {
          nominal: fmt(btaResults.nominal),
          interets: fmt(btaResults.interets),
          prix: fmt(btaResults.prix),
          dureeJours: weeksToDays(btaWeeks),
        } as Record<string, string | number>,
      };
      onSave(rec);
    } else {
      const buyPrice = otaInputMode === "cash" ? otaBuyPrice : otaNominal;
      const rec: SimulationRecord = {
        id,
        instrument: "OTA",
        createdAt,
        inputs: {
          nominal: otaNominal,
          coupon: otaCoupon,
          years: otaYears,
          freq: 1,
          buyPrice: otaInputMode === "cash" ? otaBuyPrice : undefined,
        } as OtaInputs,
        results: {
          couponAmount: fmt(otaResults.couponAmount),
          totalCoupons: fmt(otaResults.totalCoupons),
          periods: otaResults.periods,
          buyPrice: fmt(buyPrice),
        } as Record<string, string | number>,
      };
      onSave(rec);
    }
  };

  return (
    <section className="bg-white rounded-lg shadow p-6 border">
      <h2 className="text-xl font-bold text-gray-800">Simulateur d&apos;investissement (Congo / CEMAC)</h2>

      {/* choix instrument */}
      <div className="mt-4 flex gap-2 border-b pb-4">
        <button
          onClick={() => setInstrument("BTA")}
          className={`px-4 py-2 rounded-md font-semibold text-sm ${
            instrument === "BTA" ? "bg-blue-600 text-white" : "bg-gray-100 text-slate-700 hover:bg-gray-200"
          }`}
        >
          BTA
        </button>
        <button
          onClick={() => setInstrument("OTA")}
          className={`px-4 py-2 rounded-md font-semibold text-sm ${
            instrument === "OTA" ? "bg-blue-600 text-white" : "bg-gray-100 text-slate-700 hover:bg-gray-200"
          }`}
        >
          OTA
        </button>
      </div>

      {/* BTA */}
      {instrument === "BTA" && (
        <div className="mt-6">
          <h3 className="font-semibold text-gray-700 mb-4">Caractéristiques de votre placement (BTA)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {/* Mode d'entrée : montant investi vs nominal */}
              <div className="flex items-center gap-3">
                <label
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded border ${
                    btaInputMode === "cash" ? "bg-green-600 text-white border-green-600" : "bg-white text-gray-600"
                  }`}
                >
                  <input
                    type="radio"
                    name="btaMode"
                    checked={btaInputMode === "cash"}
                    onChange={() => setBtaInputMode("cash")}
                    className="form-radio"
                  />
                  <span className="text-sm">Montant investi (cash)</span>
                </label>
                <label
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded border ${
                    btaInputMode === "nominal" ? "bg-green-600 text-white border-green-600" : "bg-white text-gray-600"
                  }`}
                >
                  <input
                    type="radio"
                    name="btaMode"
                    checked={btaInputMode === "nominal"}
                    onChange={() => setBtaInputMode("nominal")}
                    className="form-radio"
                  />
                  <span className="text-sm">Valeur nominale</span>
                </label>
              </div>

              <label className="block text-gray-600">
                <span className="text-sm text-slate-600">Montant ({btaInputMode === "cash" ? "cash payé" : "valeur nominale"})</span>
                <input
                  type="number"
                  value={btaInputAmount}
                  onChange={(e) => setBtaInputAmount(Number(e.target.value || 0))}
                  className="mt-1 w-full border rounded px-3 py-2 text-sm"
                />
              </label>

              <label className="block text-gray-600">
                <span className="text-sm text-slate-600">Taux moyen pondéré annuel (%)</span>
                <input
                  type="number"
                  step="0.01"
                  value={btaRate}
                  onChange={(e) => setBtaRate(Number(e.target.value || 0))}
                  className="mt-1 w-full border rounded px-3 py-2 text-sm"
                />
              </label>

              <label className="block text-gray-600">
                <span className="text-sm text-slate-600">Échéance (semaines)</span>
                <select value={btaWeeks} onChange={(e) => setBtaWeeks(Number(e.target.value))} className="mt-1 w-full border rounded px-3 py-2 text-sm">
                  <option value={13}>13 semaines</option>
                  <option value={26}>26 semaines</option>
                  <option value={52}>52 semaines</option>
                </select>
              </label>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-800">Résultats de votre placement</h3>
              <div className="mt-4 space-y-3 text-sm text-slate-700">
                <div>
                  <div className="text-xs text-slate-500">Intérêts (précomptés)</div>
                  <div className="text-lg font-bold text-green-700">{fmt(btaResults.interets)} FCFA</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Montant net à payer</div>
                  <div className="text-lg font-bold text-blue-700">{fmt(btaResults.prix)} FCFA</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Valeur nominale à l&apos;échéance</div>
                  <div className="text-sm">{fmt(btaResults.nominal)} FCFA</div>
                </div>
                <div className="text-xs text-slate-500">Durée : {weeksToDays(btaWeeks)} jours ({btaWeeks} semaines)</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* OTA */}
      {instrument === "OTA" && (
        <div className="mt-6">
          <h3 className="font-semibold text-gray-700 mb-4">Caractéristiques de votre placement (OTA)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="block">
                <span className="text-sm text-slate-600">Montant à placer (valeur nominale, FCFA)</span>
                <input type="number" value={otaNominal} onChange={(e) => setOtaNominal(Number(e.target.value || 0))} className="mt-1 w-full border rounded px-3 py-2 text-sm" />
              </label>

              <label className="block">
                <span className="text-sm text-slate-600">Taux d&apos;intérêt (coupon annuel, %)</span>
                <input type="number" step="0.01" value={otaCoupon} onChange={(e) => setOtaCoupon(Number(e.target.value || 0))} className="mt-1 w-full border rounded px-3 py-2 text-sm" />
              </label>

              <label className="block">
                <span className="text-sm text-slate-600">Maturité (années)</span>
                <input type="number" value={otaYears} onChange={(e) => setOtaYears(Number(e.target.value || 0))} className="mt-1 w-full border rounded px-3 py-2 text-sm" />
              </label>

              {/* Mode affichage / prix payé */}
              <div className="mt-2">
                <div className="text-sm text-slate-600 mb-2">Mode d&apos;affichage / Achat</div>
                <div className="flex gap-2">
                  <label className={`inline-flex items-center gap-2 px-3 py-1 rounded border ${otaInputMode === "nominal" ? "bg-green-600 text-white border-green-600" : "bg-white"}`}>
                    <input type="radio" checked={otaInputMode === "nominal"} onChange={() => { setOtaInputMode("nominal"); setOtaBuyPrice(otaNominal); }} className="form-radio" />
                    <span className="text-sm">Achat au nominal</span>
                  </label>
                  <label className={`inline-flex items-center gap-2 px-3 py-1 rounded border ${otaInputMode === "cash" ? "bg-green-600 text-white border-green-600" : "bg-white"}`}>
                    <input type="radio" checked={otaInputMode === "cash"} onChange={() => setOtaInputMode("cash")} className="form-radio" />
                    <span className="text-sm">Prix payé (cash)</span>
                  </label>
                </div>

                <div className="mt-2">
                  <label className="block">
                    <span className="text-sm text-slate-600">Prix payé (FCFA)</span>
                    <input
                      type="number"
                      value={otaInputMode === "cash" ? otaBuyPrice : otaNominal}
                      onChange={(e) => setOtaBuyPrice(Number(e.target.value || 0))}
                      disabled={otaInputMode !== "cash"}
                      className="mt-1 w-full border rounded px-3 py-2 text-sm"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h3 className="font-semibold text-green-800">Résultats de votre placement</h3>
              <div className="mt-4 space-y-3 text-sm text-slate-700">
                <div>
                  <div className="text-xs text-slate-500">Coupon annuel à recevoir</div>
                  <div className="text-lg font-bold text-blue-700">{fmt(otaResults.couponAmount)} FCFA</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Total des coupons sur la durée</div>
                  <div className="text-lg font-bold text-green-700">{fmt(otaResults.totalCoupons)} FCFA</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Nombre de périodes</div>
                  <div className="text-sm">{otaResults.periods}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Prix considéré</div>
                  <div className="text-sm">{fmt(otaInputMode === "cash" ? otaBuyPrice : otaNominal)} FCFA ({otaInputMode === "cash" ? "prix payé" : "achat au nominal"})</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 border-t pt-4 flex items-center justify-between">
        <div className="text-sm text-slate-600">Les montants sont exprimés en FCFA. Calculs indicatifs.</div>
        <div className="flex gap-3">
          <button onClick={handleSaveCurrent} className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm shadow">
            Enregistrer la simulation
          </button>
        </div>
      </div>
    </section>
  );
};

export default SimulateurForm;
