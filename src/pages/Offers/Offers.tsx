
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Tag,
    CalendarDays,
    Star,
    ShieldCheck,
    MapPin,
    ArrowRight,
    SlidersHorizontal,
    Search,
    Percent,
    Sparkles,
} from "lucide-react";

import { hotels } from "../../data/hotels";
import "./Offers.css";

// Descontos individuais de cada hotel
const hotelDiscounts: Record<number, number> = {
    1: 20,
    2: 15,
    3: 25,
    4: 20,
    5: 10,
    6: 30,
    7: 15,
    8: 20,
    9: 25,
    10: 30,
};

function Offers() {
    const navigate = useNavigate();

    const [destination, setDestination] = useState("Todos");
    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(800);
    const [minRating, setMinRating] = useState(0);
    const [minDiscount, setMinDiscount] = useState(0);
    const [sortBy, setSortBy] = useState("discount");
    const [searchTerm, setSearchTerm] = useState("");

    // Adiciona o desconto e calcula o preço promocional
    const offers = useMemo(() => {
        return hotels.map((hotel) => {
            const discount = hotelDiscounts[hotel.id] ?? 0;

            const promotionalPrice =
                hotel.price * (1 - discount / 100);

            return {
                ...hotel,
                discount,
                promotionalPrice,
            };
        });
    }, []);

    // Destinos disponíveis
    const destinations = useMemo(() => {
        return [
            "Todos",
            ...new Set(
                hotels.map((hotel) => {
                    return hotel.location.split(",")[0].trim();
                })
            ),
        ];
    }, []);

    // Filtragem e ordenação
    const filteredOffers = useMemo(() => {
        let result = offers.filter((hotel) => {
            const matchesDestination =
                destination === "Todos" ||
                hotel.location
                    .toLowerCase()
                    .includes(destination.toLowerCase());

            const matchesPrice =
                hotel.promotionalPrice >= minPrice &&
                hotel.promotionalPrice <= maxPrice;

            const matchesRating =
                hotel.rating >= minRating;

            const matchesDiscount =
                hotel.discount >= minDiscount;

            const matchesSearch =
                hotel.name
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase()) ||
                hotel.location
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase());

            return (
                matchesDestination &&
                matchesPrice &&
                matchesRating &&
                matchesDiscount &&
                matchesSearch
            );
        });

        if (sortBy === "discount") {
            result.sort((a, b) => b.discount - a.discount);
        } else if (sortBy === "price-asc") {
            result.sort(
                (a, b) => a.promotionalPrice - b.promotionalPrice
            );
        } else if (sortBy === "price-desc") {
            result.sort(
                (a, b) => b.promotionalPrice - a.promotionalPrice
            );
        } else if (sortBy === "rating") {
            result.sort((a, b) => b.rating - a.rating);
        }

        return result;
    }, [
        offers,
        destination,
        minPrice,
        maxPrice,
        minRating,
        minDiscount,
        sortBy,
        searchTerm,
    ]);

    const featuredOffers = offers
        .filter((hotel) => [1, 2, 3].includes(hotel.id));

    const formatPrice = (price: number) => {
        return price.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
            minimumFractionDigits: 2,
        });
    };

    const handleHotelClick = (hotelId: number) => {
        navigate(`/hoteis/${hotelId}`);
    };

    const applyDiscountFilter = (discount: number) => {
        setMinDiscount(
            minDiscount === discount ? 0 : discount
        );
    };

    const clearFilters = () => {
        setDestination("Todos");
        setMinPrice(0);
        setMaxPrice(800);
        setMinRating(0);
        setMinDiscount(0);
        setSearchTerm("");
        setSortBy("discount");
    };

    return (
        <main className="offers-page">

            {/* HERO */}
            <section className="offers-hero">
                <div className="offers-hero-content">
                    <span className="offers-eyebrow">
                        OFERTAS ESPECIAIS
                    </span>

                    <h1>
                        Ofertas imperdíveis para
                        sua próxima viagem
                    </h1>

                    <p>
                        Descontos exclusivos em hotéis incríveis
                        nos principais destinos dos Estados Unidos.
                    </p>

                    <button
                        className="offers-hero-button"
                        onClick={() =>
                            document
                                .getElementById("featured-offers")
                                ?.scrollIntoView({ behavior: "smooth" })
                        }
                    >
                        <Tag size={19} />
                        Aproveitar ofertas
                    </button>
                </div>
            </section>

            {/* BENEFÍCIOS */}
            <section className="offers-benefits">

                <div className="offer-benefit">
                    <Tag />
                    <div>
                        <strong>Descontos exclusivos</strong>
                        <span>Em hotéis selecionados</span>
                    </div>
                </div>

                <div className="offer-benefit">
                    <CalendarDays />
                    <div>
                        <strong>Reserve com praticidade</strong>
                        <span>Uma experiência simples</span>
                    </div>
                </div>

                <div className="offer-benefit">
                    <Star />
                    <div>
                        <strong>Hotéis bem avaliados</strong>
                        <span>Por viajantes</span>
                    </div>
                </div>

                <div className="offer-benefit">
                    <ShieldCheck />
                    <div>
                        <strong>Ofertas especiais</strong>
                        <span>Aproveite os descontos</span>
                    </div>
                </div>

            </section>

            {/* CONTEÚDO */}
            <div className="offers-container">

                {/* FILTROS */}
                <aside className="offers-filters">

                    <div className="offers-filter-title">
                        <SlidersHorizontal size={21} />
                        <h2>Filtrar ofertas</h2>
                    </div>

                    <div className="offer-filter-group">
                        <label htmlFor="offer-destination">
                            Destino
                        </label>

                        <select
                            id="offer-destination"
                            value={destination}
                            onChange={(e) =>
                                setDestination(e.target.value)
                            }
                        >
                            {destinations.map((place) => (
                                <option key={place} value={place}>
                                    {place === "Todos"
                                        ? "Todos os destinos"
                                        : place}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="offer-filter-group">
                        <label htmlFor="offer-min-price">
                            Preço promocional mínimo
                        </label>

                        <input
                            id="offer-min-price"
                            type="number"
                            min="0"
                            max={maxPrice}
                            value={minPrice}
                            onChange={(e) =>
                                setMinPrice(Number(e.target.value))
                            }
                        />

                        <label htmlFor="offer-max-price">
                            Preço promocional máximo
                        </label>

                        <input
                            id="offer-max-price"
                            type="number"
                            min={minPrice}
                            value={maxPrice}
                            onChange={(e) =>
                                setMaxPrice(Number(e.target.value))
                            }
                        />

                        <div className="offer-price-values">
                            <span>{formatPrice(minPrice)}</span>
                            <span>{formatPrice(maxPrice)}</span>
                        </div>
                    </div>

                    <div className="offer-filter-group">
                        <label>Avaliação mínima</label>

                        <div className="offer-rating-options">
                            {[4, 4.5, 4.8].map((rating) => (
                                <button
                                    key={rating}
                                    type="button"
                                    className={
                                        minRating === rating
                                            ? "filter-selected"
                                            : ""
                                    }
                                    onClick={() =>
                                        setMinRating(
                                            minRating === rating ? 0 : rating
                                        )
                                    }
                                >
                                    <Star size={14} fill="currentColor" />
                                    {rating.toFixed(1)}+
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="offer-filter-group">
                        <label>Desconto</label>

                        {[10, 20, 30].map((discount) => (
                            <label
                                className="offer-checkbox"
                                key={discount}
                            >
                                <input
                                    type="checkbox"
                                    checked={minDiscount === discount}
                                    onChange={() =>
                                        applyDiscountFilter(discount)
                                    }
                                />
                                {discount}% ou mais
                            </label>
                        ))}
                    </div>

                    <button
                        className="offers-apply-button"
                        onClick={() => {
                            document
                                .getElementById("all-offers")
                                ?.scrollIntoView({ behavior: "smooth" });
                        }}
                    >
                        <SlidersHorizontal size={18} />
                        Aplicar filtros
                    </button>

                    <button
                        className="offers-clear-button"
                        onClick={clearFilters}
                    >
                        Limpar filtros
                    </button>

                </aside>

                {/* OFERTAS */}
                <section className="offers-results">

                    {/* DESTAQUES */}
                    <div
                        className="offers-section-heading"
                        id="featured-offers"
                    >
                        <div>
                            <span className="offers-section-kicker">
                                ESCOLHAS ESPECIAIS
                            </span>
                            <h2>Ofertas em destaque</h2>
                        </div>
                    </div>

                    <div className="featured-offers-grid">

                        {featuredOffers.map((hotel) => (
                            <article
                                className="offer-card featured-card"
                                key={hotel.id}
                            >
                                <div className="offer-card-image">
                                    <img
                                        src={hotel.image}
                                        alt={hotel.name}
                                    />

                                    <span className="offer-discount">
                                        -{hotel.discount}%
                                    </span>

                                    <span className="offer-image-label">
                                        Oferta especial
                                    </span>
                                </div>

                                <div className="offer-card-content">
                                    <h3>{hotel.name}</h3>

                                    <div className="offer-card-location">
                                        <MapPin size={15} />
                                        <span>{hotel.location}</span>

                                        <span className="offer-rating">
                                            <Star
                                                size={15}
                                                fill="currentColor"
                                            />
                                            {hotel.rating.toFixed(1)}
                                        </span>
                                    </div>

                                    <div className="offer-card-prices">
                                        <span className="offer-old-price">
                                            {formatPrice(hotel.price)}
                                        </span>

                                        <strong>
                                            {formatPrice(
                                                hotel.promotionalPrice
                                            )}
                                        </strong>

                                        <span className="offer-per-night">
                                            / diária
                                        </span>
                                    </div>

                                    <button
                                        className="offer-view-button"
                                        onClick={() =>
                                            handleHotelClick(hotel.id)
                                        }
                                    >
                                        Ver oferta
                                        <ArrowRight size={17} />
                                    </button>
                                </div>
                            </article>
                        ))}

                    </div>

                    {/* TODAS AS OFERTAS */}
                    <div
                        className="offers-section-heading all-offers-heading"
                        id="all-offers"
                    >
                        <div>
                            <span className="offers-section-kicker">
                                ENCONTRE SUA PRÓXIMA HOSPEDAGEM
                            </span>
                            <h2>Todas as ofertas</h2>
                        </div>

                        <div className="offers-sort">
                            <label htmlFor="offer-sort">
                                Ordenar por:
                            </label>

                            <select
                                id="offer-sort"
                                value={sortBy}
                                onChange={(e) =>
                                    setSortBy(e.target.value)
                                }
                            >
                                <option value="discount">
                                    Maior desconto
                                </option>
                                <option value="price-asc">
                                    Menor preço
                                </option>
                                <option value="price-desc">
                                    Maior preço
                                </option>
                                <option value="rating">
                                    Melhor avaliação
                                </option>
                            </select>
                        </div>
                    </div>

                    <div className="offers-search">
                        <Search size={19} />
                        <input
                            type="text"
                            placeholder="Buscar hotel ou destino..."
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(e.target.value)
                            }
                        />
                    </div>

                    <div className="offers-results-count">
                        <Sparkles size={17} />
                        {filteredOffers.length} ofertas encontradas
                    </div>

                    {filteredOffers.length > 0 ? (
                        <div className="all-offers-grid">

                            {filteredOffers.map((hotel) => (
                                <article
                                    className="offer-card"
                                    key={hotel.id}
                                >
                                    <div className="offer-card-image">
                                        <img
                                            src={hotel.image}
                                            alt={hotel.name}
                                        />

                                        <span className="offer-discount">
                                            -{hotel.discount}%
                                        </span>
                                    </div>

                                    <div className="offer-card-content">
                                        <h3>{hotel.name}</h3>

                                        <div className="offer-card-location">
                                            <MapPin size={15} />
                                            <span>{hotel.location}</span>

                                            <span className="offer-rating">
                                                <Star
                                                    size={15}
                                                    fill="currentColor"
                                                />
                                                {hotel.rating.toFixed(1)}
                                            </span>
                                        </div>

                                        <div className="offer-card-prices">
                                            <span className="offer-old-price">
                                                {formatPrice(hotel.price)}
                                            </span>

                                            <strong>
                                                {formatPrice(
                                                    hotel.promotionalPrice
                                                )}
                                            </strong>

                                            <span className="offer-per-night">
                                                / diária
                                            </span>
                                        </div>

                                        <button
                                            className="offer-view-button"
                                            onClick={() =>
                                                handleHotelClick(hotel.id)
                                            }
                                        >
                                            Ver oferta
                                            <ArrowRight size={17} />
                                        </button>
                                    </div>
                                </article>
                            ))}

                        </div>
                    ) : (
                        <div className="offers-empty">
                            <Percent size={38} />
                            <h3>Nenhuma oferta encontrada</h3>
                            <p>
                                Tente alterar os filtros para encontrar
                                outros hotéis.
                            </p>
                            <button onClick={clearFilters}>
                                Limpar filtros
                            </button>
                        </div>
                    )}

                </section>
            </div>

            <p className="offers-disclaimer">
                * Preços e descontos demonstrativos do projeto HotelBook.
                Valores por diária, sujeitos a alterações quando houver
                integração com um sistema real de reservas.
            </p>

        </main>
    );
}

export default Offers;
