import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from "react-leaflet";
import { Link } from "@tanstack/react-router";
import { CATEGORY_STYLE, CITY_CENTER, type Category, type Place } from "@/lib/places";

function pinIcon(category: Category | "pick", active = false) {
  const color = category === "pick" ? "var(--accent)" : `var(${CATEGORY_STYLE[category].varName})`;
  const size = active ? 38 : 30;
  return L.divIcon({
    className: "",
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
    html: `<div style="width:${size}px;height:${size}px;background:${color};border:3px solid white;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 4px 10px rgba(0,0,0,.3)"></div>`,
  });
}

function ClickPicker({ onPick }: { onPick: (lat: number, lng: number) => void }) {
  useMapEvents({ click: (e) => onPick(e.latlng.lat, e.latlng.lng) });
  return null;
}

function FlyTo({ target }: { target: [number, number] | undefined }) {
  const map = useMap();
  useEffect(() => {
    if (target) map.flyTo(target, Math.max(map.getZoom(), 14), { duration: 0.6 });
  }, [map, target]);
  return null;
}

export default function PlacesMap({
  places = [],
  center = CITY_CENTER,
  zoom = 12,
  selectedId,
  onSelect,
  onPick,
  picked,
  interactive = true,
}: {
  places?: Place[];
  center?: [number, number];
  zoom?: number;
  selectedId?: string | undefined;
  onSelect?: (id: string) => void;
  onPick?: (lat: number, lng: number) => void;
  picked?: [number, number] | null;
  interactive?: boolean;
}) {
  const selected = places.find((p) => p.id === selectedId);
  return (
    <MapContainer center={center} zoom={zoom} scrollWheelZoom={interactive} className="size-full" style={{ cursor: onPick ? "crosshair" : undefined }}>
      <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {places.map((p) => (
        <Marker key={p.id} position={[p.lat, p.lng]} icon={pinIcon(p.category, p.id === selectedId)} eventHandlers={{ click: () => onSelect?.(p.id) }}>
          <Popup>
            <div className="w-44">
              <img src={p.photo} alt="" className="mb-2 h-24 w-full rounded-lg object-cover" />
              <strong className="block font-heading text-sm">{p.name}</strong>
              <span className="text-xs">{p.neighborhood}</span>
              <Link to="/places/$placeId" params={{ placeId: p.id }} className="mt-1 block text-xs font-semibold text-primary">
                View details →
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
      {picked && <Marker position={picked} icon={pinIcon("pick", true)} />}
      {onPick && <ClickPicker onPick={onPick} />}
      <FlyTo target={selected ? [selected.lat, selected.lng] : undefined} />
    </MapContainer>
  );
}
