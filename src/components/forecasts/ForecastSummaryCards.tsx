import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { ForecastSummary } from '../../types/forecast';

interface ForecastSummaryCardsProps {
  summary: ForecastSummary;
  date: string;
}

export const ForecastSummaryCards: React.FC<ForecastSummaryCardsProps> = ({ summary, date }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Expected High Card */}
      <div className="bg-white border-l-[6px] border-error rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start mb-6">
          <div>
            <span className="text-[10px] font-bold text-zinc-400 block tracking-widest uppercase mb-1 whitespace-nowrap">
              EXPECTED HIGH ({date})
            </span>
            <span className="price-display text-error text-3xl">
              Rp {summary.expectedHigh.toLocaleString('id-ID')}
            </span>
          </div>
          <div className="p-3 bg-red-50 rounded-xl text-error">
            <TrendingUp size={24} />
          </div>
        </div>
        <p className="text-sm text-zinc-600 font-medium leading-relaxed">
          Risk Factor: <span className="text-error font-bold tracking-tight">{summary.riskFactor}</span> - Rain season may
          impact harvest logistics in Sumatera Barat.
        </p>
      </div>

      {/* Expected Low Card */}
      <div className="bg-white border-l-[6px] border-primary rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start mb-6">
          <div>
            <span className="text-[10px] font-bold text-zinc-400 block tracking-widest uppercase mb-1 whitespace-nowrap">
              EXPECTED LOW ({date})
            </span>
            <span className="price-display text-primary text-3xl">
              Rp {summary.expectedLow.toLocaleString('id-ID')}
            </span>
          </div>
          <div className="p-3 bg-primary/5 rounded-xl text-primary">
            <TrendingDown size={24} />
          </div>
        </div>
        <p className="text-sm text-zinc-600 font-medium leading-relaxed">
          Confidence Interval: <span className="text-primary font-bold tracking-tight">{summary.confidenceInterval}%</span> -
          Based on stable supply from local Pekanbaru farmer hubs.
        </p>
      </div>
    </div>
  );
};
