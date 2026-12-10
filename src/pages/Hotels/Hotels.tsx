import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
    Search,
    MapPin,
    Star,
    Wifi,
    Waves,
    Dumbbell,
    Utensils,
    SlidersHorizontal,
    Hotel as HotelIcon,
} from "lucide-react";

import { hotels } from "../../data/hotels";
import "./Hotels.css";

function normalizeText(text: string){
    return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
}

function Hotels() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    const [search, setSearch] = useState(
        searchParams.get("search") || ""
    );
    const [destination, setDestination] = useState("Todos");
    const [maxPrice, setMaxPrice] = useState(1200);
    const [minRating, setMinRating] = useState(0);
    const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
    const [sortBy, setSortBy] = useState("recommended");

    const destinations = useMemo(() => {
        return [...new Set(
            hotels.map((hotel) => hotel.location.split(",")[0].trim())
        )];
    }, []);

    const amenitiesOptions = [
        "Wi-Fi",
        "Piscina",
        "Academia",
        "Restaurante",
    ];

    const toggleAmenity = (amenity: string) => {
        setSelectedAmenities((previous) =>
            previous.includes(amenity)
                ? previous.filter((item) => item !== amenity)
                : [...previous, amenity]
        );
    };

    const clearFilters = () => {
        setSearch("");
        setDestination("Todos");
        setMaxPrice(1200);
        setMinRating(0);
        setSelectedAmenities([]);
        setSortBy("recommended");
    };

    useEffect(() => {
        const urlSearch = searchParams.get("search") || "";
        setSearch(urlSearch)
    }, [searchParams])

    useEffect(() => {
        if(search.trim()){
            setSearchParams({ search })
        }else{
            setSearchParams({})
        }
    }, [search, setSearchParams])

    const filteredHotels = useMemo(() => {
        let result = hotels.filter((hotel) => {
            const searchText = normalizeText(search);

            const matchesSearch =
                normalizeText(hotel.name).includes(searchText) ||
                normalizeText(hotel.location).includes(searchText);

            const matchesDestination =
                destination === "Todos" ||
                hotel.location.toLowerCase().includes(destination.toLowerCase());

            const matchesPrice = hotel.price <= maxPrice;

            const matchesRating = hotel.rating >= minRating;

            const matchesAmenities = selectedAmenities.every((amenity) =>
                hotel.amenities.some((item) =>
                    item.toLowerCase().includes(amenity.toLowerCase())
                )
            );

            return (
                matchesSearch &&
                matchesDestination &&
                matchesPrice &&
                matchesRating &&
                matchesAmenities
            );
        });

        if (sortBy === "lowest") {
            result = [...result].sort((a, b) => a.price - b.price);
        }

        if (sortBy === "highest") {
            result = [...result].sort((a, b) => b.price - a.price);
        }

        if (sortBy === "rating") {
            result = [...result].sort((a, b) => b.rating - a.rating);
        }

        return result;
    }, [search, destination, maxPrice, minRating, selectedAmenities, sortBy]);

    const getAmenityIcon = (amenity: string) => {
        const value = amenity.toLowerCase();

        if (value.includes("wi-fi")) return <Wifi size={15} />;
        if (value.includes("piscina")) return <Waves size={15} />;
        if (value.includes("academia")) return <Dumbbell size={15} />;
        if (value.includes("restaurante")) return <Utensils size={15} />;

        return <HotelIcon size={15} />;
    };

    return (
        <main className="hotels-page">

            {/* BANNER PRINCIPAL */}
            <section className="hotels-banner">
                <div className="hotels-banner-content">
                    <span className="hotels-banner-tag">
                        SUA PRÓXIMA HOSPEDAGEM
                    </span>

                    <h1>
                        Encontre sua
                        <br />
                        <span>hospedagem ideal</span>
                    </h1>

                    <p>
                        Descubra hotéis incríveis e encontre o lugar
                        perfeito para sua próxima viagem.
                    </p>
                </div>
            </section>

            {/* BARRA DE PESQUISA */}
            <section className="hotels-search-section">
                <div className="hotels-search-box">
                    <Search size={21} />

                    <input
                        type="text"
                        placeholder="Buscar hotéis, destinos ou cidades..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />

                    <button type="button" onClick={() => setSearch(search.trim())}>
                        Buscar
                    </button>
                </div>
            </section>

            {/* RESULTADOS E FILTROS */}
            <section className="hotels-content">

                {/* FILTROS */}
                <aside className="hotels-filters">

                    <div className="filters-header">
                        <h2>
                            <SlidersHorizontal size={19} />
                            Filtros
                        </h2>

                        <button type="button" onClick={clearFilters}>
                            Limpar filtros
                        </button>
                    </div>

                    {/* DESTINO */}
                    <div className="filter-group">
                        <label htmlFor="destination-filter">
                            Destino
                        </label>

                        <select
                            id="destination-filter"
                            value={destination}
                            onChange={(event) => setDestination(event.target.value)}
                        >
                            <option value="Todos">Todos os destinos</option>

                            {destinations.map((place) => (
                                <option key={place} value={place}>
                                    {place}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* PREÇO */}
                    <div className="filter-group">
                        <label htmlFor="price-filter">
                            Faixa de preço (por diária)
                        </label>

                        <div className="price-value">
                            Até R$ {maxPrice}
                        </div>

                        <input
                            id="price-filter"
                            type="range"
                            min="300"
                            max="1200"
                            step="50"
                            value={maxPrice}
                            onChange={(event) =>
                                setMaxPrice(Number(event.target.value))
                            }
                        />

                        <div className="price-limits">
                            <span>R$ 300</span>
                            <span>R$ 1.200+</span>
                        </div>
                    </div>

                    {/* AVALIAÇÃO */}
                    <div className="filter-group">
                        <label>Avaliação mínima</label>

                        {[4, 4.5, 4.8].map((rating) => (
                            <label className="filter-checkbox" key={rating}>
                                <input
                                    type="radio"
                                    name="rating"
                                    checked={minRating === rating}
                                    onChange={() => setMinRating(rating)}
                                />

                                <span className="rating-stars">
                                    <Star size={15} fill="currentColor" />
                                </span>

                                {rating.toFixed(1)} ou mais
                            </label>
                        ))}

                        <label className="filter-checkbox">
                            <input
                                type="radio"
                                name="rating"
                                checked={minRating === 0}
                                onChange={() => setMinRating(0)}
                            />
                            Todas as avaliações
                        </label>
                    </div>

                    {/* COMODIDADES */}
                    <div className="filter-group">
                        <label>Comodidades</label>

                        {amenitiesOptions.map((amenity) => (
                            <label className="filter-checkbox" key={amenity}>
                                <input
                                    type="checkbox"
                                    checked={selectedAmenities.includes(amenity)}
                                    onChange={() => toggleAmenity(amenity)}
                                />

                                {getAmenityIcon(amenity)}
                                {amenity}
                            </label>
                        ))}
                    </div>

                </aside>

                {/* LISTAGEM DE HOTÉIS */}
                <div className="hotels-results">

                    <div className="hotels-results-header">
                        <div>
                            <h2>
                                {filteredHotels.length} hotéis encontrados
                            </h2>

                            <p>
                                Encontre a hospedagem ideal para sua viagem.
                            </p>
                        </div>

                        <div className="hotels-sort">
                            <label htmlFor="sort-hotels">Ordenar por:</label>

                            <select
                                id="sort-hotels"
                                value={sortBy}
                                onChange={(event) => setSortBy(event.target.value)}
                            >
                                <option value="recommended">Mais recomendados</option>
                                <option value="lowest">Menor preço</option>
                                <option value="highest">Maior preço</option>
                                <option value="rating">Melhor avaliação</option>
                            </select>
                        </div>
                    </div>

                    <div className="hotels-grid">

                        {filteredHotels.length > 0 ? (
                            filteredHotels.map((hotel) => (
                                <article className="hotel-card" key={hotel.id}>

                                    <div className="hotel-card-image">
                                        <img
                                            src={hotel.image}
                                            alt={hotel.name}
                                        />

                                        <span className="hotel-rating">
                                            <Star
                                                size={14}
                                                fill="currentColor"
                                            />
                                            {hotel.rating.toFixed(1)}
                                        </span>
                                    </div>

                                    <div className="hotel-card-content">

                                        <h3>{hotel.name}</h3>

                                        <div className="hotel-location">
                                            <MapPin size={15} />
                                            <span>{hotel.location}</span>
                                        </div>

                                        <div className="hotel-amenities">
                                            {hotel.amenities.slice(0, 3).map((amenity) => (
                                                <span key={amenity}>
                                                    {getAmenityIcon(amenity)}
                                                    {amenity}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="hotel-card-footer">
                                            <div className="hotel-price">
                                                <strong>
                                                    R$ {hotel.price}
                                                </strong>
                                                <span>/ diária</span>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => navigate(`/hoteis/${hotel.id}`)}
                                            >
                                                Ver detalhes →
                                            </button>
                                        </div>

                                    </div>
                                </article>
                            ))
                        ) : (
                            <div className="hotels-empty">
                                <HotelIcon size={40} />

                                <h3>Nenhum hotel encontrado</h3>

                                <p>
                                    Tente alterar os filtros ou pesquisar outro destino.
                                </p>

                                <button type="button" onClick={clearFilters}>
                                    Limpar filtros
                                </button>
                            </div>
                        )}

                    </div>
                </div>
            </section>

        </main>
    );
}

export default Hotels;