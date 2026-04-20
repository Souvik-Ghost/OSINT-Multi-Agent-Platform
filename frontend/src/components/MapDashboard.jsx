import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapDashboard() {
  return (
    <div className="map-wrapper">
      <MapContainer center={[13.0827, 80.2707]} zoom={10} style={{ height: "100%", width: "100%", borderRadius: "12px" }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <Marker position={[13.0827, 80.2707]}>
            <Popup>
                Target Location <br /> [13.0827, 80.2707]
            </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
