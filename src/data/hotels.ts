import type { Hotel } from "../types/hotel";

// Grand Manhattan Hotel
import grandFachada from "../assets/grand-manhattan/fachada.jpg"
import grandQuarto from "../assets/grand-manhattan/quarto.jpg"
import grandBanheiro from "../assets/grand-manhattan/banheiro.jpg"
import grandLazer from "../assets/grand-manhattan/lazer.jpg"

// Miami Beacg Resort
import miamiFachada from "../assets/miami-beach/fachada.jpg"
import miamiQuarto from "../assets/miami-beach/quarto.jpg"
import miamiBanheiro from "../assets/miami-beach/banheiro.jpg"
import miamiLazer from "../assets/miami-beach/lazer.jpg"

// Lakeview Orlando
import orlandoFachada from "../assets/lakeview-orlando/fachada.jpg"
import orlandoQuarto from "../assets/lakeview-orlando/quarto.jpg"
import orlandoBanheiro from "../assets/lakeview-orlando/banheiro.jpg"
import orlandoLazer from "../assets/lakeview-orlando/lazer.jpg"

// Pacific Grand Hotel
import pacificFachada from "../assets/pacific-grand/fachada.jpg"
import pacificQuarto from "../assets/pacific-grand/quarto.jpg"
import pacificBanheiro from "../assets/pacific-grand/banheiro.jpg"
import pacificLazer from "../assets/pacific-grand/lazer.jpg"

// Chicago Skyline Hotel
import chicagoFachada from "../assets/chicago-skline/fachada.jpg"
import chicagoQuarto from "../assets/chicago-skline/quarto.jpg"
import chicagoBanheiro from "../assets/chicago-skline/banheiro.jpg"
import chicagoLazer from "../assets/chicago-skline/lazer.jpg"

// Las Vegas Grand Royale
import vegasFachada from "../assets/las-vegas-grand-roylane/fachada.jpg"
import vegasQuarto from "../assets/las-vegas-grand-roylane/quarto.jpg"
import vegasBanheiro from "../assets/las-vegas-grand-roylane/banheiro.jpg"
import vegasLazer from "../assets/las-vegas-grand-roylane/lazer.jpg"

// Golden Gate Grand Hotel
import goldenFachada from "../assets/golden-gate-grand-hotel/fachada.jpg"
import goldenQuarto from "../assets/golden-gate-grand-hotel/quarto.jpg"
import goldenBanheiro from "../assets/golden-gate-grand-hotel/banheiro.jpg"
import goldenLazer from "../assets/golden-gate-grand-hotel/lazer.jpg"

// Capital Grand Hotel
import capitalFachada from "../assets/capital-grand/fachada.jpg"
import capitalQuarto from "../assets/capital-grand/quarto.jpg"
import capitalBanheiro from "../assets/capital-grand/banheiro.jpg"
import capitalLazer from "../assets/capital-grand/lazer.jpg"

// Empire Central Hotel
import empireFachada from "../assets/empire-central-hotel/fachada.jpg"
import empireQuarto from "../assets/empire-central-hotel/quarto.jpg"
import empireBanheiro from "../assets/empire-central-hotel/banheiro.jpg"
import empireLazer from "../assets/empire-central-hotel/lazer.jpg"

// Texas Grand Hotel
import texsaFachada from "../assets/texas-grand-hotel/fachada.jpg"
import texasQuarto from "../assets/texas-grand-hotel/quarto.jpg"
import texasBanheiro from "../assets/texas-grand-hotel/banheiro.jpg"
import texasLazer from "../assets/texas-grand-hotel/lazer.jpg"

