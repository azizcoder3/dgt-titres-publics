"use client";
import React from "react";
import type { BtaInputs, OtaInputs } from "./SimulateurForm";

export type SimulationRecord = {
  id: string;
  instrument: "BTA" | "OTA";
  inputs: BtaInputs | OtaInputs;
  results: Record<string, string | number>;
  createdAt: string;
};

type Props = {
  list: SimulationRecord[];
  onLoad: (rec: SimulationRecord) => void;
  onDelete: (id: string) => void;
  onClear: () => void;
};

const SimulationHistory: React.FC<Props> = ({ list, onLoad, onDelete, onClear }) => {
  return (
    <aside className="w-full bg-white rounded-lg shadow p-4 border">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-slate-800">Historique des simulations</h3>
        {list.length > 0 && (
          <button onClick={onClear} className="text-xs text-red-600 hover:underline">Tout effacer</button>
        )}
      </div>

      {list.length === 0 ? (
        <div className="text-sm text-slate-500 text-center py-8 border-t">Aucune simulation enregistrée.</div>
      ) : (
        <ul className="space-y-2 max-h-96 overflow-auto border-t pt-2">
          {list.map((item) => (
            <li key={item.id} className="flex items-start justify-between gap-2 p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <button onClick={() => onLoad(item)} className="text-left w-full">
                <div className="text-sm font-semibold text-slate-800">
                  {item.instrument} — {new Date(item.createdAt).toLocaleDateString("fr-FR")}
                </div>
                <div className="text-xs text-slate-500 truncate mt-1">
                  {Object.entries(item.results).slice(0, 2).map(([k, v]) => `${k}: ${v}`).join(" • ")}
                </div>
              </button>
              <button onClick={() => onDelete(item.id)} className="text-xs text-red-500 hover:text-red-700 shrink-0 p-1">Suppr</button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
};

export default SimulationHistory;