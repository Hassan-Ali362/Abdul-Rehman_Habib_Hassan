import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip } from 'react-leaflet';
import { Card, CardContent } from '@mui/material';
import { pakistanRegions, getColorByTemp } from '../utils/mapData';
import 'leaflet/dist/leaflet.css';

export default function PakistanMap() {
  return (
    <Card sx={{ borderRadius: '24px', boxShadow: 3, p: 2 }}>
      <CardContent>
        <h3 className="text-3xl font-bold mb-4 text-green">🗺️ Pakistan Regional Overview</h3>
        <div className="h-96 rounded-xl overflow-hidden">
          <MapContainer center={[30.3753, 69.3451]} zoom={5} style={{ height: '100%', width: '100%' }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {pakistanRegions.map((region) => (
              <CircleMarker
                key={region.name}
                center={[region.lat, region.lng]}
                radius={20}
                fillColor={getColorByTemp(region.temp)}
                color="#fff"
                weight={2}
                opacity={1}
                fillOpacity={0.7}
              >
                <Tooltip>
                  <div className="p-2">
                    <h4 className="font-bold text-lg">{region.name}</h4>
                    <p><strong>Temp:</strong> {region.temp}°C</p>
                    <p><strong>Top Crops:</strong> {region.crops.join(', ')}</p>
                    <p><strong>Avg Price:</strong> PKR {region.avgPrice}/kg</p>
                  </div>
                </Tooltip>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>
        <div className="flex gap-4 mt-4 justify-center">
          <div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full" style={{ backgroundColor: '#60A5FA' }}></div><span>Cool (&lt;20°C)</span></div>
          <div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full" style={{ backgroundColor: '#34D399' }}></div><span>Moderate (20-28°C)</span></div>
          <div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full" style={{ backgroundColor: '#FCD34D' }}></div><span>Warm (&gt;28°C)</span></div>
        </div>
      </CardContent>
    </Card>
  );
}
