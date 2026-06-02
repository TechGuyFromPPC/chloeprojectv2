// src/components/NomadMap.tsx
'use client';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css'; // Standard Leaflet CSS
import { LatLngExpression } from 'leaflet';
// ... rest of your code

const locations = [
  { name: "Philippines", pos: [13.0, 122.0], current: false },
  { name: "Thailand", pos: [15.87, 100.99], current: true }, // Set to true
  { name: "Indonesia", pos: [-2.5, 117.9], current: false },
];


import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Manual icon fix
const iconRetinaUrl = '/marker-icon-2x.png';
const iconUrl = '/marker-icon.png';
const shadowUrl = '/marker-shadow.png';

const DefaultIcon = L.icon({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;
export default function NomadMap() {
  return (
    <MapContainer center={[10.0, 115.0]} zoom={4} className="h-full w-full">
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {locations.map((loc) => (
        <Marker key={loc.name} position={loc.pos as LatLngExpression}>
          <Popup>
            <div className="font-bold">{loc.name}</div>
            {loc.current && (
              <span className="text-xs text-blue-600 font-semibold">
                Currently in Thailand
              </span>
            )}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}