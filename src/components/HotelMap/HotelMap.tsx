import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { MapPin } from "lucide-react";
import "leaflet/dist/leaflet.css"
import "./HotelMap.css"

interface HotelMaoProps {
    latitude: number;
    longitude: number;
    hotelName: string;
    location: string;
}

function HotelMap({ latitude, longitude, hotelName, location,}: HotelMaoProps){
    return(
        <section className="hotel-map-section">
            <div className="hotel-map-heading">
                <div>
                    <span className="hotel-map-eyebrow">LOCALIZAÇÃO</span>
                    <h2>Explore a região</h2>
                    <p>
                        <MapPin size={17}/>
                        {location}
                    </p>
                </div>
            </div>

        <div className="hotel-map-container">
            <MapContainer
            key={`${latitude}-${longitude}`}
            center={[latitude, longitude]}
            zoom={14}
            scrollWheelZoom={false}
            className="hotel-map">
                <TileLayer 
                attribution='&copy;<a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>

                <Marker position={[latitude, longitude]}>
                    <Popup>
                        <strong>{hotelName}</strong>
                        <br />
                        Localização demonstrativa
                    </Popup>
                </Marker>
            </MapContainer>
        </div>

        <p className="hotel-map-note">
            <MapPin size={15}/>
            Posição aproximada para fins de demonstração do projeto
        </p>
        </section>
    )
}

export default HotelMap;