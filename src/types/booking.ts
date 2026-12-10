export interface Booking{
    id: string;
    hotelId: number;
    hotelName: string;
    hotelImage: string;
    location: string;
    roomId: number;
    roomName: string;
    checkIn: string;
    checkOut: string;
    guests: number;
    nights: number;
    pricePerNight: number;
    total: number;
    createdAt: string;
}