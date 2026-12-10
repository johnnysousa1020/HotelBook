import { NavLink } from "react-router-dom"
import { House, Compass, Hotel, CalendarDays, Plane, Heart, Tag, Settings, CircleHelp, X } from "lucide-react"
import "./Sidebar.css"

interface SidebarProps{
    isOpen: boolean,
    onClose: () => void
}

function Sidebar({ isOpen, onClose }: SidebarProps){
    return(
        <>
        <button
        type="button"
        className={`sidebar-overlay ${isOpen ? "visible" : ""}`}
        onClick={onClose}
        aria-label="Fechar menu"
        tabIndex={isOpen ? 0 : -1}
        aria-hidden={!isOpen}
        />

        <aside 
        id="hotelbook-sidebar" 
        className={`sidebar ${isOpen ? "sidebar-open" : ""}`} 
        aria-label="Menu principal"
        aria-hidden={!isOpen && undefined}>

            <div className="sidebar-heading">
            <NavLink to="/" className="sidebar-logo" onClick={onClose}>
                <span className="sidebar-log-icon">
                    <Hotel size={23} strokeWidth={2.2}/>
                </span>

                <h1>Hotel<span>Book</span></h1>
            </NavLink>

            <button 
            type="button"
            className="sidebar-close"
            onClick={onClose}
            aria-label="Fechar menu">
                <X size={23}/>
            </button>
            </div>

            <nav className="sidebar-menu" aria-label="Navegação principal">
                <NavLink to="/" end onClick={onClose}>
                <House className="sidebar-icon" size={20}/>
                <span className="sidebar-label">Início</span>
                </NavLink>

                <NavLink to="/explorar" onClick={onClose}>
                <Compass className="sidebar-icon" size={20}/>
                <span className="sidebar-label">Explorar</span>
                </NavLink>

                <NavLink to="/hoteis" onClick={onClose}>
                <Hotel className="sidebar-icon" size={20}/>
                <span className="sidebar-label">Hotéis</span>
                </NavLink>

                <NavLink to="/minhas-reservas" onClick={onClose}>
                <CalendarDays className="sidebar-icon" size={20}/>
                <span className="sidebar-label">Minhas Reservas</span>
                </NavLink>

                <NavLink to="/minhas-viagens" onClick={onClose}>
                <Plane className="sidebar-icon" size={20}/>
                <span className="sidebar-label">Minhas viagens</span>
                </NavLink>

                <NavLink to="/favoritos" onClick={onClose}>
                <Heart className="sidebar-icon" size={20}/>
                <span className="sidebar-label">Favoritos</span>
                </NavLink>

                <NavLink to="/ofertas" onClick={onClose}>
                <Tag className="sidebar-icon" size={20}/>
                <span className="sidebar-label">Ofertas</span>
                </NavLink>
            </nav>

            <div className="sidebar-bottom">
                <NavLink to="/configuracoes" onClick={onClose}>
                <Settings className="sidebar-icon" size={20}/>
                <span className="sidebar-label">Configurações</span>
                </NavLink>

                <NavLink to="/ajuda" onClick={onClose}>
                <CircleHelp className="sidebar-icon" size={20}/>
                <span className="sidedar-label">Ajuda</span>
                </NavLink>
            </div>
        </aside>
        </>
    )
}

export default Sidebar