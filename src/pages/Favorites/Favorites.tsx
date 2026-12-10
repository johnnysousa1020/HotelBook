import { useEffect, useState } from "react";
import type { Hotel } from "../../types/hotel";
import { hotels } from "../../data/hotels";
import HotelCard from "../../components/HotelCard/HotelCard";
import "./Favorites.css"

function Favorites(){
    const [favoriteHotels, setFavoriteHotels] = useState<Hotel[]>([]);

    function loadFavorites(){
        const savedFavorites: number[] = JSON.parse(
            localStorage.getItem("hotelbook-favorites") || "[]"
        );

        const filteredHotels = hotels.filter((hotel) => 
            savedFavorites.includes(hotel.id)
        )

        setFavoriteHotels(filteredHotels)
    }

    useEffect(() => {
        loadFavorites()

        window.addEventListener("favoritesUpdated", loadFavorites)

        return() => {
            window.removeEventListener("favoritesUpdated", loadFavorites)
        };
    }, [])


    return(
        <main className="favorites-page">
            <div className="favorites-heading">
                <span className="favorites-label">SUA COLEÇÃO</span>

                <h1>Meus favoritos ❤️</h1>

                <p>
                    Todos os hotéis que você slavou para suas próximas viagens.
                </p>
            </div>

            {favoriteHotels.length > 0 ? (
                <div className="favorites-grid">
                    {favoriteHotels.map((hotel) => (
                        <HotelCard key={hotel.id} hotel={hotel}/>
                    ))}
                </div>
            ) : (

                <div className="favorites-empty">
                    <span>♡</span>

                    <h2>Nenhum favorito por enquanto</h2>

                    <p>
                        Explore nossos hotéis e clique no coração para salvar aqueles que você mais gostar
                    </p>
                </div>
            )}
        </main>
    )
}

export default Favorites;