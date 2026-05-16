import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapView({ donations }) {
  return (
    <MapContainer
      center={[20.5937, 78.9629]}
      zoom={5}
      style={{ height: "300px", borderRadius: 12 }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {donations.map((d, i) => (
        <Marker
          key={i}
          position={[
            20.5937 + Math.random() * 2,
            78.9629 + Math.random() * 2,
          ]}
        >
          <Popup>
            {d.foodName} <br /> {d.location}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}