"use client";

import { useEffect, useMemo, useState } from "react";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, Tooltip, useMap } from "react-leaflet";
import { locations } from "@/lib/content";

type Place = (typeof locations)[number];
type PinGroup = { places: Place[]; anchor: L.Point };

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

function clusterMarker(count: number) {
  return L.divIcon({
    className: "mun-cluster-icon",
    html: `<span class=\"mun-cluster-count\">${count}</span>`,
    iconSize: [38, 38],
    iconAnchor: [19, 19]
  });
}

function MapPins({ onSelect }: { onSelect: (id: string) => void }) {
  const map = useMap();
  const [zoom, setZoom] = useState(map.getZoom());

  useEffect(() => {
    const updateZoom = () => setZoom(map.getZoom());
    map.on("zoomend", updateZoom);
    return () => { map.off("zoomend", updateZoom); };
  }, [map]);

  const groups = useMemo(() => {
    const result: PinGroup[] = [];
    for (const place of locations) {
      const projected = map.project(place.coordinates, zoom);
      const group = result.find((candidate) => projected.distanceTo(candidate.anchor) < 34);
      if (group) group.places.push(place);
      else result.push({ places: [place], anchor: projected });
    }
    return result;
  }, [map, zoom]);

  return <>
    {groups.map(({ places }) => {
      if (places.length === 1) {
        const place = places[0];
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
      }

      const first = places[0];
      const label = `${places.length} nearby MUN city pins`;
      return <Marker
        key={places.map((place) => place.id).join("-")}
        position={first.coordinates}
        icon={clusterMarker(places.length)}
        title={`${label}; click to choose a city`}
        alt={`${label}; choose an individual city to open its conference card`}
      >
        <Tooltip direction="top" offset={[0, -15]}>{label} · click for choices</Tooltip>
        <Popup>
          <div className="mun-cluster-popup" role="group" aria-label={label}>
            <p>{label}</p>
            {places.map((place) => <button key={place.id} type="button" onClick={() => onSelect(place.id)}>
              <span>{place.city}</span><small>{place.country} · {place.role}</small>
            </button>)}
          </div>
        </Popup>
      </Marker>;
    })}
  </>;
}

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
        <MapPins onSelect={onSelect}/>
      </MapContainer>
    </div>
    <div className="map-legend">
      <span><b className="legend-dot"/>Verified city / reference coordinate</span>
      <span>Click a pin or choose a city in a cluster to open its full-screen card</span>
    </div>
    <p className="map-reference-note">Nearby pins cluster at world zoom so each city remains selectable. HMUN 2026 was online; its Cambridge pin marks Harvard Yard as an institutional reference point, not an in-person conference venue.</p>
  </div>;
}

export default CoordinatesMap;
