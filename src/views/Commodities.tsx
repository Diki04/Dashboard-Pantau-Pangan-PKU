import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import { TrendingUp, TrendingDown, Filter, Download, Calendar } from 'lucide-react';

export default function Commodities(): React.ReactNode {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter'>('month');

  // Dummy data for commodity prices over time
  const priceData = [
    { date: 'Jan', cabai: 45000, bawang: 28000, beras: 14500, minyak: 12000 },
    { date: 'Feb', cabai: 48000, bawang: 30000, beras: 14800, minyak: 12500 },
    { date: 'Mar', cabai: 52000, bawang: 32000, beras: 15200, minyak: 13000 },
    { date: 'Apr', cabai: 48500, bawang: 31000, beras: 15000, minyak: 12800 },
    { date: 'May', cabai: 55000, bawang: 35000, beras: 15500, minyak: 13500 },
    { date: 'Jun', cabai: 58000, bawang: 38000, beras: 16000, minyak: 14000 },
  ];

  // Comparison data by market
  const marketComparison = [
    { market: 'Pasar Bawah', cabai: 48500, bawang: 31000, telur: 24000, daging: 85000 },
    { market: 'Pasar Pusat', cabai: 49000, bawang: 31500, telur: 24500, daging: 86000 },
    { market: 'Pasar Kodim', cabai: 47500, bawang: 30500, telur: 23500, daging: 84000 },
    { market: 'Pasar Cik Puan', cabai: 48000, bawang: 30800, telur: 24200, daging: 85500 },
  ];

  // Commodity stats
  const commodityStats = [
    {
      name: 'Cabai Merah',
      icon: '🌶️',
      current: 48500,
      prev: 46500,
      trend: '+4.2%',
      vol: '245 ton',
      forecast: 'Naik',
      color: 'text-error',
    },
    {
      name: 'Bawang Merah',
      icon: '🧅',
      current: 31000,
      prev: 32500,
      trend: '-4.6%',
      vol: '156 ton',
      forecast: 'Turun',
      color: 'text-green-600',
    },
    {
      name: 'Beras Premium',
      icon: '🌾',
      current: 15000,
      prev: 15200,
      trend: '-1.3%',
      vol: '1.2K ton',
      forecast: 'Stabil',
      color: 'text-blue-600',
    },
    {
      name: 'Minyak Goreng',
      icon: '🫗',
      current: 12800,
      prev: 13000,
      trend: '-1.5%',
      vol: '450 ton',
      forecast: 'Naik',
      color: 'text-yellow-600',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="headline-lg text-primary text-3xl">Commodity Price Analysis</h1>
          <p className="text-zinc-500 mt-2">Track price trends across Pekanbaru markets</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-zinc-200 rounded-xl hover:border-primary hover:bg-zinc-50 active:scale-95 transition-all cursor-pointer">
            <Filter size={18} /> Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90 active:scale-95 transition-all cursor-pointer">
            <Download size={18} /> Export
          </button>
        </div>
      </div>

      {/* Commodity Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {commodityStats.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">{stat.icon}</span>
              <span
                className={`text-xs font-bold px-2 py-1 rounded-full ${
                  stat.forecast === 'Naik'
                    ? 'bg-red-50 text-error'
                    : stat.forecast === 'Turun'
                      ? 'bg-green-50 text-green-700'
                      : 'bg-blue-50 text-blue-700'
                }`}
              >
                {stat.forecast}
              </span>
            </div>
            <h3 className="font-bold text-zinc-900 mb-2">{stat.name}</h3>
            <div className="space-y-2 mb-4">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-zinc-900">Rp {(stat.current / 1000).toFixed(0)}K</span>
                <span className={`text-xs font-bold flex items-center gap-1 ${stat.color}`}>
                  {stat.trend.includes('+') ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {stat.trend}
                </span>
              </div>
              <p className="text-xs text-zinc-500">Vol: {stat.vol}</p>
            </div>
            <div className="pt-3 border-t border-zinc-100">
              <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">vs Kemarin</p>
              <p className="text-sm text-zinc-600">Rp {(stat.prev / 1000).toFixed(0)}K</p>
            </div>
          </div>
        ))}
      </div>

      {/* Time Range Selector */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 flex gap-3">
        <button
          onClick={() => setTimeRange('week')}
          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer active:scale-95 ${
            timeRange === 'week'
              ? 'bg-primary text-white shadow-lg shadow-primary/20'
              : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
          }`}
        >
          7 Days
        </button>
        <button
          onClick={() => setTimeRange('month')}
          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer active:scale-95 ${
            timeRange === 'month'
              ? 'bg-primary text-white shadow-lg shadow-primary/20'
              : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
          }`}
        >
          1 Month
        </button>
        <button
          onClick={() => setTimeRange('quarter')}
          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer active:scale-95 ${
            timeRange === 'quarter'
              ? 'bg-primary text-white shadow-lg shadow-primary/20'
              : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
          }`}
        >
          3 Months
        </button>
      </div>

      {/* Price Trend Chart */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100">
        <h2 className="headline-md text-primary text-xl mb-6">Price Trends Over Time</h2>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={priceData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="date" />
              <YAxis tickFormatter={(val: number) => `${val / 1000}K`} />
              <Tooltip formatter={(val: any) => `Rp ${(val / 1000).toFixed(0)}K`} />
              <Legend />
              <Line
                type="monotone"
                dataKey="cabai"
                stroke="#b3261e"
                name="Cabai Merah"
                strokeWidth={2}
                dot={false}
                isAnimationActive
              />
              <Line
                type="monotone"
                dataKey="bawang"
                stroke="#964900"
                name="Bawang Merah"
                strokeWidth={2}
                dot={false}
                isAnimationActive
              />
              <Line
                type="monotone"
                dataKey="beras"
                stroke="#00450d"
                name="Beras Premium"
                strokeWidth={2}
                dot={false}
                isAnimationActive
              />
              <Line
                type="monotone"
                dataKey="minyak"
                stroke="#f5a623"
                name="Minyak Goreng"
                strokeWidth={2}
                dot={false}
                isAnimationActive
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Market Comparison */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100">
        <h2 className="headline-md text-primary text-xl mb-6">Price Comparison by Market</h2>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={marketComparison} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="market" />
              <YAxis tickFormatter={(val: number) => `${val / 1000}K`} />
              <Tooltip formatter={(val: any) => `Rp ${(val / 1000).toFixed(0)}K`} />
              <Legend />
              <Bar dataKey="cabai" fill="#b3261e" name="Cabai Merah" radius={[8, 8, 0, 0]} />
              <Bar dataKey="bawang" fill="#964900" name="Bawang Merah" radius={[8, 8, 0, 0]} />
              <Bar dataKey="telur" fill="#6b7280" name="Telur Ayam" radius={[8, 8, 0, 0]} />
              <Bar dataKey="daging" fill="#00450d" name="Daging Ayam" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100">
          <h3 className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest mb-2">Highest Commodity</h3>
          <p className="headline-md text-2xl text-error mb-2">Daging Ayam</p>
          <p className="text-sm text-zinc-600">Rp 85.000 / kg</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100">
          <h3 className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest mb-2">Lowest Commodity</h3>
          <p className="headline-md text-2xl text-primary mb-2">Minyak Goreng</p>
          <p className="text-sm text-zinc-600">Rp 12.800 / ltr</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100">
          <h3 className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest mb-2">Most Volatile</h3>
          <p className="headline-md text-2xl text-secondary mb-2">Cabai Merah</p>
          <p className="text-sm text-zinc-600">Variation: ±12%</p>
        </div>
      </div>
    </div>
  );
}
