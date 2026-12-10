import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  MapPin,
  Users,
  Heart,
  Share2
} from "lucide-react";

import { hotels } from "../../data/hotels";
import HotelMap from "../../components/HotelMap/HotelMap";
import { attractions } from "../../data/attractions";
import AttractionCard from "../../components/AttractionCard/AttractionCard";
import HotelRooms from "../../components/HotelRooms/HotelRooms";
import { rooms } from "../../data/rooms";
import type { Room } from "../../types/hotel";
import "./HotelDetails.css";

function HotelDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const hotel = hotels.find((item) => item.id === Number(id));

  const hotelRooms = rooms.filter(
    (room) => room.hotelId === Number(id)
  )

  const [selectedImage, setSelectedImage] = useState(0);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [isFavorite, setIsFavorite] = useState(() => {
    const favorites: number[] = JSON.parse(
        localStorage.getItem("hotelbook-favorites") || "[]"
    )

    return favorites.includes(Number(id))
  })

  useEffect(() => {
    const updateFavorite = () => {
        const favorites: number[] = JSON.parse(
            localStorage.getItem("hotelbook-favorites") || "[]"
        )

        setIsFavorite(favorites.includes(Number(id)))
    }

    window.addEventListener("favoritesUpdated", updateFavorite)

    return () => {
        window.removeEventListener("favoritesUpdated", updateFavorite)
    }
  }, [id])

  const handleFavorites = () => {
    const favorites: number[] = JSON.parse(
        localStorage.getItem("hotelbook-favorites") || "[]"
    )

    const updatedFavorites = favorites.includes(Number(id))
    ? favorites.filter((favoriteld) => favoriteld !== Number(id))
    : [...favorites, Number(id)]

    localStorage.setItem(
        "hotelbook-favorites",
        JSON.stringify(updatedFavorites)
    )

    setIsFavorite(updatedFavorites.includes(Number(id)))

    window.dispatchEvent(new Event("favoritesUpdated"));
  };

  const handleShare = async () => {
    const shareData = {
        title: hotel?.name || "HotelBook",
        text: hotel
          ? `Confira o ${hotel.name}, em ${hotel.location}, no HotelBook!`
          : "Confira este hotel no HotelBook!",
        url: window.location.href
    };

    try{
        if(navigator.share){
            await navigator.share(shareData)
        } else{
            await navigator.clipboard.writeText(shareData.url)
            alert("Link do hotel copiado!")
        }
    }catch(error){
        if(error instanceof Error && error.name !== "AbortError"){
            alert("Não foi possivel compartilhar o link.")
        }
    }
  }

  useEffect(() => {
    setSelectedImage(0);
  }, [id]);

  const hotelDestination = hotel?.location.toLowerCase() ?? "";

  const hotelAttractions = attractions.filter((attraction) => {
    if(hotelDestination.includes("new york")){
      return attraction.destination === "New York"
    }

    if(hotelDestination.includes("miami")){
      return attraction.destination === "Miami"
    }

    if(hotelDestination.includes("orlando")){
      return attraction.destination === "Orlando"
    }

    if(hotelDestination.includes("los angeles")){
      return attraction.destination === "Los Angeles"
    }

    if(hotelDestination.includes("chicago")){
      return attraction.destination === "Chicago"
    }

    if(hotelDestination.includes("las vegas")){
      return attraction.destination === "Las Vegas"
    }

    if(hotelDestination.includes("san francisco")){
      return attraction.destination === "San Francisco"
    }

    if(hotelDestination.includes("washington")){
      return attraction.destination === "Washington, D.C."
    }

    if(hotelDestination.includes("dallas")){
      return attraction.destination === "Dallas"
    }

    return false
  })

  if (!hotel) {
    return (
      <main className="hotel-details-page">
        <h1>Hotel não encontrado</h1>
        <button type="button" onClick={() => navigate("/")}>
          Voltar para o início
        </button>
      </main>
    );
  }

  const images = hotel.images?.length ? hotel.images : [hotel.image];

  const photoLabels = ["Fachada", "Quarto", "Banheiro", "Lazer"];

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const handleReservation = () => {
    if (!checkIn || !checkOut) {
      alert("Selecione as datas de check-in e check-out.");
      return;
    }

    if (checkOut <= checkIn) {
      alert("O check-out deve ser posterior ao check-in.");
      return;
    }

    navigate(
      `/reservar/${hotel.id}?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`
    );
  };

  return (
    <main className="hotel-details-page">
      <div className="hotel-details-top">
        <section className="hotel-details-main">
          <button
            className="back-button"
            type="button"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={18} />
            Voltar
          </button>

          <section className="hotel-gallery">
            <div className="hotel-gallery-main">
              <img
                src={images[selectedImage]}
                alt={`${hotel.name} - ${photoLabels[selectedImage] ?? `Foto ${selectedImage + 1}`}`}
              />

              <div className="gallery-photo-counter">
                {selectedImage + 1}/{images.length}{" "}
                {photoLabels[selectedImage] ?? "Foto"}
              </div>
            </div>

            <div className="hotel-gallery-thumbnails">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  className={`hotel-thumbnail ${
                    selectedImage === index ? "active" : ""
                  }`}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`Ver ${photoLabels[index] ?? `foto ${index + 1}`}`}
                  aria-pressed={selectedImage === index}
                >
                  <img
                    src={image}
                    alt=""
                  />
                  <span>
                    {photoLabels[index] ?? `Foto ${index + 1}`}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="hotel-description">

            <div className="hotel-title-row">
              <div>
                <h1>{hotel.name}</h1>

                <div className="details-rating">
                  <span className="rating-stars">★</span>
                  {hotel.rating.toFixed(1)}
                  <span>({hotel.reviews.toLocaleString("pt-BR")} avaliações)</span>
                </div>

                <p className="hotel-location">
                  <MapPin size={17} />
                  {hotel.location}
                </p>
              </div>

              <div className="hotel-detail-actions">
                <button
                type="button"
                className={`detail-action-button ${isFavorite ? "is-favorite" : ""}`}
                onClick={handleFavorites}
                aria-pressed={isFavorite}
                aria-label={
                    isFavorite
                    ? "Remover hotel dos favoritos"
                    : "Salvar hotel nos favoritos"
                }>
                    <Heart size={19} fill={isFavorite ? "Salvo nos favoritos" : "none"}/>
                    <span>
                        {isFavorite ? "Salvo nos favoritos" : "Salvar nos favoritos"}
                    </span>
                </button>

                <button
                type="button"
                className="detail-action-button"
                onClick={handleShare}>
                    <Share2 size={18}/>
                    <span>Compartilhar</span>
                </button>
              </div>
            </div>

            <p className="hotel-short-description">
              {hotel.description}
            </p>

            <p className="hotel-long-description">
              Aproveite uma hospedagem confortável, com comodidades pensadas
              para tornar sua viagem mais agradável. Explore a região,
              descubra as atrações próximas e planeje sua estadia com
              tranquilidade.
            </p>

            <h2>Comodidades</h2>

            <div className="details-amenities">
              {hotel.amenities.map((amenity) => (
                <span key={amenity}>{amenity}</span>
              ))}
            </div>
          </section>

          <HotelMap 
          hotelName={hotel.name}
          location={hotel.location}
          latitude={hotel.latitude}
          longitude={hotel.longitude}/>

          <section className="hotel-attractions-section">
            <div className="hotel-attractions-heading">
              <div>
                <span className="hotel-map-eyebrow">
                  DESCUBRA O DESTINO
                </span>
                <h2>Principais atrações próximas</h2>
                <p>Conheça lugares para incluir no seu roteiro.</p>
              </div>
            </div>

            <div className="hotel-attractions-grid">
              {hotelAttractions.map((attraction) => (
                <AttractionCard 
                key={attraction.id}
                attraction={attraction}/>
              ))}
            </div>
          </section>

          <HotelRooms
          rooms={hotelRooms}
          onSelectRoom={(room: Room) => {
            navigate(`/quartos/${room.id}`)
          }}/>
        </section>

        <aside className="hotel-details-sidebar">
          <section className="booking-summary">
            <div className="booking-summary-header">
              <span>A partir de</span>

              <h2>
                {hotel.price.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
                <small> / noite</small>
              </h2>

              <p>Preço ilustrativo para este projeto.</p>
            </div>

            <div className="booking-summary-body">
              <div className="booking-date-fields">
                <label>
                  Check-in
                  <span className="booking-input">
                    <CalendarDays size={18} />
                    <input
                      type="date"
                      value={checkIn}
                      min={minDate}
                      onChange={(event) => {
                        setCheckIn(event.target.value);

                        if (
                          checkOut &&
                          event.target.value &&
                          checkOut <= event.target.value
                        ) {
                          setCheckOut("");
                        }
                      }}
                    />
                  </span>
                </label>

                <label>
                  Check-out
                  <span className="booking-input">
                    <CalendarDays size={18} />
                    <input
                      type="date"
                      value={checkOut}
                      min={checkIn || minDate}
                      onChange={(event) => setCheckOut(event.target.value)}
                    />
                  </span>
                </label>
              </div>

              <label className="booking-guests-label">
                Hóspedes
                <span className="booking-input">
                  <Users size={19} />

                  <select
                    value={guests}
                    onChange={(event) => setGuests(Number(event.target.value))}
                  >
                    {[1, 2, 3, 4].map((number) => (
                      <option key={number} value={number}>
                        {number} {number === 1 ? "hóspede" : "hóspedes"}
                      </option>
                    ))}
                  </select>
                </span>
              </label>

              <button
                className="booking-button"
                type="button"
                onClick={handleReservation}
              >
                Reservar agora
                <ArrowRight size={18} />
              </button>

              <div className="booking-benefits">
                <span>
                  <CheckCircle2 size={16} />
                  Reserva demonstrativa
                </span>
                <span>
                  <CheckCircle2 size={16} />
                  Datas selecionáveis
                </span>
              </div>
            </div>
          </section>

          <section className="hotel-trust-card">
            <div>
              <span className="trust-icon">⌂</span>
              <p>
                <strong>{hotel.availableRooms} quartos disponíveis</strong>
                <small>Disponibilidade ilustrativa.</small>
              </p>
            </div>

            <div>
              <span className="trust-icon">★</span>
              <p>
                <strong>{hotel.rating.toFixed(1)} de 5</strong>
                <small>
                  Baseado em {hotel.reviews.toLocaleString("pt-BR")} avaliações
                </small>
              </p>
            </div>

            <div>
              <span className="trust-icon">
                <MapPin size={20} />
              </span>
              <p>
                <strong>Conheça o destino</strong>
                <small>{hotel.location}</small>
              </p>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}

export default HotelDetails;