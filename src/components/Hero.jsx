import './hero.css'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Clínica veterinaria en tu colonia</p>
          <h1 className="hero-title">
            Cuidado que se <em>nota</em>,<br />
            desde el primer latido.
          </h1>
          <p className="hero-sub">
            En Manada acompañamos a tu mascota en cada etapa: consultas, vacunación,
            cirugía y urgencias, con un equipo que trata a cada paciente como parte
            de la familia.
          </p>
          <div className="hero-actions">
            <a href="#contacto" className="btn btn-primary">Agendar cita</a>
            <a href="#servicios" className="btn btn-ghost">Ver servicios</a>
          </div>

          <div className="hero-vitals">
            <svg viewBox="0 0 400 60" className="vitals-svg" preserveAspectRatio="none" aria-hidden="true">
              <path
                className="vitals-line"
                d="M0,30 L60,30 L80,30 L95,8 L110,52 L125,30 L145,30 L165,30 L180,15 L195,45 L210,30 L400,30"
                fill="none"
                stroke="var(--coral)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="vitals-label">Frecuencia cardiaca estable — así cuidamos cada consulta</span>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-card">
            <span className="hero-card-tag">Próxima cita disponible</span>
            <strong className="hero-card-time">Hoy · 4:30 pm</strong>
            <p>Consulta general + revisión de peso y temperatura</p>
          </div>
        </div>
      </div>
    </section>
  )
}
