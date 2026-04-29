import React from 'react';
import { Download, Activity } from 'lucide-react';

export const HistoricalReportCallout: React.FC = () => {
  return (
    <div className="bg-primary-container text-white rounded-2xl p-8 shadow-xl relative overflow-hidden group">
      <div className="relative z-10">
        <h3 className="headline-md text-xl mb-3">Historical Report</h3>
        <p className="text-sm opacity-80 mb-6 font-medium leading-relaxed">
          Download the last 12 months of price volatility data for analysis.
        </p>
        <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md px-5 py-3 rounded-xl flex items-center gap-2 text-xs font-extrabold transition-all border border-white/10 uppercase tracking-wider cursor-pointer active:scale-95">
          <Download size={14} /> Export CSV
        </button>
      </div>
      <div className="absolute -bottom-6 -right-6 text-white/5 opacity-40 group-hover:scale-110 transition-transform duration-700">
        <Activity size={120} />
      </div>
    </div>
  );
};
