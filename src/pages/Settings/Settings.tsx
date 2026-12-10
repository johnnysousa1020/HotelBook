
import { useEffect, useState } from "react";
import {
    Palette,
    Bell,
    SlidersHorizontal,
    ShieldCheck,
    Sun,
    Moon,
    Monitor,
    CalendarDays,
    Tag,
    Star,
    Info,
    Trash2,
    Check,
} from "lucide-react";

import "./Settings.css";

type Theme = "light" | "dark" | "system";
type SettingsSection =
    | "appearance"
    | "notifications"
    | "preferences"
    | "privacy";

interface NotificationSettings {
    reservations: boolean;
    offers: boolean;
    news: boolean;
}

function Settings() {
    // Recupera as preferências salvas no navegador
    const [theme, setTheme] = useState<Theme>(() => {
        const savedTheme = localStorage.getItem("hotelbook-theme");

        if (
            savedTheme === "light" ||
            savedTheme === "dark" ||
            savedTheme === "system"
        ) {
            return savedTheme;
        }

        return "light";
    });

    const [activeSection, setActiveSection] =
        useState<SettingsSection>("appearance");

    const [notifications, setNotifications] =
        useState<NotificationSettings>(() => {
            const saved = localStorage.getItem(
                "hotelbook-notifications"
            );

            if (saved) {
                try {
                    return {
                        reservations: true,
                        offers: true,
                        news: false,
                        ...JSON.parse(saved),
                    };
                } catch {
                    // Utiliza os valores padrão se houver dados inválidos
                }
            }

            return {
                reservations: true,
                offers: true,
                news: false,
            };
        });

    const [currency, setCurrency] = useState(() => {
        return localStorage.getItem("hotelbook-currency") || "BRL";
    });

    const [language, setLanguage] = useState(() => {
        return localStorage.getItem("hotelbook-language") || "pt-BR";
    });

    const [showClearMessage, setShowClearMessage] = useState(false);

    // Aplica o tema escolhido em todo o documento
    useEffect(() => {
        const applyTheme = (selectedTheme: Theme) => {
            let finalTheme: "light" | "dark";

            if (selectedTheme === "system") {
                finalTheme = window.matchMedia(
                    "(prefers-color-scheme: dark)"
                ).matches
                    ? "dark"
                    : "light";
            } else {
                finalTheme = selectedTheme;
            }

            document.documentElement.dataset.theme = finalTheme;
        };

        applyTheme(theme);
        localStorage.setItem("hotelbook-theme", theme);

        if (theme !== "system") {
            return;
        }

        const mediaQuery = window.matchMedia(
            "(prefers-color-scheme: dark)"
        );

        const handleSystemTheme = (event: MediaQueryListEvent) => {
            document.documentElement.dataset.theme =
                event.matches ? "dark" : "light";
        };

        mediaQuery.addEventListener("change", handleSystemTheme);

        return () => {
            mediaQuery.removeEventListener(
                "change",
                handleSystemTheme
            );
        };
    }, [theme]);

    // Salva as notificações
    useEffect(() => {
        localStorage.setItem(
            "hotelbook-notifications",
            JSON.stringify(notifications)
        );
    }, [notifications]);

    // Salva moeda e idioma
    useEffect(() => {
        localStorage.setItem("hotelbook-currency", currency);
    }, [currency]);

    useEffect(() => {
        localStorage.setItem("hotelbook-language", language);
    }, [language]);

    // Alterna as notificações individualmente
    const toggleNotification = (
        notification: keyof NotificationSettings
    ) => {
        setNotifications((previous) => ({
            ...previous,
            [notification]: !previous[notification],
        }));
    };

    // Limpa somente as preferências do HotelBook
    const clearPreferences = () => {
        const confirmed = window.confirm(
            "Deseja realmente limpar suas preferências do HotelBook? Suas reservas e favoritos serão preservados."
        );

        if (!confirmed) return;

        localStorage.removeItem("hotelbook-theme");
        localStorage.removeItem("hotelbook-notifications");
        localStorage.removeItem("hotelbook-currency");
        localStorage.removeItem("hotelbook-language");

        setTheme("light");

        setNotifications({
            reservations: true,
            offers: true,
            news: false,
        });

        setCurrency("BRL");
        setLanguage("pt-BR");

        setShowClearMessage(true);

        window.setTimeout(() => {
            setShowClearMessage(false);
        }, 3500);
    };

    // Navegação entre as categorias
    const sections = [
        {
            id: "appearance" as const,
            label: "Aparência",
            icon: Palette,
        },
        {
            id: "notifications" as const,
            label: "Notificações",
            icon: Bell,
        },
        {
            id: "preferences" as const,
            label: "Preferências",
            icon: SlidersHorizontal,
        },
        {
            id: "privacy" as const,
            label: "Privacidade",
            icon: ShieldCheck,
        },
    ];

    return (
        <main className="settings-page">

            {/* CABEÇALHO */}
            <section className="settings-header">
                <div className="settings-header-icon">
                    <SlidersHorizontal size={27} />
                </div>

                <div>
                    <span>HOTELBOOK</span>
                    <h1>Configurações</h1>
                    <p>
                        Personalize sua experiência no HotelBook.
                    </p>
                </div>
            </section>

            {/* CONTEÚDO */}
            <div className="settings-container">

                {/* MENU INTERNO */}
                <aside className="settings-sidebar">
                    <nav aria-label="Categorias de configurações">
                        {sections.map((section) => {
                            const Icon = section.icon;

                            return (
                                <button
                                    key={section.id}
                                    type="button"
                                    className={
                                        activeSection === section.id
                                            ? "settings-nav-item active"
                                            : "settings-nav-item"
                                    }
                                    onClick={() =>
                                        setActiveSection(section.id)
                                    }
                                >
                                    <Icon size={20} />
                                    <span>{section.label}</span>
                                </button>
                            );
                        })}
                    </nav>
                </aside>

                {/* ÁREA PRINCIPAL */}
                <section className="settings-content">

                    {/* APARÊNCIA */}
                    {activeSection === "appearance" && (
                        <div className="settings-section">

                            <div className="settings-section-heading">
                                <Palette size={27} />
                                <div>
                                    <h2>Aparência</h2>
                                    <p>
                                        Escolha o tema que mais combina
                                        com você.
                                    </p>
                                </div>
                            </div>

                            <div className="theme-options">

                                <button
                                    type="button"
                                    className={`theme-card ${
                                        theme === "light" ? "selected" : ""
                                    }`}
                                    onClick={() => setTheme("light")}
                                    aria-pressed={theme === "light"}
                                >
                                    <div className="theme-preview light-preview">
                                        <div className="preview-sidebar" />
                                        <div className="preview-content">
                                            <span />
                                            <span />
                                            <div>
                                                <i />
                                                <i />
                                            </div>
                                        </div>

                                        {theme === "light" && (
                                            <span className="theme-check">
                                                <Check size={15} />
                                            </span>
                                        )}
                                    </div>

                                    <strong>Tema Claro</strong>
                                    <span>
                                        Interface clara, moderna e confortável.
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    className={`theme-card ${
                                        theme === "dark" ? "selected" : ""
                                    }`}
                                    onClick={() => setTheme("dark")}
                                    aria-pressed={theme === "dark"}
                                >
                                    <div className="theme-preview dark-preview">
                                        <div className="preview-sidebar" />
                                        <div className="preview-content">
                                            <span />
                                            <span />
                                            <div>
                                                <i />
                                                <i />
                                            </div>
                                        </div>

                                        {theme === "dark" && (
                                            <span className="theme-check">
                                                <Check size={15} />
                                            </span>
                                        )}
                                    </div>

                                    <strong>Tema Escuro</strong>
                                    <span>
                                        Interface escura, ideal para ambientes
                                        com pouca luz.
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    className={`theme-card ${
                                        theme === "system" ? "selected" : ""
                                    }`}
                                    onClick={() => setTheme("system")}
                                    aria-pressed={theme === "system"}
                                >
                                    <div className="theme-preview system-preview">
                                        <Sun size={36} />
                                        <span className="system-divider" />
                                        <Moon size={34} />

                                        {theme === "system" && (
                                            <span className="theme-check">
                                                <Check size={15} />
                                            </span>
                                        )}
                                    </div>

                                    <strong>Automático</strong>
                                    <span>
                                        Acompanha a configuração do seu
                                        dispositivo.
                                    </span>
                                </button>

                            </div>
                        </div>
                    )}

                    {/* NOTIFICAÇÕES */}
                    {activeSection === "notifications" && (
                        <div className="settings-section">

                            <div className="settings-section-heading">
                                <Bell size={27} />
                                <div>
                                    <h2>Notificações</h2>
                                    <p>
                                        Defina quais alertas você deseja
                                        receber.
                                    </p>
                                </div>
                            </div>

                            <div className="notification-list">

                                <div className="notification-item">
                                    <CalendarDays size={23} />

                                    <div className="notification-info">
                                        <strong>
                                            Atualizações de reservas
                                        </strong>
                                        <span>
                                            Avisos sobre suas reservas,
                                            alterações e confirmações.
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        role="switch"
                                        aria-checked={notifications.reservations}
                                        aria-label="Atualizações de reservas"
                                        className={`settings-switch ${
                                            notifications.reservations
                                                ? "switch-on"
                                                : ""
                                        }`}
                                        onClick={() =>
                                            toggleNotification("reservations")
                                        }
                                    >
                                        <span />
                                    </button>
                                </div>

                                <div className="notification-item">
                                    <Tag size={23} />

                                    <div className="notification-info">
                                        <strong>
                                            Ofertas e promoções
                                        </strong>
                                        <span>
                                            Avisos sobre descontos e ofertas
                                            especiais.
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        role="switch"
                                        aria-checked={notifications.offers}
                                        aria-label="Ofertas e promoções"
                                        className={`settings-switch ${
                                            notifications.offers
                                                ? "switch-on"
                                                : ""
                                        }`}
                                        onClick={() =>
                                            toggleNotification("offers")
                                        }
                                    >
                                        <span />
                                    </button>
                                </div>

                                <div className="notification-item">
                                    <Star size={23} />

                                    <div className="notification-info">
                                        <strong>
                                            Novidades do HotelBook
                                        </strong>
                                        <span>
                                            Conheça atualizações, novos recursos
                                            e melhorias.
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        role="switch"
                                        aria-checked={notifications.news}
                                        aria-label="Novidades do HotelBook"
                                        className={`settings-switch ${
                                            notifications.news
                                                ? "switch-on"
                                                : ""
                                        }`}
                                        onClick={() =>
                                            toggleNotification("news")
                                        }
                                    >
                                        <span />
                                    </button>
                                </div>

                            </div>

                            <p className="settings-note">
                                <Info size={16} />
                                Estas opções salvam suas preferências
                                localmente. O envio de notificações reais
                                será implementado futuramente.
                            </p>
                        </div>
                    )}

                    {/* PREFERÊNCIAS */}
                    {activeSection === "preferences" && (
                        <div className="settings-section">

                            <div className="settings-section-heading">
                                <SlidersHorizontal size={27} />
                                <div>
                                    <h2>Preferências</h2>
                                    <p>
                                        Personalize a forma como as
                                        informações são apresentadas.
                                    </p>
                                </div>
                            </div>

                            <div className="preference-card">

                                <div className="preference-field">
                                    <div>
                                        <strong>Moeda</strong>
                                        <span>
                                            Escolha sua moeda preferida.
                                        </span>
                                    </div>

                                    <select
                                        value={currency}
                                        onChange={(e) =>
                                            setCurrency(e.target.value)
                                        }
                                        aria-label="Moeda preferida"
                                    >
                                        <option value="BRL">
                                            Real brasileiro (BRL)
                                        </option>
                                        <option value="USD">
                                            Dólar americano (USD)
                                        </option>
                                    </select>
                                </div>

                                <div className="preference-field">
                                    <div>
                                        <strong>Idioma</strong>
                                        <span>
                                            Escolha o idioma da plataforma.
                                        </span>
                                    </div>

                                    <select
                                        value={language}
                                        onChange={(e) =>
                                            setLanguage(e.target.value)
                                        }
                                        aria-label="Idioma da plataforma"
                                    >
                                        <option value="pt-BR">
                                            Português (Brasil)
                                        </option>
                                        <option value="en-US">
                                            English (United States)
                                        </option>
                                    </select>
                                </div>

                            </div>

                            <p className="settings-note">
                                <Info size={16} />
                                Por enquanto, moeda e idioma ficam salvos
                                como preferências. A conversão de preços e
                                a tradução completa serão implementadas
                                posteriormente.
                            </p>
                        </div>
                    )}

                    {/* PRIVACIDADE */}
                    {activeSection === "privacy" && (
                        <div className="settings-section">

                            <div className="settings-section-heading">
                                <ShieldCheck size={27} />
                                <div>
                                    <h2>Privacidade</h2>
                                    <p>
                                        Saiba como suas preferências são
                                        armazenadas.
                                    </p>
                                </div>
                            </div>

                            <div className="privacy-card">

                                <div className="privacy-information">
                                    <Info size={25} />

                                    <div>
                                        <strong>
                                            Armazenamento local
                                        </strong>
                                        <p>
                                            As preferências desta versão
                                            do HotelBook são armazenadas
                                            no navegador através do
                                            localStorage.
                                        </p>
                                    </div>
                                </div>

                                <div className="privacy-information">
                                    <ShieldCheck size={25} />

                                    <div>
                                        <strong>
                                            Suas reservas e favoritos
                                        </strong>
                                        <p>
                                            A limpeza das preferências
                                            não remove suas reservas
                                            nem seus hotéis favoritos.
                                        </p>
                                    </div>
                                </div>

                                <div className="privacy-information">
                                    <Monitor size={25} />

                                    <div>
                                        <strong>
                                            HotelBook 2.0
                                        </strong>
                                        <p>
                                            Na próxima versão, teremos
                                            cadastro, login, perfil
                                            individual e sincronização
                                            dos seus dados com o Backend.
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    className="clear-preferences-button"
                                    onClick={clearPreferences}
                                >
                                    <Trash2 size={18} />
                                    Limpar minhas preferências
                                </button>

                                {showClearMessage && (
                                    <p className="clear-success-message">
                                        <Check size={17} />
                                        Preferências restauradas com sucesso!
                                    </p>
                                )}

                            </div>
                        </div>
                    )}

                </section>
            </div>

            <footer className="settings-footer">
                HotelBook · Personalize sua experiência.
            </footer>

        </main>
    );
}

export default Settings;
