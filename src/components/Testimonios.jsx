import './testimonios.css'

const testimonios = [
  { mascota: 'Toby', tipo: 'Golden Retriever', texto: 'Llegamos angustiados por una urgencia y salimos con un plan claro. Toby se recuperó en días.' },
  { mascota: 'Michi', tipo: 'Gato doméstico', texto: 'Es la primera clínica donde Michi no se estresa. El equipo tiene una paciencia enorme.' },
  { mascota: 'Rocco', tipo: 'Bulldog francés', texto: 'Nos explican todo antes de cada procedimiento, nunca nos sentimos perdidos.' },
]

export default function Testimonios() {
  return (
    <section id="testimonios" className="testimonios">
      <div className="container">
        <p className="eyebrow">Familias Manada</p>
        <h2 className="testimonios-title">Historias de quienes ya confían en nosotros</h2>

        <div className="testimonios-grid">
          {testimonios.map((t) => (
            <blockquote key={t.mascota} className="testimonio-card">
              <p>&ldquo;{t.texto}&rdquo;</p>
              <footer>
                <strong>{t.mascota}</strong>
                <span>{t.tipo}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
