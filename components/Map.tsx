/* 'use client';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { useEffect } from 'react';

const defaultIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconSize: [25,41],
  iconAnchor: [12,41],
  popupAnchor: [1,-34],
});

export default function Map({ artisan, client }: any){
  const center = client || { lat: 48.8566, lng: 2.3522 };
  useEffect(()=>{ }[]);
  return (
    <MapContainer center={center} zoom={13} style={{ height: 300, width: '100%' }}>
      <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {client && <Marker position={client} icon={defaultIcon}><Popup>Client</Popup></Marker>}
      {artisan && <Marker position={artisan} icon={defaultIcon}><Popup>Artisan</Popup></Marker>}
    </MapContainer>
  )
}
 */

"use client";

import { MapContainer, TileLayer, Marker, Tooltip } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";

// Icône type personne
const personIcon = new L.Icon({
  iconUrl: "/person-marker.png", // placer votre icône dans /public
  iconSize: [35, 45],
  iconAnchor: [17, 45],
  popupAnchor: [0, -40],
});

type MapProps = {
  artisan: {
    name?: string;
    phone?: string;
    eta?: string;
    location: { lat: number; lng: number };
  } | null;
  client: { lat: number; lng: number; name?: string } | null;
};

export default function Map({ artisan, client }: MapProps) {
  const center = client || { lat: 48.8566, lng: 2.3522 };

  useEffect(() => {
    // Fix Leaflet icons
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: "/marker-icon-2x.png",
      iconUrl: "/marker-icon.png",
      shadowUrl: "/marker-shadow.png",
    });
  }, []);

  if (!client && !artisan) return <div>Chargement de la carte...</div>;

  return (
    <MapContainer
      center={center}
      zoom={13}
      style={{ height: "100%", width: "100%" }}
    >
      {/* TileLayer clair */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
        url="https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png"
      />

      {client && (
        <Marker position={client} icon={personIcon}>
          <Tooltip direction="top" offset={[0, -30]} opacity={1} permanent>
            {client.name || "Client"}
          </Tooltip>
        </Marker>
      )}

      {artisan && artisan.location && (
        <Marker position={artisan.location} icon={personIcon}>
          <Tooltip direction="top" offset={[0, -30]} opacity={1} permanent>
            <div className="flex flex-col text-sm">
              <span>{artisan.name || "Artisan"}</span>
              <span>📞 {artisan.phone || "—"}</span>
              <span>ETA: {artisan.eta || "—"}</span>
            </div>
          </Tooltip>
        </Marker>
      )}
    </MapContainer>
  );
}
