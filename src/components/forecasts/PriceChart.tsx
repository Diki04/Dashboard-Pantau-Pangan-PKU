import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import type { ProcessedChartData } from '../../types/forecast';

interface PriceChartProps {
  data: ProcessedChartData[];
  title: string;
  subtitle: string;
}

export const PriceChart: React.FC<PriceChartProps> = ({ data, title, subtitle }) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-zinc-100">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
        <div>
          <h2 className="headline-lg text-primary text-2xl">{title}</h2>
          <p className="text-sm text-zinc-500 font-medium mt-1">{subtitle}</p>
        </div>
        <div className="flex gap-6 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-xs font-bold text-zinc-600">Historical</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-secondary border-2 border-white shadow-sm" />
            <span className="text-xs font-bold text-zinc-600">Predicted</span>
          </div>
        </div>
      </div>

      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
            <defs>
              <linearGradient id="colorHist" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00450d" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#00450d" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#964900" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#964900" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: '#9ca3af', fontWeight: 600 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: '#9ca3af', fontWeight: 600 }}
              tickFormatter={(val: number) => `${val}k`}
            />
            <Tooltip
              contentStyle={{
                borderRadius: '12px',
                border: 'none',
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
              }}
              labelStyle={{ fontWeight: 'bold', color: '#00450d' }}
            />
            <ReferenceLine
              x="Today"
              stroke="#9ca3af"
              strokeDasharray="3 3"
              label={{ position: 'top', value: 'TODAY', fill: '#1f2937', fontSize: 10, fontWeight: 'bold' }}
            />

            {/* Upper/Lower bound corridors */}
            <Area
              type="monotone"
              dataKey="upper"
              stroke="none"
              fill="#ffdcc6"
              fillOpacity={0.2}
              strokeDasharray="5 5"
            />
            <Area
              type="monotone"
              dataKey="lower"
              stroke="none"
              fill="#ffdcc6"
              fillOpacity={0.2}
              strokeDasharray="5 5"
            />

            <Area
              type="monotone"
              dataKey="history"
              stroke="#00450d"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorHist)"
              isAnimationActive
            />
            <Area
              type="monotone"
              dataKey="prediction"
              stroke="#964900"
              strokeWidth={3}
              strokeDasharray="5 5"
              fillOpacity={1}
              fill="url(#colorPred)"
              isAnimationActive
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
