// New York
import centralPark from "../assets/attractions/new-york/central-park.jpg"
import timesSquare from "../assets/attractions/new-york/times-square.jpg"
import empireStateBuilding from "../assets/attractions/new-york/empire-state-building.jpg"
import metropolitanMuseum from "../assets/attractions/new-york/metropolitan-museum.jpg"

// Miami 
import southBeach from "../assets/attractions/miami/south-beach.jpg"
import oceanDrive from "../assets/attractions/miami/ocean-drive.jpg"
import lincolnRoad from "../assets/attractions/miami/liconln-road.jpg"
import wynwoodWalls from "../assets/attractions/miami/wynwood-walls.jpg"

// Orlando 
import magicKingdom from "../assets/attractions/orlando/magic-kingdom.jpg"
import universalCityWalk from "../assets/attractions/orlando/universal-citywalk.jpg"
import iconPark from "../assets/attractions/orlando/icon-park.jpg"
import disneySprings from "../assets/attractions/orlando/disney-springs.jpg"

// Los Angeles
import hollywoodSing from "../assets/attractions/california/hollywood.jpg"
import santaMonicaPier from "../assets/attractions/california/santa-monica.jpg"
import griffithObservatory from "../assets/attractions/california/griffth.jpg"
import universalStudioHollywood from "../assets/attractions/california/universal.jpg"

// Chicago
import chicagoRiverwallk from "../assets/attractions/chicago/riverwallk.jpg"
import millenniumPark from "../assets/attractions/chicago/millenniumpark.jpg"
import chicago360 from "../assets/attractions/chicago/chicago360.jpg"
import artInstitute from "../assets/attractions/chicago/artinstitute.jpg"

// Las Vegas
import bellagiofountains from "../assets/attractions/las-vegas/bellagio-fountains.jpg"
import lasVegasStrip from "../assets/attractions/las-vegas/las-vegas-strip.jpg"
import fremontStreet from "../assets/attractions/las-vegas/fremont-street.jpg"
import highRoller from "../assets/attractions/las-vegas/high-roolwe.jpg"

// San Francisco
import goldenGateBridge from "../assets/attractions/san-francisco/golden-gate-bridge.jpg"
import alcatrazIsland from "../assets/attractions/san-francisco/alcatraz-island.jpg"
import pier39 from "../assets/attractions/san-francisco/pier.jpg"
import lombardStreet from "../assets/attractions/san-francisco/lombard-street.jpg"

// Washington, D.C.
import whiteHouse from "../assets/attractions/washington/casa-branca.jpg"
import usCapitol from "../assets/attractions/washington/capitolio.jpg"
import lincolnMemorial from "../assets/attractions/washington/lincoln-memorial.jpg"
import washingtonMonument from "../assets/attractions/washington/washington-monument.jpg"

// Dallas
import reunionTower from "../assets/attractions/texas/reunion-tower.jpg"
import dallasArboretum from "../assets/attractions/texas/dallas-arboretum.jpg"
import sixthFloorMuseum from "../assets/attractions/texas/museum.jpg"
import klydeWarrenPark from "../assets/attractions/texas/klyde-warren-park.jpg"

export interface Attraction{
    id: string;
    name: string;
    description: string;
    destination: "New York" | "Miami" | "Orlando" | "Los Angeles" | "Chicago" | "Las Vegas" | "San Francisco" | "Washington, D.C." | "Dallas";
    image: string;
    latitude: number;
    longitude: number;
}

