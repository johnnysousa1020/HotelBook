import React, { useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import type { Booking as BookingData } from "../../types/booking";
import { hotels } from "../../data/hotels";
import { rooms } from "../../data/rooms";
import "./Booking.css";

function Booking() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialCheckin = searchParams.get("checkIn") || "";
  const initialCheckOut = searchParams.get("checkOut") || "";
  const initialGuests = Number(searchParams.get("guests")) || 1;

  const [checkIn, setCheckIn] = useState(initialCheckin);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);

  const hotelId = Number(id);
  const hotel = hotels.find((item) => item.id === hotelId);

  const requestedRoomId = Number(searchParams.get("roomId"));

  const room =
    rooms.find(
      (item) =>
        item.id === requestedRoomId &&
        item.hotelId === hotelId
    ) ?? rooms.find((item) => item.hotelId === hotelId);

  if (!hotel) {
    return (
      <main className="booking-page">
        <h1>Hotel não encontrado</h1>
        <button onClick={() => navigate("/")}>
          Voltar ao início
        </button>
      </main>
    );
  }

  if (!room) {
    return (
      <main className="booking-page">
        <h1>Quarto não encontrado</h1>
        <button onClick={() => navigate(`/hoteis/${hotelId}`)}>
          Voltar para o hotel
        </button>
      </main>
    );
  }

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;

    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);
    const difference = end.getTime() - start.getTime();

    return difference > 0
      ? difference / (1000 * 60 * 60 * 24)
      : 0;
  };

  const nights = calculateNights();
  const total = room ? nights * room.price : 0;
  //const total = nights * room.price;

  function handleBooking(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if(!hotel || !room){
        alert("Dados do hotel ou do quarto não foram encontrados.")
        return;
    }

    if (!checkIn || !checkOut || nights <= 0) {
      alert("Selecione datas válidas para sua estadia.");
      return;
    }

    if (checkIn < new Date().toLocaleDateString("en-CA")) {
      alert("A data de entrada não pode estar no passado.");
      return;
    }

    if (guests < 1 || guests > room.capacity) {
      alert(`Este quarto permite até ${room.capacity} hóspedes.`);
      return;
    }

    const newBooking: BookingData = {
      id: crypto.randomUUID(),
      hotelId: hotel.id,
      hotelName: hotel.name,
      hotelImage: hotel.image,
      location: hotel.location,
      roomId: room.id,
      roomName: room.name,
      checkIn,
      checkOut,
      guests,
      nights,
      pricePerNight: room.price,
      total,
      createdAt: new Date().toISOString(),
    };

    const savedBookings: BookingData[] = JSON.parse(
      localStorage.getItem("hotelbook-bookings") || "[]"
    );

    savedBookings.push(newBooking);

    localStorage.setItem(
      "hotelbook-bookings",
      JSON.stringify(savedBookings)
    );

    navigate(`/reserva-confirmada/${newBooking.id}`)
  }

  return (
    <main className="booking-page">
      <button
        className="booking-back-button"
        type="button"
        onClick={() => navigate(-1)}
      >
        ⇦ Voltar
      </button>

      <header className="booking-header">
        <span>HOTELBOOK / RESERVAS</span>
        <h1>Reserve sua hospedagem</h1>
        <p>Confira os detalhes e prepare sua próxima viagem.</p>
      </header>

      <div className="booking-content">
        <form className="booking-form" onSubmit={handleBooking}>
          <h2>Detalhes da hospedagem</h2>

          <div className="booking-hotel">
            <img src={room.image} alt={room.name} />

            <div>
              <h3>{hotel.name}</h3>
              <p>{hotel.location}</p>
              <span>⭐ {hotel.rating} avaliações</span>
              <p><strong>{room.name}</strong></p>
              <p>{room.bedtType} · Até {room.capacity} hóspedes</p>
            </div>
          </div>

          <div className="booking-fields">
            <label>
              Data de entrada
              <input
                type="date"
                value={checkIn}
                min={new Date().toLocaleDateString("en-CA")}
                onChange={(event) => {
                  setCheckIn(event.target.value);
                  if (checkOut && event.target.value >= checkOut) {
                    setCheckOut("");
                  }
                }}
                required
              />
            </label>

            <label>
              Data de saída
              <input
                type="date"
                value={checkOut}
                min={checkIn || new Date().toLocaleDateString("en-CA")}
                onChange={(event) => setCheckOut(event.target.value)}
                required
              />
            </label>
          </div>

          <label className="booking-guests">
            Quantidade de hóspedes
            <select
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
          </label>

          <button className="booking-confirm-button" type="submit">
            Confirmar reserva demonstrativa
          </button>
        </form>

        <aside className="booking-price-card">
          <h2>Resumo do preço</h2>
          <p className="booking-price-name">{room.name}</p>

          <div className="booking-price-row">
            <span>Preço por noite</span>
            <strong>
              {room.price.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </strong>
          </div>

          <div className="booking-price-row">
            <span>Noites</span>
            <strong>{nights}</strong>
          </div>

          <div className="booking-price-row">
            <span>Hóspedes</span>
            <strong>{guests}</strong>
          </div>

          <div className="booking-price-total">
            <span>Valor total</span>
            <strong>
              {total.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </strong>
          </div>

          <p className="booking-price-noite">
            Valor demonstrativo, calculado pelo preço do quarto selecionado.
          </p>
        </aside>
      </div>
    </main>
  );
}

export default Booking;