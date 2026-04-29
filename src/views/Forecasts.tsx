import React, { useState } from 'react';
import { PredictionFilters } from '../components/forecasts/PredictionFilters';
import { HeaderStats } from '../components/forecasts/HeaderStats';
import { PriceChart } from '../components/forecasts/PriceChart';
import { ForecastSummaryCards } from '../components/forecasts/ForecastSummaryCards';
import { HistoricalReportCallout } from '../components/forecasts/HistoricalReportCallout';
import { processChartData, FORECAST_DATA, COMMODITY_IMAGE_URL } from '../components/forecasts/utils';
import type { TimeHorizon, ForecastState, ForecastSummary } from '../types/forecast';

export default function Forecasts(): React.ReactNode {
  const [state, setState] = useState<ForecastState>({
    commodity: 'Cabai Merah Keriting',
    horizon: '30D',
    market: 'Pasar Bawah',
    currentPrice: 42500,
    priceChange: 4.2,
    stability: 'Moderate',
  });

  const summary: ForecastSummary = {
    expectedHigh: 58000,
    expectedLow: 48000,
    riskFactor: 'High',
    confidenceInterval: 85,
  };

  const processedData = processChartData(FORECAST_DATA);

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Side Panel Filters */}
      <aside className="w-full lg:w-80 flex-shrink-0 space-y-6">
        <PredictionFilters
          commodity={state.commodity}
          onCommodityChange={(commodity) => setState({ ...state, commodity })}
          horizon={state.horizon}
          onHorizonChange={(horizon) => setState({ ...state, horizon })}
          market={state.market}
          onMarketChange={(market) => setState({ ...state, market })}
        />
        <HistoricalReportCallout />
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 space-y-8">
        {/* Header Stats */}
        <HeaderStats
          currentPrice={state.currentPrice}
          priceChange={state.priceChange}
          lastUpdated="2 hours ago"
          market={state.market}
          stability={state.stability}
          imageUrl={COMMODITY_IMAGE_URL}
        />

        {/* Price Chart */}
        <PriceChart
          data={processedData}
          title={`${state.commodity} Price Forecast`}
          subtitle="Projected price movement based on 5-year seasonal trends and weather data."
        />

        {/* Forecast Summary Cards */}
        <ForecastSummaryCards summary={summary} date="19 Nov" />
      </div>
    </div>
  );
}
