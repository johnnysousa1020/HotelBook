import { useState } from "react";
import type { Hotel } from "../../types/hotel";
import { useNavigate } from "react-router-dom";
import "./HotelCard.css"

interface HotelCardProps{
    hotel: Hotel;
}

function HotelCard({ hotel }: HotelCardProps){
    const navigate = useNavigate()
    const getFavoriteStatus = () => {
        const favorites = JSON.parse(
            localStorage.getItem("hotelbook-favorites") || "[]"
        );

        return favorites.includes(hotel.id)
    }

    const [isFavorite, setIsFavorite] = useState<boolean>(
        getFavoriteStatus()
    )

    const handleFavorite = () => {
        const favorite = JSON.parse(
            localStorage.getItem("hotelbook-favorites") || "[]"
        )

        if(favorite.includes(hotel.id)){
            const updatedFavorites = favorite.filter(
                (id: number) => id !== hotel.id
            )

            localStorage.setItem(
                "hotelbook-favorites",
                JSON.stringify(updatedFavorites)
            )

            window.dispatchEvent(new Event("favoritesUpdated"))

            
            setIsFavorite(false)

            return;
        }

        const updatedFavorites = [...favorite, hotel.id]

        localStorage.setItem(
            "hotelbook-favorites",
            JSON.stringify(updatedFavorites)
        )

        window.dispatchEvent(new Event("favoritesUpdated"))

        setIsFavorite(true)
    }

    return(
        <article className="hotel-card">
            <div className="hotel-image">
                <img src={hotel.image} alt={hotel.name} />

                <button className="favorite-button" onClick={handleFavorite}>
                    {isFavorite ? "❤️" : "♡"}
                </button>
            </div>

            <div className="hotel-content">

                <div className="hotel-rating">
                    ⭐ {hotel.rating}
                    <span>({hotel.reviews})</span>
                </div>

                <h3>{hotel.name}</h3>

                <p className="hotel-location">
                    📍 {hotel.location}
                </p>

                <div className="hotel-amenities">
                    {hotel.amenities.map((amenity) => (
                        <span key={amenity}>
                            {amenity}
                        </span>
                    ))}
                </div>

                <div className="hotel-footer">
                    <div>
                        <small>A partir de</small>

                        <strong>
                            R$ {hotel.price}
                        </strong>

                        <small>/ noite</small>
                    </div>

                    <button className="hotel-button" onClick={() => navigate(`/hoteis/${hotel.id}`)}>
                        Ver hotel
                    </button>
                </div>
            </div>
        </article>
    )
}

export default HotelCard