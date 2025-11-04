export const pakistanRegions = [
  { name: 'Punjab', lat: 31.1704, lng: 72.7097, temp: 28, crops: ['Wheat', 'Rice', 'Cotton'], avgPrice: 85 },
  { name: 'Sindh', lat: 25.8943, lng: 68.5247, temp: 32, crops: ['Rice', 'Sugarcane', 'Banana'], avgPrice: 78 },
  { name: 'KPK', lat: 34.9526, lng: 72.3311, temp: 24, crops: ['Maize', 'Tobacco', 'Apple'], avgPrice: 92 },
  { name: 'Balochistan', lat: 28.4896, lng: 65.0956, temp: 30, crops: ['Dates', 'Apricot', 'Almond'], avgPrice: 95 }
];

export const getColorByTemp = (temp) => {
  if (temp < 20) return '#60A5FA';
  if (temp < 28) return '#34D399';
  return '#FCD34D';
};
