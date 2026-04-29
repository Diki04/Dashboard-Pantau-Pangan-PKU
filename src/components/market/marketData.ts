// Market location types and data
export interface Market {
  id: string;
  name: string;
  lat: number;
  lng: number;
  commodities: Commodity[];
  address: string;
}

export interface Commodity {
  name: string;
  volume: string;
  unit: string;
  status: 'High' | 'Medium' | 'Low';
  trend: string;
}

export const MARKETS_DATA: Market[] = [
  {
    id: 'pasar-bawah',
    name: 'Pasar Bawah',
    lat: 0.5505,
    lng: 101.4366,
    address: 'Jl. Diponegoro, Pekanbaru',
    commodities: [
      { name: 'Beras (Premium)', volume: '12,450', unit: 'Kg', status: 'High', trend: 'Stable' },
      { name: 'Minyak Goreng', volume: '5,800', unit: 'Ltr', status: 'High', trend: 'Flat' },
    ],
  },
  {
    id: 'pasar-pusat',
    name: 'Pasar Pusat',
    lat: 0.5365,
    lng: 101.4452,
    address: 'Jl. Sudirman, Pekanbaru',
    commodities: [
      { name: 'Cabai Merah', volume: '420', unit: 'Kg', status: 'Medium', trend: '+12%' },
      { name: 'Bawang Merah', volume: '1,200', unit: 'Kg', status: 'Medium', trend: '+8%' },
    ],
  },
  {
    id: 'pasar-kodim',
    name: 'Pasar Kodim',
    lat: 0.5425,
    lng: 101.4298,
    address: 'Jl. Jend. Sudirman, Pekanbaru',
    commodities: [
      { name: 'Telur Ayam', volume: '1,200', unit: 'Butir', status: 'Low', trend: 'Alert' },
      { name: 'Daging Ayam', volume: '850', unit: 'Kg', status: 'Medium', trend: '+5%' },
    ],
  },
];

export const getStatusColor = (status: 'High' | 'Medium' | 'Low'): string => {
  switch (status) {
    case 'High':
      return '#00450d'; // primary
    case 'Medium':
      return '#964900'; // secondary
    case 'Low':
      return '#b3261e'; // error
  }
};
