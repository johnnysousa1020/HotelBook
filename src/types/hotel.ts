export interface Hotel {
    id: number;
    name: string;
    location: string;
    rating: number;
    reviews: number;
    price: number;
    image: string;
    images: string[];
    amenities: string[];
    description: string;
    availableRooms: number;
    latitude: number;
    longitude: number;
    categories: string[];
}

export interface Room {
    id: number;
    hotelId: number;
    name: string;
    images?: string[];
    description: string;
    price: number;
    image: string;
    capacity: number;
    bedtType: string;
    amenities: string[];
}