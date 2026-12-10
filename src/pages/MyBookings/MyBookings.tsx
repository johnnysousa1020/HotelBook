import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Booking } from "../../types/booking";
import { rooms } from "../../data/rooms";
import "./MyBookings.css"

function MyBooking(){
    const navigate = useNavigate()

    const [bookings, setBookings] = useState<Booking[]>([])

    function handleCancelBooking(id: string){
        const confirmed = window.confirm(
            "Tem certeza de que deseja cancelar esta reserva?"
        )

        if(!confirmed){
            return
        }

        const updatedBookings = bookings.filter(
            (booking) => booking.id !== id
        )

        localStorage.setItem(
            "hotelbook-bookings",
            JSON.stringify(updatedBookings)
        )

        setBookings(updatedBookings)
    }

    useEffect(() => {
        const savedBookings: Booking[] = JSON.parse(
            localStorage.getItem("hotelbook-bookings") || "[]"
        );

        setBookings(savedBookings)
    }, [])

    function formatDate(date: string){
        if(!date || date === "Invalid Date"){
            return "Data não informada"
        }

        const [year, month, day] = date.split("-")

        if(!year || !month || !day){
            return "Data inválida"
        }

        return `${day}/${month}/${year}`
    }

    function formatCurrency(value: number){
        return value.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
        })
    }

    return(
        <main className="my-bookings-page">
            <header className="my-bookings-header">
                <span>HOTELBOOK / MINHAS RESERVAS</span>
                <h1>Minhas reservas</h1>
                <p>
                    Acompanhe os detalhes das duas hospedagens.
                </p>
            </header>

            {bookings.length === 0 ? (
                <section className="bookings-empty">
                    <div className="bookings-empty-icon">🏨</div>
                    <h2>Você ainda não tem reservas</h2>
                    <p>
                        Explore nossos hotéis e planeje sua próxima viagem.
                    </p>

                    <button onClick={() => navigate("/")}>
                        Explorar hotéis
                    </button>
                </section>
            ) : (
                <section className="my-bookings-list">
                    <div className="bookings-count">
                        {bookings.length}{""}
                        {bookings.length === 1
                        ? " reserva encontrada"
                        : " reservas encontradas"}
                    </div>

                    {bookings.map((booking) =>{
                        const room = rooms.find(
                            (item) => item.id === booking.roomId
                        )

                        return(
                        <article className="my-booking-card" key={booking.id}>
                            <img 
                            className="my-booking-image" 
                            src={room?.image || booking.hotelImage} 
                            alt={room?.name || booking.hotelName} />

                            <div className="my-booking-content">
                                <div className="my-booking-title">
                                    <div>
                                        <h2>{room?.name || booking.hotelName}</h2>
                                        <p>{booking.hotelName}</p>
                                        <p>{booking.location}</p>
                                    </div>

                                    <span className="bookings-status">
                                        Demonstrativa
                                    </span>
                                </div>

                                <div className="my-booking-details">
                                    <div>
                                        <span>Check-in</span>
                                        <strong>{formatDate(booking.checkIn)}</strong>
                                    </div>

                                    <div>
                                        <span>Check-out</span>
                                        <strong>{formatDate(booking.checkOut)}</strong>
                                    </div>

                                    <div>
                                        <span>Hóspedes</span>
                                        <strong>{booking.guests}</strong>
                                    </div>

                                    <div>
                                        <span>Noites</span>
                                        <strong>{booking.nights}</strong>
                                    </div>
                                </div>

                                <div className="my-booking-footer">
                                    <div>
                                        <span>Valor total</span>
                                        <strong>{formatCurrency(booking.total)}</strong>
                                    </div>

                                    <div className="my-booking-actions">
                                    <button className="view-hotel-button" 
                                    onClick={() => navigate(`/hoteis/${booking.hotelId}`)}>
                                        Ver hotel
                                    </button>

                                    <button className="cancel-booking-button" 
                                    onClick={() => handleCancelBooking(booking.id)}>
                                        Cancelar reserva
                                    </button>
                                    </div>
                                </div>
                            </div>
                        </article>
                        )
                    })}
                </section>
            )}
        </main>
    )
}

export default MyBooking;