export const hotels: Hotel[] = [
    {
        id: 1,
        name: "Grand Manhattan Hotel",
        location: "New York, Estados Unidos",
        rating: 4.8,
        reviews: 1280,
        price: 450,
        image: grandFachada,
        images: [
            grandFachada,
            grandQuarto,
            grandBanheiro,
            grandLazer,
        ],
        amenities: ["Wi-Fi", "Piscina", "Café da manhã"],
        categories: [
            "Vista para a cidade",
            "Luxo",
            "Romântico"
        ],
        description: "Uma hospedagem confortável para aproveitar a cidade",
        availableRooms: 8,
        latitude: 40.7484,
        longitude: -73.9857,
    },
    {
        id: 2,
        name: "Miami Beach Resolt",
        location: "Miami, Estados Unidos",
        rating: 4.7,
        reviews: 986,
        price: 380,
        image: miamiFachada,
        images: [
            miamiFachada,
            miamiQuarto,
            miamiBanheiro,
            miamiLazer,
        ],
        amenities: ["Wi-Fi", "Praia", "piscina"],
        categories: [
            "Frente para o mar",
            "Melhor custo-benefício",
            "Romântico"
        ],
        description: "Uma hospedagem icrivel com piscina e próximo a praia",
        availableRooms: 9,
        latitude: 25.7826,
        longitude: -80.1341,
    },
    {
        id: 3,
        name: "Lakeview Orlando",
        location: "Orlando, Estados Unidos",
        rating: 4.6,
        reviews: 754,
        price: 320,
        image: orlandoFachada,
        images: [
            orlandoFachada,
            orlandoQuarto,
            orlandoBanheiro,
            orlandoLazer,
        ],
        amenities: ["Wi-Fi", "Estacionamento", "Academia"],
        categories: [
            "Natureza",
            "Melhor custo-benefício",
            "Para famílias"
        ],
        description: "Uma hospedagem incrivel para aproveitar em familía",
        availableRooms: 7,
        latitude: 28.3701,
        longitude: -81.5190,
    },
    {
        id: 4,
        name: "Pacific Grand Hotel",
        location: "Los Angeles, Califórnia, Estados Unidos",
        rating: 4.8,
        reviews: 920,
        price: 420,
        image: pacificFachada,
        images: [
            pacificFachada,
            pacificQuarto,
            pacificBanheiro,
            pacificLazer,
        ],
        amenities: ["Wi-Fi", "Piscina", "Academia", "Restaurante"],
        categories: [
            "Vista para a cidade",
            "Luxo"
        ],
        description: "Uma hospedagem sofisticada em Los Angeles com ambientes modernos e uma área de lazer elegante",
        availableRooms: 10,
        latitude: 34.0522,
        longitude: -118.2437,
    },
    {
        id: 5,
        name: "Chicago Skyline Hotel",
        location: "Chicago, Illinois, Estados Unidos",
        rating: 4.8,
        reviews: 1120,
        price: 390,
        image: chicagoFachada,
        images: [
            chicagoFachada,
            chicagoQuarto,
            chicagoBanheiro,
            chicagoLazer,
        ],
        amenities: ["Wi-Fi", "Piscina", "Academia", "Restaurante", "Vista panorâmica"],
        categories: [
            "Vista para a cidade",
            "Melhor custo-benefício"
        ],
        description: "Uma hospedagem sofisticada em Chicago, com arquitetura contemporânea, ambientes elegantes e uma vista incrível do skyline da cidade.",
        availableRooms: 8,
        latitude: 41.8781,
        longitude: -87.6298,
    },
    {
        id: 6,
        name: "Las Vegas Grand Royale",
        location: "Las Vegas, Nevada, Estados Unidos",
        rating: 4.9,
        reviews: 1450,
        price: 450,
        image: vegasFachada,
        images: [
            vegasFachada,
            vegasQuarto,
            vegasBanheiro,
            vegasLazer,
        ],
        amenities: ["Wi-Fi", "Piscina", "Academia", "Restaurante", "Bar", "Vista panorâmica"],
        categories: [
            "Vista para a cidade",
            "Luxo",
            "Romântico"
        ],
        description: "Uma experiência de luxo em Las Vegas, com arquitetura contemporânea, suítes sofisticadas, piscina espetacular e uma vista incrível da famosa Las Vegas Strip.",
        availableRooms: 12,
        latitude: 36.1699,
        longitude: -115.1398,
    },
    {
        id: 7,
        name: "Golden Gate Grand Hotel",
        location: "San Francisco, Califórnia, Estados Unidos",
        rating: 4.9,
        reviews: 1180,
        price: 480,
        image: goldenFachada,
        images: [
            goldenFachada,
            goldenQuarto,
            goldenBanheiro,
            goldenLazer,
        ],
        amenities: ["Wi-Fi", "Piscina", "Academia", "Restaurante", "Bar", "Vista panorâmica"],
        categories: [
            "Vista para a cidade",
            "Natureza",
            "Luxo"
        ],
        description: "Uma experiência de luxo em San Francisco, com arquitetura contemporânea, suítes sofisticadas, piscina de borda infinita e uma vista espetacular da Golden Gate Bridge.",
        availableRooms: 10,
        latitude: 37.8199,
        longitude: -122.4783,
    },
    {
        id: 8,
        name: "Capital Grand Hotel",
        location: "Washington, D.C., Estados Unidos",
        rating: 4.9,
        reviews: 1050,
        price: 520,
        image: capitalFachada,
        images: [
            capitalFachada,
            capitalQuarto,
            capitalBanheiro,
            capitalLazer,
        ],
        amenities: ["Wi-Fi", "Piscina panorâmica", "Academia", "Restaurante", "Bar", "Vista panorâmica"],
        categories: [
            "Vista para a cidade",
            "Luxo"
        ],
        description: "Uma experiência de luxo em Washington, D.C., com arquitetura inspirada na elegância americana, suítes presidenciais, banheiro sofisticado e uma piscina panorâmica com vista para os monumentos da capital.",
        availableRooms: 10,
        latitude: 38.8895,
        longitude: -77.0353,
    },
    {
        id: 9,
        name: "Empire Central Hotel",
        location: "Manhattan, New York., Estados Unidos",
        rating: 4.9,
        reviews: 1320,
        price: 560,
        image: empireFachada,
        images: [
            empireFachada,
            empireQuarto,
            empireBanheiro,
            empireLazer,
        ],
        amenities: ["Wi-Fi", "Piscina panorâmica", "Academia", "Restaurante", "Bar", "Vista panorâmica", "Rooftop"],
        categories: [
            "Vista para a cidade",
            "Luxo",
            "Romântico"
        ],
        description: "Uma experiência de luxo contemporânea em Manhattan, próximo a Times Square, com suítes sofisticadas, arquitetura moderna, vistas panorâmicas de Nova York e uma espetacular piscina de borda infinita na cobertura.",
        availableRooms: 10,
        latitude: 40.7590,
        longitude: -73.9845,
    },
    {
        id: 10,
        name: "Texas Grand Hotel",
        location: "Dallas, Texas., Estados Unidos",
        rating: 4.9,
        reviews: 1250,
        price: 490,
        image: texsaFachada,
        images: [
            texsaFachada,
            texasQuarto,
            texasBanheiro,
            texasLazer,
        ],
        amenities: ["Wi-Fi", "Piscina panorâmica", "Academia", "Restaurante", "Bar", "Vista panorâmica", "Rooftop"],
        categories: [
            "Vista para a cidade",
            "Luxo"
        ],
        description: "Uma experiência de luxo contemporâneo em Dallas, com arquitetura sofisticada, suítes elegantes, banheiros com acabamento em pedra naturtal e uma espetacular piscina de borda infinita com vista para skyline da cidade.",
        availableRooms: 10,
        latitude: 32.7767,
        longitude: -96.7970,
    },
]