export const attractions: Attraction[] = [
    // NOVA YORK
    {
        id: "central-park",
        name: "Central Park",
        description: "Um parque icônico para caminhar, relaxar e apreciar a natureza em Manhattan.",
        destination: "New York",
        image: centralPark,
        latitude: 40.7829,
        longitude: -73.9654,
    },
    {
        id: "times-square",
        name: "Times Square",
        description: "Painéis luminosos, lojas, restaurantes e entretenimento no coração de Manhattan.",
        destination: "New York",
        image: timesSquare,
        latitude: 40.758,
        longitude: -73.9855,
    },
    {
        id: "empire-state-building",
        name: "Empire State Building",
        description: "Um dos arranha-céus mais famosos do mundo, com observatórios e vistas panorâmicas.",
        destination: "New York",
        image: empireStateBuilding,
        latitude: 40.7484,
        longitude: -73.9857,
    },
    {
        id: "metropolitan-museum",
        name: "The Metropolitan Museum of Art",
        description: "Museu reconhecido por suas coleções de arte de diferentes épocas e culturas.",
        destination: "New York",
        image: metropolitanMuseum,
        latitude: 40.7794,
        longitude: -73.9632,
    },

    // MIAMI

    {
        id: "south-beach",
        name: "South Beach",
        description: "Praia famoso pela areia clara, pelo mar azul e pela atmosfera descontrada.",
        destination: "Miami",
        image: southBeach,
        latitude: 25.7826,
        longitude: -80.1341,
    },
    {
        id: "ocean-drive",
        name: "Ocean Drive",
        description: "Avenida conhecida pela arquitetura Art Déco, palmeiras e restaurantes.",
        destination: "Miami",
        image: oceanDrive,
        latitude: 25.7781,
        longitude: -80.1312,
    },
    {
        id: "lincoln-road",
        name: "Lincoln Road",
        description: "Calçadão comercial com lojas, cafés e restaurantes ao ar livre.",
        destination: "Miami",
        image: lincolnRoad,
        latitude: 25.7906,
        longitude: -80.1403,
    },
    {
        id: "wynwood-walls",
        name: "Wynwood Walls",
        description: "Espaço de arte urbana conhecido por seus murais coloridos e obras contemporâneas.",
        destination: "Miami",
        image: wynwoodWalls,
        latitude: 25.8011,
        longitude: -80.1995,
    },

    // ORLANDO
    {
        id: "magic-kingdom",
        name: "Magic Kingdom Park",
        description: "Parque temático conhecido pelo Castelo da Cinderela e atrações para toda a família.",
        destination: "Orlando",
        image: magicKingdom,
        latitude: 28.4177,
        longitude: -81.5812,
    },
    {
        id: "universal-citywalk",
        name: "Universal CityWalk",
        description: "Complexo de entretenimento com restaurantes, lojas e diversão noturna.",
        destination: "Orlando",
        image: universalCityWalk,
        latitude: 28.4744,
        longitude: -81.4678,
    },
    {
        id: "icon-park",
        name: "ICON Park",
        description: "Área de lazer com roda-gigante, restaurantes e diversas atrações.",
        destination: "Orlando",
        image: iconPark,
        latitude: 28.4435,
        longitude: -81.4698,
    },
    {
        id: "disney-springs",
        name: "Disney Springs",
        description: "Complexo de compras, gastronomia e entretenimento à beira da água.",
        destination: "Orlando",
        image: disneySprings,
        latitude: 28.3701,
        longitude: -81.5119,
    },

    // LOS ANGELES
    {
        id: "hollywood-sing",
        name: "Hollywood Sing",
        description: "O famoso letreiro de Hollywood, localizado nas colinas w símbolos de Los Angeles.",
        destination: "Los Angeles",
        image: hollywoodSing,
        latitude: 34.1341,
        longitude: -118.3215,
    },
    {
        id: "santa-monica-pier",
        name: "Santa Monica Pier",
        description: "Píer icônico à beira do Pacífico, conhecido pela roda-gigante, praia e atmosfera descontraida.",
        destination: "Los Angeles",
        image: santaMonicaPier,
        latitude: 34.0094,
        longitude: -118.4973,
    },
    {
        id: "griffith-observatory",
        name: "Griffith Observatory",
        description: "Observatório famoso por suas exposições astronômicas e vistas panarâmicas de Los Angeles.",
        destination: "Los Angeles",
        image: griffithObservatory,
        latitude: 34.1184,
        longitude: -118.3004,
    },
    {
        id: "universal-studios-hollywood",
        name: "Universal Studio Hollywood",
        description: "Parque temático e estúdio de cinema com atrações inspiradas em filmes e produções televisivas.",
        destination: "Los Angeles",
        image: universalStudioHollywood,
        latitude: 34.1381,
        longitude: -118.3534,
    },

    // CHICAGO
    {
        id: "chicago-riverwalk",
        name: "Chicago Riverwalk",
        description: "Um passeio encantador às margens do rio chicago, cdrcado por restaurantes, pontes e uma arquitetura impressionante.",
        destination: "Chicago",
        image: chicagoRiverwallk,
        latitude: 41.8882,
        longitude: -87.6268,
    },
    {
        id: "millennium-park",
        name: "Millennium Park",
        description: "Um dos parques mais famosos de Chicago, conhecido pela escultura Cloud Gate, também chamada de The Bean.",
        destination: "Chicago",
        image: millenniumPark,
        latitude: 41.8826,
        longitude: -87.6233,
    },
    {
        id: "360-chicagi",
        name: "360 CHICAGO",
        description: "observatório localizado no alto do edificio 875 North Michigan Avenue, com vistas panorâmicas da cidade e do Lago Michigan.",
        destination: "Chicago",
        image: chicago360,
        latitude: 41.8988,
        longitude: -87.6230,
    },
    {
        id: "art-institute-chicago",
        name: "Art Institute of Chicago",
        description: "Museu de arte reconhecido internacionalmente, com coleções ue abrangem diferentes períodos e movimentos artísticos.",
        destination: "Chicago",
        image: artInstitute,
        latitude: 41.8796,
        longitude: -87.6237,
    },
    {
        id: "bellagio-fountains",
        name: "Bellagio Fountais",
        description: "Espetáculo impressionante de fontes dançantes, com jatos de água sincronizados com música e iluminação em frente ao famoso Bellagio Hotel.",
        destination: "Las Vegas",
        image: bellagiofountains,
        latitude: 36.1126,
        longitude: -115.1767,
    },
    {
        id: "las-vegas-strip",
        name: "Las Vegas Strip",
        description: "A avenida mais famosa de Las Vegas, repleta de hotéis luxuosos, cassinos, restaurantes, letreiros iluminosos e entretenimento.",
        destination: "Las Vegas",
        image: lasVegasStrip,
        latitude: 36.1147,
        longitude: -115.1728,
    },
    {
        id: "fremont-street",
        name: "Fremont Street Experience",
        description: "Rua de entretenimento conhecida pelo gigantesco teto de LED Viva Vision, cassinos históricos, letreiros de neon e espetáculos de luzes.",
        destination: "Las Vegas",
        image: fremontStreet,
        latitude: 36.1707,
        longitude: -115.1681,
    },
    {
        id: "high-roller",
        name: "High Roller",
        description: "Uma gigantesca roda-gigante de onservação que oferece uma vista panorâmica impressionante de Las Vegas e seus hotéis iluminados.",
        destination: "Las Vegas",
        image: highRoller,
        latitude: 36.1176,
        longitude: -115.1681,
    },

    // SAN FRANCISCO

    {
        id: "golden-gate-bridge",
        name: "Golden Gate Bridge",
        description: "Uma das pontes mais famosas do mundo, conhecida por sua impressionante estrutura vermelha e pelas vistas espetacular da Baía de San Francisco.",
        destination: "San Francisco",
        image: goldenGateBridge,
        latitude: 37.8199,
        longitude: -122.4783,
    },
    {
        id: "alcatraz-island",
        name: "Alcatraz Island",
        description: "Ilha histórica que abrigou uma antiga prisão federal e hoje oferece passeios e experiências sobre sua história.",
        destination: "San Francisco",
        image: alcatrazIsland,
        latitude: 37.8267,
        longitude: -122.4230,
    },
    {
        id: "pier-39",
        name: "Pier 39",
        description: "Famoso píer turístico com lojas, restaurantes, entretenimento e os conhecidos leões-marinhos que descansam nas plataformas flutuantes.",
        destination: "San Francisco",
        image: pier39,
        latitude: 37.8087,
        longitude: -122.4098,
    },
    {
        id: "lombard-street",
        name: "Lombard Street",
        description: "Uma das ruas mais famosas de San Francisco conhecida por suas curvas sinuosas, jardins floridos e belas contruções ao redor.",
        destination: "San Francisco",
        image: lombardStreet,
        latitude: 37.8021,
        longitude: -122.4187,
    },

    // WASHINGTON, D.C.

    {
        id: "white-house",
        name: "Casa Branca",
        description: "Residência oficial e local de trabalho do presidente dos Estados Unidos, conhecido por sua arquitetura e neoclássica e importância histórica.",
        destination: "Washington, D.C.",
        image: whiteHouse,
        latitude: 38.8977,
        longitude: -77.0365,
    },
    {
        id: "us-capitol",
        name: "Capitólio dos Estados Unidos",
        description: "Sede do Congresso americano, famoso por sua impressionante cúpula branca e arquitetura monumental.",
        destination: "Washington, D.C.",
        image: usCapitol,
        latitude: 38.8899,
        longitude: -77.0091,
    },
    {
        id: "lincoln-memorial",
        name: "Lincoln Memorial",
        description: "Monumento histórico dedicado ao presidente Abraham Lincoln, com grandes colunas e uma vista marcante do National Mall.",
        destination: "Washington, D.C.",
        image: lincolnMemorial,
        latitude: 38.8893,
        longitude: -77.0502,
    },
    {
        id: "washington-monument",
        name: "Washington Monument",
        description: "Obelisco monumental construído em homenagem a George Washington, um dos principais símbolos da capital americana.",
        destination: "Washington, D.C.",
        image: washingtonMonument,
        latitude: 38.8895,
        longitude: -77.0353,
    },

    // Dallas

    {
        id: "reunion-tower",
        name: "Reunion Tower",
        description: "Um dos principais símbolos de Dallas, com seu famoso globo iluminado e um observatório que oferece vistas panorâmicas da cidade.",
        destination: "Dallas",
        image: reunionTower,
        latitude: 32.7767,
        longitude: -96.8089,
    },
    {
        id: "dallas-arboretum",
        name: "Dallas Arboretum and Botanical Garden",
        description: "Um belíssimo jardim botânico às margens do White Rock Lake, conhecido por seus jardins floridos, paisagismo e paisagens naturais.",
        destination: "Dallas",
        image: dallasArboretum,
        latitude: 32.8237,
        longitude: -96.7168,
    },
    {
        id: "sixth-floor-museum",
        name: "The Sixth Floor Museum at Dealey Plaza",
        description: "Museu histórico instalado no antigo Texas School Book Depository, que apresenta exposições sobre a vida, a presidência e o assassinato de John F. Kennedy.",
        destination: "Dallas",
        image: sixthFloorMuseum,
        latitude: 32.7795,
        longitude: -96.8083,
    },
    {
        id: "Klyde-warren-park",
        name: "Klyde Warren Park",
        description: "Um parque urbano construído sobre uma rodovia, com jardins, gramados, áreas de convivência e uma bela integração com o centro de Dallas.",
        destination: "Dallas",
        image: klydeWarrenPark,
        latitude: 32.7893,
        longitude: -96.8017,
    },
]