import React from 'react';
import { TrendingUp, Clock } from 'lucide-react';
import type { PriceStability } from '../../types/forecast';

interface HeaderStatsProps {
  currentPrice: number;
  priceChange: number;
  lastUpdated: string;
  market: string;
  stability: PriceStability;
  imageUrl?: string;
}

export const HeaderStats: React.FC<HeaderStatsProps> = ({
  currentPrice,
  priceChange,
  lastUpdated,
  market,
  stability,
  imageUrl,
}) => {
  const stabilityColor: Record<PriceStability, string> = {
    Low: 'text-error',
    Moderate: 'text-secondary',
    High: 'text-green-600',
  };

  const stabilityBgColor: Record<PriceStability, string> = {
    Low: 'bg-red-50',
    Moderate: 'bg-orange-50',
    High: 'bg-green-50',
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Price Card */}
      <div className="md:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-3">
          <span className="text-[10px] font-bold text-zinc-400 block tracking-widest uppercase">
            CURRENT AVG. PRICE
          </span>
          <div className="flex items-baseline gap-3">
            <span className="price-display text-primary text-4xl">
              Rp {currentPrice.toLocaleString('id-ID')}
            </span>
            <span
              className={`text-sm font-bold flex items-center gap-1 leading-none py-1 px-2 rounded-lg ${
                priceChange >= 0 ? 'bg-secondary-fixed text-secondary' : 'bg-error/10 text-error'
              }`}
            >
              <TrendingUp size={14} /> {priceChange > 0 ? '+' : ''}{priceChange.toFixed(1)}%
            </span>
          </div>
          <p className="text-xs text-on-surface-variant/70 mt-2 flex items-center gap-2">
            <Clock size={12} /> Last updated: {lastUpdated} at {market}
          </p>
        </div>
        {imageUrl && (
          <div className="hidden sm:block p-2 bg-zinc-50 rounded-2xl border border-zinc-100">
            <img
              alt="Commodity"
              className="h-20 w-32 object-cover rounded-xl shadow-sm"
              src={imageUrl}
              referrerPolicy="no-referrer"
            />
          </div>
        )}
      </div>

      {/* Price Stability Card */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-zinc-100 flex flex-col items-center justify-center text-center">
        <span className="text-[10px] font-bold text-zinc-400 block tracking-widest uppercase mb-4">
          Price Stability
        </span>
        <div className="relative w-24 h-12 overflow-hidden flex items-end justify-center mb-4">
          <div className="absolute w-24 h-24 border-[10px] border-zinc-100 rounded-full" />
          <div className={`absolute w-24 h-24 border-[10px] rounded-full clip-path-half rotate-[135deg] ${stabilityColor[stability]}`} />
        </div>
        <span className={`headline-md text-xl ${stabilityColor[stability]}`}>{stability}</span>
      </div>
    </div>
  );
};
