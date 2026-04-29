import type { ForecastDataPoint, ProcessedChartData } from '../../types/forecast';

export const FORECAST_DATA: ForecastDataPoint[] = [
  { date: '01 Oct', value: 310, isPredicted: false },
  { date: '05 Oct', value: 330, isPredicted: false },
  { date: '10 Oct', value: 320, isPredicted: false },
  { date: '15 Oct', value: 360, isPredicted: false },
  { date: '20 Oct', value: 345, isPredicted: false },
  { date: 'Today', value: 380, isPredicted: false },
  { date: '05 Nov', value: 395, isPredicted: true },
  { date: '10 Nov', value: 375, isPredicted: true },
  { date: '15 Nov', value: 410, isPredicted: true },
  { date: '19 Nov', value: 460, isPredicted: true },
];

export const processChartData = (data: ForecastDataPoint[]): ProcessedChartData[] => {
  return data.map((d) => ({
    ...d,
    history: d.isPredicted ? null : d.value,
    prediction: d.isPredicted || d.date === 'Today' ? d.value : null,
    upper: d.isPredicted ? d.value * 1.15 : null,
    lower: d.isPredicted ? d.value * 0.85 : null,
  }));
};

export const COMMODITY_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAQMu8YLxQn_Q3rLjjVcNPmrQOBubCACZJI6zVMK6o_UOYBBqG1xITbIlgH7kj_2YgBBJrZCXEjBc36UBCtIlMpQrtbvJRIGs8jqcWXEyDjCDz28rWH9NGSAjH4Qin8Rlbf2I9OEZOSPlnKSSStL0USUwuWM34eeI22e958HsY0no7K-l4uRF5Vs6wuQY9ZWaAZJqNB3T56X-0E14I9Qrt4utd8oCrc7LMbLiL92RoEkUXlJyBFsVhf60qz2GcwIkeQ-piqlZHQje8';
