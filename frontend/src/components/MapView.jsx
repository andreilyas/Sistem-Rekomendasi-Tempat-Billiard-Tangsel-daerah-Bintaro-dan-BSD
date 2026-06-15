import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Perbaikan icon default Leaflet
let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Komponen helper untuk recenter map
function RecenterMap({ coords }) {
    const map = useMap();
    useEffect(() => {
        if (coords && coords.length > 0) {
            map.setView([coords[0].lat, coords[0].lng], 13);
        }
    }, [coords, map]);
    return null;
}

export default function MapView({ results }) {
    return (
        <div id="map" style={{ height: '450px', width: '90%', margin: '0 auto 40px', borderRadius: '15px', zIndex: 1 }}>
            <MapContainer center={[-6.2891, 106.6710]} zoom={12} style={{ height: '100%', width: '100%', borderRadius: '15px' }}>
                <TileLayer
                    attribution='&copy; OpenStreetMap contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                
                {results.map((item, index) => (
                    <Marker key={index} position={[item.lat, item.lng]}>
                        <Popup>
                            <strong>{item.judul}</strong><br />
                            Harga: Rp {item.budget}/jam<br />
                            Rating: ⭐ {item.ratings}
                        </Popup>
                    </Marker>
                ))}
                <RecenterMap coords={results} />
            </MapContainer>
        </div>
    );
}