import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CheckCircle2, CalendarDays, Users, Moon, ArrowRight, House } from "lucide-react";
import type { Booking } from "../../types/booking";
import { rooms } from "../../data/rooms";
import "./BookingConfirmation.css";

function BookingConfirmation() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const navigate = useNavigate();
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    const savedBookings: Booking[] = JSON.parse(
      localStorage.getItem("hotelbook-bookings") || "[]"
    );

    const foundBooking = savedBookings.find(
      (item) => item.id === bookingId
    );

    setBooking(foundBooking ?? null);
  }, [bookingId]);

  function formatCurrency(value: number) {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  function formatDate(value: string) {
    if (!value) return "Não informada";

    const [year, month, day] = value.split("-");
    return `${day}/${month}/${year}`;
  }

  if (!booking) {
    return (
      <main className="confirmation-page">
        <div className="confirmation-card confirmation-not-found">
          <h1>Reserva não encontrada</h1>
          <p>Não encontramos os dados desta reserva.</p>
          <button onClick={() => navigate("/minhas-reservas")}>
            Ver minhas reservas
          </button>
        </div>
      </main>
    );
  }

  const room = rooms.find((item) => item.id === booking.roomId);

  return (
    <main className="confirmation-page">
      <section className="confirmation-card">
        <div className="confirmation-success-icon">
          <CheckCircle2 size={42} />
        </div>

        <span className="confirmation-eyebrow">
          HOTELBOOK / CONFIRMAÇÃO
        </span>

        <h1>Reserva confirmada!</h1>

        <p className="confirmation-subtitle">
          Sua reserva demonstrativa foi registrada com sucesso.
          Confira os detalhes da sua hospedagem.
        </p>

        <div className="confirmation-reservation-id">
          <span>Código da reserva</span>
          <strong>{booking.id.slice(0, 8).toUpperCase()}</strong>
        </div>

        <div className="confirmation-hotel">
          <img
            src={room?.image || booking.hotelImage}
            alt={room?.name || booking.roomName}
          />

          <div className="confirmation-hotel-info">
            <span className="confirmation-room-label">ACOMODAÇÃO</span>
            <h2>{room?.name || booking.roomName}</h2>
            <p>{booking.hotelName}</p>
            <span className="confirmation-location">
              {booking.location}
            </span>
          </div>
        </div>

        <div className="confirmation-details">
          <div className="confirmation-detail">
            <CalendarDays size={20} />
            <div>
              <span>Check-in</span>
              <strong>{formatDate(booking.checkIn)}</strong>
            </div>
          </div>

          <div className="confirmation-detail">
            <CalendarDays size={20} />
            <div>
              <span>Check-out</span>
              <strong>{formatDate(booking.checkOut)}</strong>
            </div>
          </div>

          <div className="confirmation-detail">
            <Users size={20} />
            <div>
              <span>Hóspedes</span>
              <strong>{booking.guests}</strong>
            </div>
          </div>

          <div className="confirmation-detail">
            <Moon size={20} />
            <div>
              <span>Duração</span>
              <strong>
                {booking.nights} {booking.nights === 1 ? "noite" : "noites"}
              </strong>
            </div>
          </div>
        </div>

        <div className="confirmation-price">
          <div>
            <span>Preço por noite</span>
            <strong>{formatCurrency(booking.pricePerNight)}</strong>
          </div>

          <div className="confirmation-total">
            <span>Valor total da hospedagem</span>
            <strong>{formatCurrency(booking.total)}</strong>
          </div>
        </div>

        <p className="confirmation-demo-note">
          Esta é uma reserva demonstrativa para fins de apresentação
          do projeto. Nenhum pagamento foi realizado.
        </p>

        <button
          className="confirmation-primary-button"
          onClick={() => navigate("/minhas-reservas")}
        >
          Ver minhas reservas
          <ArrowRight size={18} />
        </button>

        <button
          className="confirmation-secondary-button"
          onClick={() => navigate("/")}
        >
          <House size={17} />
          Voltar ao início
        </button>
      </section>
    </main>
  );
}

export default BookingConfirmation;