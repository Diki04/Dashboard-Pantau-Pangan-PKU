import React, { useState } from 'react';
import { Store, Download, RefreshCw, CheckCircle, AlertTriangle } from 'lucide-react';
import { InteractiveMap } from '../components/market/InteractiveMap';
import { InventoryTable } from '../components/market/InventoryTable';
import { MARKETS_DATA } from '../components/market/marketData';
import type { Market } from '../components/market/marketData';

export default function MarketMap(): React.ReactNode {
  const [selectedMarket, setSelectedMarket] = useState<Market | undefined>(MARKETS_DATA[0]);
  const [filterCommodity, setFilterCommodity] = useState<string>('All Commodities');

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-zinc-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            <Store size={24} />
          </div>
          <h1 className="headline-md">Market Inventory Monitor</h1>
        </div>
        <div className="flex flex-wrap gap-3">
            <select className="bg-zinc-50 border border-zinc-100 rounded-xl px-4 py-2.5 text-sm font-semibold focus:ring-2 focus:ring-primary cursor-pointer">
            <option>All Markets</option>
            {MARKETS_DATA.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
          <select
            value={filterCommodity}
            onChange={(e) => setFilterCommodity(e.target.value)}
            className="bg-zinc-50 border border-zinc-100 rounded-xl px-4 py-2.5 text-sm font-semibold focus:ring-2 focus:ring-primary cursor-pointer"
          >
            <option>All Commodities</option>
            <option>Beras (Premium)</option>
            <option>Cabai Merah</option>
            <option>Telur Ayam</option>
            <option>Minyak Goreng</option>
          </select>
          <button className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:opacity-90 active:scale-95 transition-all cursor-pointer">
            <Download size={18} /> Export CSV
          </button>
        </div>
      </div>

      {/* Main Map/List Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px]">
        {/* Map View */}
        <div className="lg:col-span-8 bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden">
          <InteractiveMap markets={MARKETS_DATA} onMarketSelect={setSelectedMarket} selectedMarketId={selectedMarket?.id} />
        </div>

        {/* Inventory Table */}
        <div className="lg:col-span-4 flex flex-col bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden">
          <div className="p-5 border-b border-zinc-100 flex items-center justify-between bg-zinc-50">
            <h3 className="headline-md text-lg">Selected Market Details</h3>
              <button className="p-2 text-zinc-400 hover:text-primary transition-colors cursor-pointer active:scale-90">
              <RefreshCw size={18} />
            </button>
          </div>
          {selectedMarket && (
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <div className="space-y-2 mb-6">
                <h4 className="text-sm font-bold text-zinc-900">{selectedMarket.name}</h4>
                <p className="text-xs text-zinc-500">{selectedMarket.address}</p>
              </div>

              <div className="border-t border-zinc-100 pt-4">
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3">Commodities</p>
                <div className="space-y-3">
                  {selectedMarket.commodities.map((c, idx) => (
                    <div key={idx} className="p-3 bg-zinc-50 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-sm font-semibold text-zinc-900">{c.name}</span>
                        <span
                          className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${
                            c.status === 'High'
                              ? 'bg-green-100 text-green-700'
                              : c.status === 'Medium'
                                ? 'bg-orange-100 text-orange-700'
                                : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {c.status}
                        </span>
                      </div>
                      <p className="text-[10px] text-zinc-600 mb-1">Volume: {c.volume} {c.unit}</p>
                      <p className="text-[10px] text-zinc-600">Trend: {c.trend}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          <div className="p-5 bg-zinc-50 border-t border-zinc-100">
              <button className="w-full py-3 bg-white border border-zinc-200 rounded-xl text-xs font-bold text-zinc-600 hover:bg-zinc-100 transition-colors shadow-sm cursor-pointer active:scale-95">
              View Full Inventory Report
            </button>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <InventoryTable markets={MARKETS_DATA} selectedMarket={selectedMarket} />

      {/* Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 flex items-start gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center shrink-0">
            <CheckCircle className="text-green-600" size={24} />
          </div>
          <div>
            <h4 className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mb-1">Stock Integrity</h4>
            <p className="headline-md text-2xl">94.2%</p>
            <p className="text-[10px] text-zinc-500 mt-2 font-medium">Overall availability across 3 markets</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 flex items-start gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
            <RefreshCw className="text-orange-600" size={24} />
          </div>
          <div>
            <h4 className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mb-1">Average Restock</h4>
            <p className="headline-md text-2xl">1.8 Days</p>
            <p className="text-[10px] text-zinc-500 mt-2 font-medium">Time to replenish critical levels</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 flex items-start gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center shrink-0">
            <AlertTriangle className="text-error" size={24} />
          </div>
          <div>
            <h4 className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mb-1">Active Alerts</h4>
            <p className="headline-md text-2xl text-error">02 Items</p>
            <p className="text-[10px] text-zinc-500 mt-2 font-medium">Attention required at Pasar Kodim</p>
          </div>
        </div>
      </div>
    </div>
  );
}
