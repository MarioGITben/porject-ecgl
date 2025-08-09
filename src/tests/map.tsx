import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';

const center = { lat: 14.3294, lng: 120.9364 }; // Example: Dasmariñas, Cavite

// Fix missing marker icons in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
});

const Map: React.FC = () => (
  <MapContainer center={center} zoom={13} style={{ height: '600px', width: '100%' }}>
    <TileLayer
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    />
    <Marker position={center}>
      <Popup>Your School is here!</Popup>
    </Marker>
  </MapContainer>
);

export default Map;