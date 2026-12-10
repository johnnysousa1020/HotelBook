import SearchBox from "../../components/SearchBox/SearchBox"
import TripCard from "../../components/TripCard/TripCard"
import CategoryCard from "../../components/CategoryCard/CategoryCard"
import HotelCard from "../../components/HotelCard/HotelCard"
import { hotels } from "../../data/hotels"
import { categories } from "../../data/categories"
import { trips } from "../../data/trips"
import { useState } from "react"
import "./Home.css"

function Home(){
const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

const filteredHotels = selectedCategory
    ? hotels.filter((hotel) => hotel.categories.includes(selectedCategory))
    : hotels

function handleCategorySelect(categoryName: string) {
    setSelectedCategory((current) =>
        current === categoryName ? null : categoryName
    )

    document.getElementById("hotels-section")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    })
}

    return(
        <main className="home">
            
            <section className="home-hero">
            <div className="home-welcome">
                <div className="welcome-content">
                    <span className="welcome-label">
                        SUA PRÓXIMA VIAGEM COMEÇA AQUI
                    </span>

                    <h1>
                        Viajar bem começa
                        <br />
                        com a hospedagem certa.
                    </h1>

                    <p>
                        Encontre lugares incríveis para sua próxima viagem
                        e transforme cada estadia em uma ótima experiência.
                    </p>
                </div>

                <div className="welcome-decoration" aria-hidden="true">
                    <span className="decoration-icon">✦</span>
                    <span className="decoration-circle"></span>
                    <span className="decoration-small-circle"></span>
                </div>

                </div>

                <section className="home-search">
                <div className="search-heading">
                <h2>Encontre sua hospedagem</h2>
                <p>Para onde vamos viajar?</p>
                <SearchBox />
                </div>
                </section>

            </section>

            <section className="trips-section home-section">
                <div className="section-header">
                    <div>
                        <span className="section-eyebrow">
                            SEUS PLANOS
                        </span>
                        <h2>Continue planejando sua viagem</h2>
                        <p>Retorne seus planos de onde parou.</p>
                    </div>

                    <button
                    className="section-link"
                    onClick={() => 
                        document.getElementById("hotels-section")?.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        })
                    }>
                        Explorar hotéis <span>→</span>
                    </button>
                </div>

                <div className="trips-grid">
                    {trips.map((trip) => (
                        <TripCard 
                        key={trip.id}
                        trip={trip}/>
                    ))}
                </div>
            </section>

            <section className="categories-section home-section">
                <div className="section-header">
                    <div>
                        <span className="section-eyebrow">
                            DO SEU JEITO
                        </span>

                        <h2>Descubra hotéis pelo seu estilo</h2>
                        <p>
                            Escolha o tipo de experiência que combina com você
                        </p>
                    </div>
                    </div>

                    <div className="categories-grid">
                        {categories.map((category) => (
                            <CategoryCard 
                            key={category.id}
                            category={category}
                            onClick={() => handleCategorySelect(category.name)}
                            selected={selectedCategory === category.name}
                            hotelCount={hotels.filter((hotel) => 
                            hotel.categories.includes(category.name)
                          ).length}/>
                        ))}
                    </div>
            </section>

            <section className="hotel-section home-section" id="hotels-section">
                <div className="section-header">
                    <div>
                        <span className="section-eyebrow">
                            ESCOLHAS ESPECIAIS
                        </span>

                        <h2>
                            {selectedCategory
                            ? `Hotéis: ${selectedCategory}`
                            : "Hotéis em destaque"}
                        </h2>
                        <p>
                           {selectedCategory
                           ? `Confira as hospedagens da categoria ${selectedCategory}.`
                           : "Hospedagens selecionados para sua próxima aventura"}
                        </p>

                        {selectedCategory && (
                            <button className="clear-filter-button" onClick={() => setSelectedCategory(null)}>
                                Limpar filtro X
                            </button>
                        )}
                    </div>

                    
                </div>

                <div className="hotels-grid">
                    {filteredHotels.map((hotel) => (
                        <HotelCard 
                        key={hotel.id}
                        hotel={hotel}/>
                    ))}
                </div>
            </section>

            <footer className="home-footer">
                <span className="footer-brand">
                    Hotel<span>Book</span>
                </span>

                <p>
                    Sua próxima viagem merece uma ótima hospedagem
                </p>

                <span className="footer-copy">
                    {new Date().getFullYear()} HotelBook
                </span>
            </footer>
        </main>
    )
}

export default Home