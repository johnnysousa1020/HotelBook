import {
  Search,
  CalendarDays,
  CreditCard,
  RefreshCw,
  Headset,
  MessageCircle,
  ArrowRight,
  ChevronDown,
  Mail,
  HelpCircle,
} from "lucide-react"

import "./Help.css"

function Help() {
  return (
    <main className="help-page">

      {/* Cabeçalho */}
      <section className="help-hero">
        <div className="help-heading">
          <div className="help-title-icon">
            <HelpCircle size={27} />
          </div>

          <div>
            <span className="help-brand">HOTELBOOK</span>
            <h1>Central de Ajuda</h1>
            <p>
              Tire suas dúvidas e encontre tudo o que você precisa
              para sua reserva no HotelBook.
            </p>
          </div>
        </div>

        <div className="help-search-area">
          <h2>Como podemos ajudar?</h2>

          <div className="help-search">
            <Search size={22} />

            <input
              type="text"
              placeholder="Busque por um assunto, dúvida ou palavra-chave..."
            />

            <button type="button">Pesquisar</button>
          </div>
        </div>
      </section>

      {/* Categorias */}
      <section className="help-topics">
        <div className="help-section-heading">
          <div className="help-section-icon">
            <HelpCircle size={28} />
          </div>

          <div>
            <h2>Principais assuntos</h2>
            <p>Escolha um tema abaixo e encontre as respostas que precisa.</p>
          </div>
        </div>

        <div className="help-topic-grid">
          <article className="help-topic-card">
            <div className="help-topic-image help-image-reservations" />

            <div className="help-topic-title">
              <CalendarDays size={24} />
              <h3>Reservas</h3>
            </div>

            <p>
              Como reservar, consultar, alterar ou gerenciar sua viagem.
            </p>

            <button type="button" aria-label="Ver ajuda sobre reservas">
              <ArrowRight size={19} />
            </button>
          </article>

          <article className="help-topic-card">
            <div className="help-topic-image help-image-payments" />

            <div className="help-topic-title">
              <CreditCard size={24} />
              <h3>Pagamentos</h3>
            </div>

            <p>
              Formas de pagamento, parcelamento e comprovantes.
            </p>

            <button type="button" aria-label="Ver ajuda sobre pagamentos">
              <ArrowRight size={19} />
            </button>
          </article>

          <article className="help-topic-card">
            <div className="help-topic-image help-image-cancellations" />

            <div className="help-topic-title">
              <RefreshCw size={24} />
              <h3>Cancelamentos e Reembolsos</h3>
            </div>

            <p>
              Como cancelar uma reserva, prazos e políticas de reembolso.
            </p>

            <button type="button" aria-label="Ver ajuda sobre cancelamentos">
              <ArrowRight size={19} />
            </button>
          </article>

          <article className="help-topic-card">
            <div className="help-topic-image help-image-support" />

            <div className="help-topic-title">
              <Headset size={24} />
              <h3>Suporte</h3>
            </div>

            <p>
              Canais de atendimento, contato e outras formas de ajuda.
            </p>

            <button type="button" aria-label="Ver ajuda sobre suporte">
              <ArrowRight size={19} />
            </button>
          </article>
        </div>
      </section>

      {/* Perguntas frequentes */}
      <section className="help-faq">
        <div className="help-section-heading">
          <div className="help-section-icon">
            <MessageCircle size={28} />
          </div>

          <div>
            <h2>Perguntas Frequentes (FAQ)</h2>
            <p>Veja as dúvidas mais comuns dos nossos viajantes.</p>
          </div>
        </div>

        <div className="help-faq-list">
          <details className="help-faq-item" open>
            <summary>
              Como faço uma reserva no HotelBook?
              <ChevronDown size={20} />
            </summary>

            <p>
              É simples! Escolha o destino, as datas da sua viagem e o hotel
              desejado. Em seguida, selecione o tipo de acomodação, preencha
              os seus dados e finalize o pagamento.
            </p>
          </details>

          <details className="help-faq-item">
            <summary>
              Onde encontro minhas reservas?
              <ChevronDown size={20} />
            </summary>

            <p>
              Você pode consultar suas viagens e reservas na seção
              Minhas Viagens do HotelBook.
            </p>
          </details>

          <details className="help-faq-item">
            <summary>
              Posso alterar as datas da minha reserva?
              <ChevronDown size={20} />
            </summary>

            <p>
              A possibilidade de alteração depende das condições da reserva
              e da disponibilidade do hotel.
            </p>
          </details>

          <details className="help-faq-item">
            <summary>
              Como cancelar uma reserva?
              <ChevronDown size={20} />
            </summary>

            <p>
              Consulte as condições de cancelamento da sua reserva e siga
              as orientações apresentadas na plataforma.
            </p>
          </details>

          <details className="help-faq-item">
            <summary>
              Quais são as formas de pagamento aceitas?
              <ChevronDown size={20} />
            </summary>

            <p>
              As formas de pagamento disponíveis serão apresentadas
              durante o processo de reserva.
            </p>
          </details>

          <details className="help-faq-item">
            <summary>
              Em quanto tempo recebo o reembolso?
              <ChevronDown size={20} />
            </summary>

            <p>
              O prazo de reembolso depende das condições de cancelamento
              e do método de pagamento utilizado.
            </p>
          </details>
        </div>
      </section>

      {/* Contato */}
      <section className="help-contact">
        <div className="help-contact-icon">
          <MessageCircle size={36} />
        </div>

        <div className="help-contact-text">
          <h2>Ainda precisa de ajuda?</h2>
          <p>
            Entre em contato com nosso time de suporte
            e receba atendimento especializado.
          </p>
        </div>

        <button type="button" className="help-contact-button">
          <Mail size={19} />
          Falar com o suporte
        </button>
      </section>

      <footer className="help-footer">
        HotelBook. Personalize sua experiência.
      </footer>

    </main>
  )
}

export default Help
