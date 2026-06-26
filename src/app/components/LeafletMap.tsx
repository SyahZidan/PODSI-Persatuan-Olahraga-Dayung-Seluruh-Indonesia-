import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";

type LeafletMapProps = {
  lat: number;
  lng: number;
  name: string;
  heightClassName?: string;
};

export function LeafletMap({ lat, lng, name, heightClassName = "h-[320px]" }: LeafletMapProps) {
  return (
    <MapContainer center={[lat, lng]} zoom={14} scrollWheelZoom={false} className={`${heightClassName} w-full`}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <CircleMarker center={[lat, lng]} radius={10} pathOptions={{ color: "#1B2E5E", fillColor: "#D4AF37", fillOpacity: 0.95 }}>
        <Popup>{name}</Popup>
      </CircleMarker>
    </MapContainer>
  );
}
