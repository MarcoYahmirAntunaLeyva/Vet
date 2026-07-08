import './servicios.css'

const servicios = [
  { icon: '🩺', title: 'Consulta general', desc: 'Revisión completa, diagnóstico y seguimiento personalizado para cada mascota.' },
  { icon: '💉', title: 'Vacunación y desparasitación', desc: 'Esquemas al día para perros, gatos y otras especies, con cartilla digital.' },
  { icon: '🔬', title: 'Laboratorio clínico', desc: 'Análisis de sangre, orina y estudios rápidos con resultados el mismo día.' },
  { icon: '🏥', title: 'Cirugía', desc: 'Procedimientos con anestesia monitoreada y recuperación acompañada.' },
  { icon: '✂️', title: 'Estética y baño', desc: 'Corte, baño medicado y cuidado de piel y pelaje según cada raza.' },
  { icon: '🚑', title: 'Urgencias', desc: 'Atención prioritaria para emergencias durante nuestro horario de servicio.' },
]

export default function Servicios() {
  return (
    <section id="servicios" className="servicios">
      <div className="container">
        <p className="eyebrow">Lo que hacemos</p>
        <h2 className="servicios-title">Un cuidado completo, en un solo lugar</h2>

        <div className="servicios-grid">
          {servicios.map((s) => (
            <article key={s.title} className="servicio-card">
              <span className="servicio-icon" aria-hidden="true">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
