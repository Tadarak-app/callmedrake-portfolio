"use client";

import L from "leaflet";
import { MapContainer, Marker, TileLayer, Tooltip } from "react-leaflet";
import { locations } from "@/lib/content";

const tileUrl = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";

const cityMarker = L.divIcon({
  className: "mun-marker-icon",
  html: "<span class=\"mun-map-dot\"></span>",
  iconSize: [22, 22],
  iconAnchor: [11, 11]
});

const onlineMarker = L.divIcon({
  className: "mun-marker-icon mun-marker-icon-online",
  html: "<span class=\"mun-map-dot\"></span>",
  iconSize: [24, 24],
  iconAnchor: [12, 12]
});

export function CoordinatesMap({ onSelect }: { onSelect: (id: string) => void }) {
  return <div className="map-frame">
    <div className="map-topline">
      <span>WORLD MAP · OPENSTREETMAP</span>
      <span className="map-live"><i/> {String(locations.length).padStart(2, "0")} CITY / REFERENCE PINS</span>
    </div>
    <div className="real-world-map-shell" role="region" aria-label="Interactive OpenStreetMap showing MUN city locations">
      <MapContainer
        className="real-world-map"
        center={[39, 26]}
        zoom={2}
        minZoom={2}
        maxZoom={18}
        scrollWheelZoom={false}
      >
        <TileLayer
          url={tileUrl}
          maxZoom={19}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>'
        />
        {locations.map((place) => {
          const online = place.id === "hmun-online-2026";
          return <Marker
            key={place.id}
            position={place.coordinates}
            icon={online ? onlineMarker : cityMarker}
            title={`${place.city}, ${place.country}${online ? " — HMUN Online 2026 reference location" : ""}`}
            alt={`${place.city}, ${place.country} map marker`}
            eventHandlers={{ click: () => onSelect(place.id) }}
          >
            <Tooltip direction="top" offset={[0, -9]}>{place.city}</Tooltip>
          </Marker>;
        })}
      </MapContainer>
    </div>
    <div className="map-legend">
      <span><b className="legend-dot"/>Verified city / reference coordinate</span>
      <span>Click any pin to open its full-screen conference card</span>
    </div>
    <p className="map-reference-note">HMUN 2026 was online. Its Cambridge pin marks Harvard Yard as an institutional reference point, not an in-person conference venue.</p>
  </div>;
}

export default CoordinatesMap;
