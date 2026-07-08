import './equipo.css'

const equipo = [
  { nombre: 'Dra. Renata Solís', rol: 'Medicina interna', foco: '12 años de experiencia en pequeñas especies' },
  { nombre: 'Dr. Iván Marroquín', rol: 'Cirugía', foco: 'Especialista en procedimientos de bajo riesgo y recuperación rápida' },
  { nombre: 'Dra. Paola Nieto', rol: 'Medicina preventiva', foco: 'Enfocada en vacunación, nutrición y bienestar' },
]

export default function Equipo() {
  return (
    <section id="equipo" className="equipo">
      <div className="container equipo-grid">
        <div className="equipo-heading">
          <p className="eyebrow">Quiénes te atienden</p>
          <h2>Un equipo que conoce a tu mascota por su nombre</h2>
          <p className="equipo-copy">
            Cada visita queda registrada en el expediente de tu mascota, así que sin importar
            quién la atienda, siempre habrá continuidad en su cuidado.
          </p>
        </div>

        <div className="equipo-list">
          {equipo.map((e) => (
            <div key={e.nombre} className="equipo-card">
              <div className="equipo-avatar" aria-hidden="true">{e.nombre.split(' ')[1]?.[0] || 'M'}</div>
              <div>
                <h3>{e.nombre}</h3>
                <span className="equipo-rol">{e.rol}</span>
                <p>{e.foco}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
