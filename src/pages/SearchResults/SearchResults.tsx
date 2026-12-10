import { useLocation, useNavigate } from "react-router-dom";
import { hotels } from "../../data/hotels";
import HotelCard from "../../components/HotelCard/HotelCard";
import "./SearchResults.css"

function SearchResults(){
    const location = useLocation()
    const navigate = useNavigate()

    const params = new URLSearchParams(location.search)

    const destination = params.get("destination") || "";
    const checkIn = params.get("checkIn") || "";
    const checkOut = params.get("checkOut") || "";
    const guests = Number(params.get("guests")) || 1;

    const filteredHotels = hotels.filter((hotel) => hotel.location.toLowerCase().includes(destination.toLowerCase()))

    return(
        <main className="search-results-page">
            <button
            className="search-results-back"
            type="button"
            onClick={() => navigate("/")}>
                ⇦ Voltar para o início
            </button>

            <header className="search-results-heading">
                <span>HOTELBOOK / RESULTADOS</span>

                <h1>
                    Hotéis em {destination || "todos os destinos"}
                </h1>

                <p>
                    {filteredHotels.length}{""}
                    {filteredHotels.length === 1
                    ? "hotel encontrado"
                    : "hotéis encontrados"}
                </p>

                <div className="search-results-summary">
                    <span>Check-in: {checkIn || "Não selecionado"}</span>
                    <span>Check-out: {checkOut || "Não selecionado"}</span>
                    <span>
                        {guests} {guests === 1 ? "hóspede" : "hóspedes"}
                    </span>
                </div>
            </header>

            {filteredHotels.length > 0 ? (
                <section className="search-results-grid">
                    {filteredHotels.map((hotel) => (
                        <HotelCard key={hotel.id} hotel={hotel}/>
                    ))}
                </section>
            ) : (
                <section className="search-results-empty">
                    <h2>Nenhum hotel encontrado</h2>
                    <p>
                        Não encontramos hotéis para esse destino.
                        Experimente pesquisar Nova York, Miami ou Orlando.
                    </p>

                    <button type="button" onClick={() => navigate("/")}>
                        Fazer nova pesquisar
                    </button>
                </section>
            )}
        </main>
    )
}

export default SearchResults;