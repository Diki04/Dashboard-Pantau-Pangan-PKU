// Types for Forecast feature
export type TimeHorizon = '7D' | '30D' | '90D';
export type PriceStability = 'Low' | 'Moderate' | 'High';

export interface ForecastDataPoint {
  date: string;
  value: number;
  isPredicted: boolean;
}

export interface ProcessedChartData extends ForecastDataPoint {
  history: number | null;
  prediction: number | null;
  upper: number | null;
  lower: number | null;
}

export interface ForecastState {
  commodity: string;
  horizon: TimeHorizon;
  market: string;
  currentPrice: number;
  priceChange: number;
  stability: PriceStability;
}

export interface ForecastSummary {
  expectedHigh: number;
  expectedLow: number;
  riskFactor: string;
  confidenceInterval: number;
}
