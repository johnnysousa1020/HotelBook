import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SearchBox.css"

interface SearchData {
    destination: string;
    checkIn: string;
    checkOut: string;
    guests: number;
}

function SearchBox(){
    const navigate = useNavigate()

    const [searchData, setSearchData] = useState<SearchData>({
        destination: "",
        checkIn: "",
        checkOut: "",
        guests: 1,
    })


    const handleSearch = (event: 
        React.FormEvent<HTMLFormElement>) => {
            event.preventDefault();

            if(!searchData.destination.trim()){
                alert("Digite o destino da sua viagem")
                return
            }

            if(searchData.checkIn && searchData.checkOut){
                if(searchData.checkOut <= searchData.checkIn){
                    alert("O check-out deve ser posterior ao check-in")
                    return
                }
            }

            const params = new URLSearchParams({
                destination: searchData.destination.trim(),
                checkIn: searchData.checkIn,
                checkOut: searchData.checkOut,
                guests: String(searchData.guests)
            })

            navigate(`/buscar?${params.toString()}`)
        }

return(
        <form className="search-box" onSubmit={handleSearch}>

            <div className="search-field destination-field">
                <span className="search-field-icon" aria-hidden="true">📍</span>

                <div className="search-field-content">
                <label htmlFor="destination">Destino</label>
                <input
                id="destination" 
                type="text"
                placeholder="Digite a cidade"
                value={searchData.destination}
                onChange={(event) => 
                    setSearchData({
                        ...searchData,
                        destination: event.target.value,
                    })
                } />
                </div>
            </div>

            <div className="search-field date-field">
                <span className="search-field-icon" aria-hidden="true">📅</span>

                <div className="search-field-content">
                    <label htmlFor="checkIn">Check-in</label>
                    <input 
                    id="checkIn"
                    type="date"
                    min={new Date().toLocaleDateString("en-CA")}
                    value={searchData.checkIn}
                    onChange={(event) => 
                        setSearchData({
                            ...searchData,
                            checkIn: event.target.value,
                            checkOut: 
                             searchData.checkOut && 
                             searchData.checkOut <= event.target.value
                              ? ""
                              : searchData.checkOut
                        })
                    } 
                    />
                </div>
            </div>

            <div className="search-field date-field">
                <span className="search-field-icon" aria-hidden="true">📅</span>

                <div className="search-field-content">
                    <label htmlFor="checkOut">Check-out</label>
                    <input 
                    id="checkOut"
                    type="date"
                    min={searchData.checkIn ? new Date(
                        new Date(`${searchData.checkIn} T00:00:00`).getTime() + 86400000
                    )
                     .toLocaleDateString("en-CA")
                      : new Date().toLocaleDateString("en-CA")}
                    value={searchData.checkOut}
                    onChange={(event) => 
                        setSearchData({
                            ...searchData,
                            checkOut: event.target.value
                        })
                    } 
                    />
                </div>
            </div>

            <div className="search-field guestes-field">
                <span className="search-field-icon" aria-hidden="true">👥</span>

                <div className="search-field-content">
                    <label>Hóspedes</label>
                    <div className="guestss-control">
                        <button
                        type="button"
                        aria-label="Diminuir hóspedes"
                        disabled={searchData.guests <= 1}
                        onClick={() => 
                            setSearchData({
                                ...searchData,
                                guests: Math.max(1, searchData.guests - 1)
                            })
                        }
                        >
                            -
                        </button>

                        <span>{searchData.guests}</span>

                        <button
                        type="button"
                        aria-label="Aumentar hóspedes"
                        disabled={searchData.guests >= 10}
                        onClick={() => setSearchData({
                            ...searchData,
                            guests: Math.min(10, searchData.guests + 1)
                        })
                        }
                        >
                            +
                        </button>
                    </div>
                </div>
            </div>

            <button className="search-button" type="submit">
                <span aria-hidden="true">🔎</span>
                Pesquisar
            </button>

        </form>
    )
}


export default SearchBox;