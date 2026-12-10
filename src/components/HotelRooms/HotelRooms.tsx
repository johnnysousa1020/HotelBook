import { BedDouble, Users, ArrowRight } from "lucide-react";
import type { Room } from "../../types/hotel";
import "./HotelRooms.css"

interface HotelRoomsProps {
    rooms: Room[];
    onSelectRoom: (room: Room) => void;
}

function HotelRooms({ rooms, onSelectRoom }: HotelRoomsProps){
    return(
        <section className="hotel-rooms-section">
            <div className="hotel-rooms-heading">
                <div>
                    <span className="hotel-rooms-eyebrow">SUA ESTADIA</span>
                    <h2>Tipos de quartos</h2>
                    <p>Escolha a acomodação ideal para sua viagem</p>
                </div>

                <span className="hotel-rooms-count">
                    {rooms.length} opções
                </span>
            </div>

            <div className="hotel-rooms-grid">
                {rooms.map((room) => (
                    <article className="hotel-room-card" key={room.id}>
                        <div className="hotel-room-image">
                            <img src={room.image} alt={room.name} />

                            <span className="hotel-room-badge">
                                <BedDouble size={14}/>
                                {room.name}
                            </span>
                        </div>

                        <div className="hotel-room-content">
                            <h3>{room.name}</h3>
                            <p className="hotel-room-description">
                                {room.description}
                            </p>

                            <div className="hotel-room-features">
                                <span>
                                    <Users size={16}/>
                                    Até {room.capacity} hóspedes
                                </span>

                                <span>
                                    <BedDouble size={16}/>
                                    {room.bedtType}
                                </span>
                            </div>

                                <div className="hotel-room-amenities">
                                    {room.amenities.map((amenity) => (
                                        <span key={amenity}>{amenity}</span>
                                    ))}
                                </div>

                                <div className="hotelroom-footer">
                                    <div className="hotel-room-price">
                                        <strong>
                                            {room.price.toLocaleString("pt-BR", {
                                                style: "currency",
                                                currency: "BRL",
                                                maximumFractionDigits: 0,
                                            })}
                                        </strong>
                                        <span>por noite</span>
                                    </div>

                                    <button
                                    type="button"
                                    className="hotel-room-button"
                                    onClick={() => onSelectRoom(room)}>
                                        Ver detalhes
                                        <ArrowRight size={16}/>
                                    </button>
                                </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default HotelRooms;