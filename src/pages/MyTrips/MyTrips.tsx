
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, CalendarDays, Plane, Hotel, ArrowRight } from "lucide-react";

import { trips } from "../../data/trips";
import { hotels } from "../../data/hotels";
import type { Booking } from "../../types/booking";

import "./MyTrips.css";

function MyTrips() {
    const navigate = useNavigate();

    const [bookings, setBookings] = useState<Booking[]>([]);

    useEffect(() => {
        const savedBookings: Booking[] = JSON.parse(
            localStorage.getItem("hotelbook-bookings") || "[]"
        );

        setBookings(savedBookings);
    }, []);

    function formatDate(date: string) {
        if (!date) return "Data não informada";

        const [year, month, day] = date.split("-");
        if (!year || !month || !day) return "Data inválida";

        return `${day}/${month}/${year}`;
    }

    function formatCurrency(value: number) {
        return value.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
        });
    }

    return (
        <main className="my-trips-page">

            <header className="my-trips-header">
                <span>HOTELBOOK / MINHAS VIAGENS</span>
                <h1>Suas próximas aventuras</h1>
                <p>
                    Organize suas viagens e acompanhe cada etapa
                    da sua próxima aventura.
                </p>
            </header>

            <section className="my-trips-stats">
                <article className="my-trips-stat-card">
                    <Plane size={23} />
                    <div>
                        <strong>{trips.length}</strong>
                        <span>Destinos planejados</span>
                    </div>
                </article>

                <article className="my-trips-stat-card">
                    <CalendarDays size={23} />
                    <div>
                        <strong>{trips.length}</strong>
                        <span>Viagens planejadas</span>
                    </div>
                </article>

                <article className="my-trips-stat-card">
                    <Hotel size={23} />
                    <div>
                        <strong>{bookings.length}</strong>
                        <span>Reservas realizadas</span>
                    </div>
                </article>
            </section>

            <section className="planned-trips-section">
                <div className="my-trips-section-header">
                    <div>
                        <h2>Viagens planejadas</h2>
                        <p>Destinos que você deseja conhecer.</p>
                    </div>
                </div>

                <div className="planned-trips-grid">
                    {trips.map((trip) => (
                        <article className="planned-trip-card" key={trip.id}>
                            <img
                                src={trip.image}
                                alt={trip.destination}
                            />

                            <div className="planned-trip-content">
                                <span className="planned-trip-status">
                                    Em planejamento
                                </span>

                                <h3>{trip.destination}</h3>

                                <p className="planned-trip-location">
                                    <MapPin size={15} />
                                    {trip.country}
                                </p>

                                <p className="planned-trip-nights">
                                    {trip.nights} noites
                                </p>

                                <div className="trip-progress-info">
                                    <span>Progresso</span>
                                    <strong>{trip.progress}%</strong>
                                </div>

                                <div className="trip-progress-bar">
                                    <div
                                        style={{ width: `${trip.progress}%` }}
                                    />
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="reserved-trips-section">
                <div className="my-trips-section-header">
                    <div>
                        <h2>Viagens reservadas</h2>
                        <p>Suas hospedagens e reservas confirmadas.</p>
                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/minhas-reservas")}
                    >
                        Ver reservas <ArrowRight size={16} />
                    </button>
                </div>

                {bookings.length === 0 ? (
                    <div className="reserved-trips-empty">
                        <div className="reserved-trips-empty-icon">
                            <Hotel size={30} />
                        </div>

                        <h3>Você ainda não tem viagens reservadas</h3>

                        <p>
                            Quando realizar uma reserva de hotel,
                            ela aparecerá aqui automaticamente.
                        </p>

                        <button
                            type="button"
                            onClick={() => navigate("/hoteis")}
                        >
                            Explorar hotéis
                        </button>
                    </div>
                ) : (
                    <div className="reserved-trips-list">
                        {bookings.map((booking) => {
                            const hotel = hotels.find(
                                (item) => item.id === booking.hotelId
                            );

                            return (
                                <article
                                    className="reserved-trip-card"
                                    key={booking.id}
                                >
                                    <img
                                        src={booking.hotelImage}
                                        alt={booking.hotelName}
                                    />

                                    <div className="reserved-trip-content">
                                        <span className="reserved-trip-status">
                                            Reserva demonstrativa
                                        </span>

                                        <h3>{booking.hotelName}</h3>

                                        <p>
                                            <MapPin size={15} />
                                            {booking.location}
                                        </p>

                                        <div className="reserved-trip-details">
                                            <span>
                                                Check-in: <strong>{formatDate(booking.checkIn)}</strong>
                                            </span>

                                            <span>
                                                Check-out: <strong>{formatDate(booking.checkOut)}</strong>
                                            </span>

                                            <span>
                                                {booking.guests} hóspedes · {booking.nights} noites
                                            </span>
                                        </div>

                                        <div className="reserved-trip-footer">
                                            <strong>
                                                {formatCurrency(booking.total)}
                                            </strong>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    navigate(`/hoteis/${hotel?.id ?? booking.hotelId}`)
                                                }
                                            >
                                                Ver hotel <ArrowRight size={15} />
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>

        </main>
    );
}

export default MyTrips;
