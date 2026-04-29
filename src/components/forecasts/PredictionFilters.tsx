import React from 'react';
import { ChevronDown } from 'lucide-react';
import type { TimeHorizon } from '../../types/forecast';

interface PredictionFiltersProps {
  commodity: string;
  onCommodityChange: (value: string) => void;
  horizon: TimeHorizon;
  onHorizonChange: (horizon: TimeHorizon) => void;
  market: string;
  onMarketChange: (market: string) => void;
}

export const PredictionFilters: React.FC<PredictionFiltersProps> = ({
  commodity,
  onCommodityChange,
  horizon,
  onHorizonChange,
  market,
  onMarketChange,
}) => {
  const markets = ['Pasar Bawah', 'Pasar Cik Puan', 'Pasar Arengka'];
  const commodities = ['Cabai Merah Keriting', 'Beras Premium', 'Bawang Merah', 'Daging Ayam'];

  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-zinc-100">
      <h2 className="headline-md text-primary mb-8">Prediction Filters</h2>
      <div className="space-y-8">
        {/* Commodity Select */}
        <div>
          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block mb-3">
            COMMODITY TYPE
          </label>
          <div className="relative">
            <select
              value={commodity}
              onChange={(e) => onCommodityChange(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-100 rounded-xl px-5 py-3 text-sm appearance-none focus:ring-2 focus:ring-primary focus:border-primary font-medium"
            >
              {commodities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400" size={18} />
          </div>
        </div>

        {/* Time Range */}
        <div>
          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block mb-3">
            FORECAST HORIZON
          </label>
          <div className="grid grid-cols-3 gap-3">
            {(['7D', '30D', '90D'] as TimeHorizon[]).map((h) => (
              <button
                key={h}
                onClick={() => onHorizonChange(h)}
                className={`py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer active:scale-95 ${
                  horizon === h
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'border border-zinc-100 hover:bg-zinc-50'
                }`}
              >
                {h}
              </button>
            ))}
          </div>
        </div>

        {/* Market Location */}
        <div>
          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block mb-3">
            MARKET LOCATION
          </label>
          <div className="space-y-3">
            {markets.map((m, i) => (
              <label
                key={m}
                className="flex items-center gap-3 p-4 rounded-xl hover:bg-zinc-50 cursor-pointer border border-transparent hover:border-zinc-100 transition-all"
              >
                <input
                  type="radio"
                  name="market"
                  value={m}
                  checked={market === m}
                  onChange={(e) => onMarketChange(e.target.value)}
                  className="w-4 h-4 text-primary focus:ring-primary border-zinc-300 transition-all"
                />
                <span className="text-sm font-semibold text-zinc-700">{m}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <button className="w-full mt-10 bg-secondary text-white py-4 rounded-xl font-bold shadow-xl shadow-secondary/20 hover:opacity-90 transition-all active:scale-[0.98] cursor-pointer">
        Recalculate Model
      </button>
    </div>
  );
};
