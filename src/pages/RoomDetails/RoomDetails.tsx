import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Maximize2,
  Users,
  BedDouble,
  Wifi,
  Tv,
  Snowflake,
} from "lucide-react";
import { rooms } from "../../data/rooms";
import "./RoomDetails.css";

function RoomDetails() {
  const { id } = useParams<{ id: string }>();
  const room = rooms.find((item) => item.id === Number(id));

  const [selectedImage, setSelectedImage] = useState(0);
  const [isImageExpanded, setIsImageExpanded] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  if (!room) {
    return (
      <main className="room-details-page">
        <h1>Quarto não encontrado</h1>
        <Link to="/">Voltar para o início</Link>
      </main>
    );
  }

  const roomImages = [
    room.image,
    ...(room.images ?? []),
  ];

  const currentImage = roomImages[selectedImage];

  const nights = checkIn && checkOut && checkOut > checkIn
  ? (Date.parse(`${checkOut}T00:00:00Z`) - Date.parse(`${checkIn}T00:00:00Z`)) /
  (1000 * 60 * 60 * 24) : 0;

  const total = nights * room.price

  const formattedTotal = total.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })

  const price = room.price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  const amenities = room.amenities;

  return (
    <main className="room-details-page">
      <Link
        to={`/hoteis/${room.hotelId}`}
        className="room-back-link"
      >
        <ArrowLeft size={18} /> Voltar para o hotel
      </Link>

      <div className="room-details-layout">
        <div className="room-details-main">
          <section className="room-gallery">
            <div className="room-gallery-main">
              <img src={currentImage} alt={room.name} />

              <button
                type="button"
                className="room-gallery-expand"
                onClick={() => setIsImageExpanded(true)}
                aria-label="Ampliar imagem"
              >
                <Maximize2 size={20} />
              </button>
            </div>

            <div className="room-gallery-thumbnails">
              {roomImages.map((image, index) => (
                <button
                  type="button"
                  key={index}
                  className={`room-gallery-thumbnail ${
                    selectedImage === index ? "active" : ""
                  }`}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`Selecionar foto ${index + 1}`}
                >
                  <img src={image} alt={`${room.name} ${index + 1}`} />
                </button>
              ))}
            </div>
          </section>

          <section className="room-description-section">
            <span className="room-details-label">
              DETALHES DA ACOMODAÇÃO
            </span>

            <h1>{room.name}</h1>
            <p className="room-description">{room.description}</p>

            <div className="room-quick-info">
              <div>
                <Users size={22} />
                <span>Até {room.capacity} hóspedes</span>
              </div>

              <div>
                <BedDouble size={22} />
                <span>{room.bedtType}</span>
              </div>
            </div>

            <h2>Comodidades do quarto</h2>

            <div className="room-amenities">
              {amenities.map((amenity) => {
                const lower = amenity.toLowerCase();

                const Icon =
                  lower.includes("wi-fi") || lower.includes("wifi")
                    ? Wifi
                    : lower.includes("tv")
                      ? Tv
                      : lower.includes("ar-condicionado")
                        ? Snowflake
                        : Check;

                return (
                  <div className="room-amenity" key={amenity}>
                    <Icon size={21} />
                    <span>{amenity}</span>
                  </div>
                );
              })}
            </div>

            <div className="room-accommodation-info">
              <h2>Informações da acomodação</h2>

              <div className="room-info-card">
                <BedDouble size={24} />
                <div>
                  <span>Tipo de cama</span>
                  <strong>{room.bedtType}</strong>
                </div>
              </div>

              <div className="room-info-card">
                <Users size={24} />
                <div>
                  <span>Capacidade máxima</span>
                  <strong>{room.capacity} hóspedes</strong>
                </div>
              </div>
            </div>
          </section>
        </div>

        <aside className="room-booking-sidebar">
          <div className="room-booking-card">
            <span className="room-booking-eyebrow">
              SUA ESTADIA
            </span>

            <h2>Reserve este quarto</h2>

            <div className="room-booking-price">
              <strong>{price}</strong>
              <span>/ noite</span>
            </div>

            <div className="room-booking-field">
              <label htmlFor="room-checkin">Check-in</label>
              <div className="room-date-input">
                <CalendarDays size={18} />
                <input
                  id="room-checkin"
                  type="date"
                  value={checkIn}
                  onChange={(event) => setCheckIn(event.target.value)}
                  min={new Date().toLocaleDateString("en-CA")}
                />
              </div>
            </div>

            <div className="room-booking-field">
              <label htmlFor="room-checkout">Check-out</label>
              <div className="room-date-input">
                <CalendarDays size={18} />
                <input
                  id="room-checkout"
                  type="date"
                  value={checkOut}
                  min={checkIn || new Date().toLocaleDateString("en-CA")}
                  onChange={(event) => setCheckOut(event.target.value)}
                />
              </div>
            </div>

            <div className="room-booking-field">
              <label htmlFor="room-guests">Hóspedes</label>
              <div className="room-date-input">
                <Users size={18} />
                <select
                  id="room-guests"
                  value={guests}
                  onChange={(event) => setGuests(Number(event.target.value))}
                >
                  {Array.from(
                    { length: room.capacity },
                    (_, index) => index + 1
                  ).map((number) => (
                    <option value={number} key={number}>
                      {number} {number === 1 ? "hóspede" : "hóspedes"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {nights > 0 && (
                <div className="room-stay-summary">
                    <div className="room-stay-row">
                        <span>
                            {room.price.toLocaleString("pt-BR", {
                                style: "currency",
                                currency: "BRL"
                            })}{" "}
                             × {nights} {nights === 1 ? "noite" : "noites"}
                        </span>

                        <strong>{formattedTotal}</strong>
                    </div>

                    <div className="room-stay-total">
                        <span>Total da hospedagem</span>
                        <strong>{formattedTotal}</strong>
                    </div>
                </div>
            )}

            <Link
              to={`/reservar/${room.hotelId}?roomId=${room.id}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`}
              className="room-book-button"
              onClick={(event) => {
                if (!checkIn || !checkOut || checkOut <= checkIn) {
                  event.preventDefault();
                  alert("Selecione datas válidas de check-in e check-out.");
                  return;
                }

                if (guests > room.capacity) {
                  event.preventDefault();
                  alert("A quantidade de hóspedes excede a capacidade do quarto.");
                }
              }}
            >
              Continuar para reserva
              <ArrowRight size={19} />
            </Link>

            <p className="room-booking-note">
              O valor final da estadia será confirmado na próxima etapa.
            </p>
          </div>

          <div className="room-booking-benefits">
            <div>
              <Check size={18} />
              <span>Detalhes claros da acomodação</span>
            </div>
            <div>
              <Check size={18} />
              <span>Escolha de datas e hóspedes</span>
            </div>
          </div>
        </aside>
      </div>

      {isImageExpanded && (
        <div
          className="room-image-modal"
          onClick={() => setIsImageExpanded(false)}
          role="presentation"
        >
          <button
            type="button"
            className="room-image-modal-close"
            onClick={() => setIsImageExpanded(false)}
            aria-label="Fechar imagem"
          >
            ×
          </button>

          <img
            src={currentImage}
            alt={room.name}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}

export default RoomDetails;