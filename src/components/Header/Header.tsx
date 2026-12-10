import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
    Menu,
    Heart,
    Bell,
    UserRound,
    CalendarCheck,
    Settings,
    LogOut,
    ChevronDown,
    CheckCircle,
    Tag,
    Plane,
    CheckCheck,
    X,
} from "lucide-react"

import "./Header.css"

interface HeaderProps {
    onMenuClick: () => void
}

interface Notification {
    id: number
    type: "reservation" | "offer" | "trip"
    title: string
    description: string
    time: string
    read: boolean
}

const initialNotifications: Notification[] = [
    {
        id: 1,
        type: "reservation",
        title: "Reserva confirmada!",
        description: "Sua reserva no Grand Manhattan Hotel foi confirmada.",
        time: "Há 10 minutos",
        read: false,
    },
    {
        id: 2,
        type: "offer",
        title: "Nova oferta disponível",
        description: "Aproveite descontos especiais em hotéis de Miami.",
        time: "Há 2 horas",
        read: false,
    },
    {
        id: 3,
        type: "trip",
        title: "Lembrete de viagem",
        description: "Sua próxima viagem está chegando. Confira os detalhes!",
        time: "Ontem",
        read: false,
    },
]

function Header({ onMenuClick }: HeaderProps) {
    const navigate = useNavigate()

    const [notifications, setNotifications] = useState<Notification[]>(() => {
        try {
            const saved = localStorage.getItem("hotelbook-notifications-list")
            return saved ? JSON.parse(saved) as Notification[] : initialNotifications
        } catch {
            return initialNotifications
        }
    })

    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)

    const [profileOpen, setProfileOpen] = useState(false);
    const profileRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                profileRef.current &&
                !profileRef.current.contains(event.target as Node)
            ) {
                setProfileOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleNavigation = (path: string) => {
        setProfileOpen(false);
        navigate(path);
    };

    useEffect(() => {
        localStorage.setItem(
            "hotelbook-notifications-list",
            JSON.stringify(notifications)
        )
    }, [notifications])

    const unreadCount = notifications.filter(
        (notification) => !notification.read
    ).length

    const markAsRead = (id: number) => {
        setNotifications((previous) =>
            previous.map((notification) =>
                notification.id === id
                    ? { ...notification, read: true }
                    : notification
            )
        )
    }

    const markAllAsRead = () => {
        setNotifications((previous) =>
            previous.map((notification) => ({
                ...notification,
                read: true,
            }))
        )
    }

    const getNotificationIcon = (type: Notification["type"]) => {
        if (type === "reservation") {
            return <CheckCircle size={20} />
        }

        if (type === "offer") {
            return <Tag size={20} />
        }

        return <Plane size={20} />
    }

    return (
        <header className="header">
            <button
                type="button"
                className="header-menu-button"
                onClick={onMenuClick}
                aria-label="Abrir menu de navegação"
            >
                <Menu size={24} />
            </button>

            <div className="header-welcome">
                <span>Olá, Johnny 👋</span>
                <p>Vamos planejar sua próxima viagem?</p>
            </div>

            <div className="header-actions">
                <button
                    type="button"
                    aria-label="Favoritos"
                    onClick={() => navigate("/favoritos")}
                >
                    <Heart size={19} />
                </button>

                <div className="header-notification-wrapper">
                    <button
                        type="button"
                        className="header-notification-button"
                        aria-label={`Notificações: ${unreadCount} não lidas`}
                        aria-expanded={isNotificationsOpen}
                        onClick={() =>
                            setIsNotificationsOpen((previous) => !previous)
                        }
                    >
                        <Bell size={19} />

                        {unreadCount > 0 && (
                            <span className="notification-count">
                                {unreadCount > 9 ? "9+" : unreadCount}
                            </span>
                        )}
                    </button>

                    {isNotificationsOpen && (
                        <div className="notification-panel">
                            <div className="notification-panel-header">
                                <div>
                                    <h3>Notificações</h3>
                                    <span>
                                        {unreadCount} não lidas
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    className="notification-close"
                                    onClick={() => setIsNotificationsOpen(false)}
                                    aria-label="Fechar notificações"
                                >
                                    <X size={19} />
                                </button>
                            </div>

                            {notifications.length > 0 ? (
                                <>
                                    <div className="notification-list">
                                        {notifications.map((notification) => (
                                            <button
                                                type="button"
                                                className={`notification-item ${
                                                    notification.read ? "is-read" : ""
                                                }`}
                                                key={notification.id}
                                                onClick={() => markAsRead(notification.id)}
                                            >
                                                <span className={`notification-icon ${notification.type}`}>
                                                    {getNotificationIcon(notification.type)}
                                                </span>

                                                <span className="notification-content">
                                                    <strong>{notification.title}</strong>
                                                    <span>{notification.description}</span>
                                                    <small>{notification.time}</small>
                                                </span>

                                                {!notification.read && (
                                                    <span className="notification-unread-dot" />
                                                )}
                                            </button>
                                        ))}
                                    </div>

                                    {unreadCount > 0 && (
                                        <button
                                            type="button"
                                            className="notification-mark-all"
                                            onClick={markAllAsRead}
                                        >
                                            <CheckCheck size={16} />
                                            Marcar todas como lidas
                                        </button>
                                    )}
                                </>
                            ) : (
                                <div className="notification-empty">
                                    <Bell size={28} />
                                    <strong>Nenhuma notificação</strong>
                                    <span>Você está em dia com suas atualizações.</span>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <div className="header-profile-wrapper" ref={profileRef}>
                    <button
                        type="button"
                        className={`header-profile-button ${profileOpen ? "active" : ""}`}
                        onClick={() => setProfileOpen((previous) => !previous)}
                        aria-label="Abrir perfil"
                        aria-expanded={profileOpen}
                    >
                        <UserRound size={19} />
                        <ChevronDown
                            className="profile-chevron"
                            size={13}
                        />
                    </button>

                    {profileOpen && (
                        <div className="profile-dropdown">

                            <div className="profile-dropdown-header">
                                <div className="profile-avatar">
                                    <UserRound size={25} />
                                </div>

                                <div className="profile-user-info">
                                    <strong>Johnny Souza</strong>
                                    <span>Bem-vindo ao HotelBook!</span>
                                </div>
                            </div>

                            <div className="profile-menu">

                                <button
                                    type="button"
                                    onClick={() => handleNavigation("/minhas-reservas")}
                                >
                                    <CalendarCheck size={18} />
                                    <span>Minhas reservas</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleNavigation("/favoritos")}
                                >
                                    <Heart size={18} />
                                    <span>Meus favoritos</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleNavigation("/configuracoes")}
                                >
                                    <Settings size={18} />
                                    <span>Configurações</span>
                                </button>

                            </div>

                            <div className="profile-dropdown-footer">
                                <button
                                    type="button"
                                    onClick={() => setProfileOpen(false)}
                                >
                                    <LogOut size={18} />
                                    <span>Sair</span>
                                </button>
                            </div>

                            <div className="profile-version">
                                HotelBook · Versão 1.0
                            </div>

                        </div>
                    )}
                </div>
            </div>
        </header>
    )
}

export default Header













/*
import "./Header.css"
import { Menu, Heart, Bell, UserRound } from "lucide-react"
import { useNavigate } from "react-router-dom"

interface HeaderProps{
    onMenuClick: () => void
}

function Header({ onMenuClick }: HeaderProps){
    const navigate = useNavigate()

    return(
        <header className="header">
            <button
            type="button"
            className="header-menu-button"
            onClick={onMenuClick}
            aria-label="Abrir menu de navegação">
                <Menu size={24} />
            </button>

            <div className="header-welcome">
                <span>Olá, Johnny 👋</span>
                <p>Vamos planejar sua próxima viagem?</p>
            </div>

            <div className="header-actions">
                <button type="button" aria-label="Favoritos" onClick={() => navigate("/favoritos")}>
                    <Heart size={19}/>
                </button>

                <button type="button" aria-label="Notificações">
                    <Bell size={19}/>
                </button>

                <button type="button" aria-label="Perfil">
                    <UserRound size={19}/>
                </button>
            </div>
        </header>
    )
}

export default Header
*/