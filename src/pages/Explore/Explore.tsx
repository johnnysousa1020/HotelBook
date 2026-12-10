import bannerNewYork from "../../assets/explore/new-york.jpg"
import { trips } from "../../data/trips";
import { hotels } from "../../data/hotels";
import { useNavigate } from "react-router-dom";
import { Star, MapPin, ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import "./Explore.css"

function Explore(){
    const navigate = useNavigate()

    const [searchDestination, setSearchDestination] = useState("");
    const [showSuggestions, setShowSuggestions] = useState(false)

    const suggestions = useMemo(() => {
    const searchText = searchDestination
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

    if (!searchText) return [];

    const options = [
        ...trips.map((trip) => ({
            name: trip.destination,
            type: "Destino",
            search: trip.destination,
        })),
        ...hotels.map((hotel) => ({
            name: hotel.name,
            type: "Hotel",
            search: hotel.location.split(",")[0].trim(),
        })),
    ];

    return options
        .filter((option) =>
            option.name
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .toLowerCase()
                .includes(searchText)
        )
        .filter((option, index, array) =>
            array.findIndex((item) =>
                item.name.toLowerCase() === option.name.toLowerCase()
            ) === index
        )
        .slice(0, 5);
}, [searchDestination]);

const handleSuggestionClick = (destination: string) => {
    setSearchDestination(destination);
    setShowSuggestions(false);

    navigate(`/hoteis?search=${encodeURIComponent(destination)}`);
};

    const handleSearch = () => {
        const destination = searchDestination.trim()

        if(!destination) return;

        navigate(`/hoteis?search=${encodeURIComponent(destination)}`)
    }

    const recommendedHotels = hotels.filter((hotel) => [10, 6, 2].includes(hotel.id))

    return(
        <main className="explore-page">
            <section 
            className="explore-banner"
            style={{ backgroundImage: `url(${bannerNewYork})`}}>
                <div className="explore-banner-overlay">
                    <div className="explore-banner-content">
                        <span className="explore-tg">
                            SUA PRÓXIMA AVENTURA
                        </span>

                        <h1>
                            Descubra seu
                            <br />
                            próximo destiino
                        </h1>

                        <p>
                            Explore cidades incríveis, encontre os melhores
                            hoteis e planeje viagens inesquecíveis
                        </p>

                        <div className="explore-search">
                            <input 
                            type="text"
                            placeholder="Para onde você quer viajar?"
                            value={searchDestination}
                            onChange={(event) => {
                                setSearchDestination(event.target.value);
                                setShowSuggestions(true)
                            }}
                            onFocus={() => setShowSuggestions(true)}
                            onKeyDown={(event) => {
                                if(event.key === "Enter"){
                                    handleSearch()
                                }

                                if(event.key === "Escape"){
                                    setShowSuggestions(false)
                                }
                            }} />

                            <button type="button" onClick={handleSearch}>
                                Buscar
                            </button>

                            {showSuggestions && searchDestination.trim() && (
                                <div className="explore-suggestions">
                                    {suggestions.length > 0 ? (
                                        suggestions.map((suggestion) => (
                                            <button
                                            type="button"
                                            key={suggestion.name}
                                            className="explore-suggestion-item"
                                            onClick={() => handleSuggestionClick(suggestion.search)}>
                                                <MapPin size={18}/>

                                                <span>
                                                    <strong>{suggestion.name}</strong>
                                                    <small>{suggestion.type}</small>
                                                </span>
                                            </button>
                                        ))
                                    ) : (
                                        <p className="explore-no-suggestions">
                                            Nenhum destino ou hotel encontrado 
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </section>

            <section className="explore-destinations">
                <div className="explore-section-header">
                    <div>
                        <h2>Destinos em destaque</h2>
                        <p>Encontre o lugar perfeito para sua próxima viagem.</p>
                    </div>

                    <button className="explore-see-all">
                        Ver todas →
                    </button>
                </div>

                <div className="destinations-grid">
                    {trips.map((trip) => (
                        <article className="destination-card" key={trip.id}>
                            <img src={trip.image} alt={trip.destination} />

                            <div className="destination-overlay">
                                <h3>{trip.destination}</h3>
                                <span>{trip.country}</span>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="explore-experiences">
                <div className="explore-section-header">
                    <div>
                        <h2>Experiências para sua viagem</h2>
                        <p>Descubra diferentes maneiras de aproveitar seu destino.</p>
                    </div>
                </div>

                <div className="experiences-grid">
                    {[
                        {
                            id: 1,
                            title: "Grandes cidades",
                            description: "Explore metrópoles incríveis e seus pontos turísticos.",
                            image: trips.find((trip) => trip.destination === "New York")?.image,
                        },
                        {
                            id: 2,
                            title: "Praias e resorts",
                            description: "Relaxe em praias paradisíacas e hotéis incríveis.",
                            image: trips.find((trip) => trip.destination === "Miami")?.image,
                        },
                        {
                            id: 3,
                            title: "Parques e diversão",
                            description: "Viva momentos especiais em parques e atrações.",
                            image: trips.find((trip) => trip.destination === "Orlando")?.image,
                        },
                        {
                            id: 4,
                            title: "Natureza e passeios",
                            description: "Conheça paisagens e lugares surpreendentes.",
                            image: trips.find((trip) => trip.destination === "San Francisco")?.image,
                        },
                    ].map((experience) => (
                        <article className="experience-card" key={experience.id}>
                            <img src={experience.image} alt={experience.title} />

                            <div className="experience-overlay">
                                <h3>{experience.title}</h3>
                                <p>{experience.description}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="explore-recommended">
                <div className="explore-section-header">
                    <div>
                        <h2>Hotéis recomendados</h2>
                        <p>Descubra hospedagens selecionados para sua próxima viagem.</p>
                    </div>

                    <button className="explore-see-all" onClick={() => navigate("/hoteis")}>
                        Ver todas →
                    </button>
                </div>

                <div className="recommended-grid">
                    {recommendedHotels.map((hotel) => (
                        <article className="recommended-card" key={hotel.id}>
                            <div className="recommeded-image">
                                <img src={hotel.image} alt={hotel.name} />

                                <span className="recommended-rating">
                                    <Star size={14} fill="currentColor"/>
                                    {hotel.rating}
                                </span>
                            </div>

                            <div className="recommended-info">
                                <h3>
                                    {hotel.name}
                                </h3>

                                <span className="recommended-location">
                                    <MapPin size={14}/>
                                    {hotel.location}
                                </span>

                                <div className="recommended-bottom">
                                    <div className="recommended-price">
                                        <strong>
                                            R$ {hotel.price.toLocaleString("pt-BR")}
                                        </strong>
                                        <span>/ diária</span>
                                    </div>

                                    <button className="recommended-button" onClick={() => navigate(`/hoteis/${hotel.id}`)}>
                                        Ver detalhes
                                        <ArrowRight size={15}/>
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    )
}

export default Explore;