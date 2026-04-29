import React from 'react';
import { Package, Zap, Egg, Droplet, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';
import type { Market } from './marketData';

interface InventoryTableProps {
  markets: Market[];
  selectedMarket?: Market;
}

const getIconForCommodity = (name: string) => {
  if (name.toLowerCase().includes('beras')) return <Package size={18} />;
  if (name.toLowerCase().includes('cabai')) return <Zap size={18} />;
  if (name.toLowerCase().includes('telur') || name.toLowerCase().includes('ayam')) return <Egg size={18} />;
  if (name.toLowerCase().includes('minyak')) return <Droplet size={18} />;
  return <Package size={18} />;
};

const getStatusStyles = (status: 'High' | 'Medium' | 'Low') => {
  switch (status) {
    case 'High':
      return { bg: 'bg-green-50', text: 'text-green-700', icon: <CheckCircle size={16} /> };
    case 'Medium':
      return { bg: 'bg-orange-50', text: 'text-orange-700', icon: <TrendingUp size={16} /> };
    case 'Low':
      return { bg: 'bg-red-50', text: 'text-red-700', icon: <AlertTriangle size={16} /> };
  }
};

export const InventoryTable: React.FC<InventoryTableProps> = ({ markets, selectedMarket }) => {
  const displayMarkets = selectedMarket ? [selectedMarket] : markets;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-100 bg-zinc-50">
              <th className="text-left px-6 py-4 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                Commodity
              </th>
              <th className="text-left px-6 py-4 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                Market
              </th>
              <th className="text-left px-6 py-4 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                Volume
              </th>
              <th className="text-left px-6 py-4 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                Status
              </th>
              <th className="text-left px-6 py-4 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                Trend
              </th>
            </tr>
          </thead>
          <tbody>
            {displayMarkets.map((market) =>
              market.commodities.map((commodity, idx) => {
                const styles = getStatusStyles(commodity.status);
                return (
                  <tr
                    key={`${market.id}-${idx}`}
                    className="border-b border-zinc-100 hover:bg-zinc-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-zinc-100 rounded-lg">{getIconForCommodity(commodity.name)}</div>
                        <span className="font-semibold text-zinc-900">{commodity.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-zinc-600">{market.name}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-zinc-900">
                      {commodity.volume} {commodity.unit}
                    </td>
                    <td className="px-6 py-4">
                      <div
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg font-semibold text-xs ${styles.bg} ${styles.text}`}
                      >
                        {styles.icon}
                        {commodity.status}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-zinc-600">{commodity.trend}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
