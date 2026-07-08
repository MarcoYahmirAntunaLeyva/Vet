import { useState } from 'react'
import './contacto.css'

export default function Contacto() {
  const [enviado, setEnviado] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setEnviado(true)
  }

  return (
    <section id="contacto" className="contacto">
      <div className="container contacto-grid">
        <div>
          <p className="eyebrow">Agenda tu visita</p>
          <h2>Escríbenos y te confirmamos un horario</h2>

          <ul className="contacto-list">
            <li>
              <span className="contacto-tag">Dirección</span>
              Av. de los Pinos 245, Col. Jardines,<br />
              Victoria de Durango, Durango
            </li>
            <li>
              <span className="contacto-tag">Teléfono</span>
              <a href="tel:+526181234567">618 123 45 67</a>
            </li>
            <li>
              <span className="contacto-tag">Correo</span>
              <a href="mailto:hola@manadavet.mx">hola@manadavet.mx</a>
            </li>
            <li>
              <span className="contacto-tag">Horario</span>
              Lunes a sábado, 9:00 a 20:00 h<br />
              Urgencias con cita previa fuera de horario
            </li>
          </ul>
        </div>

        <form className="contacto-form" onSubmit={handleSubmit}>
          {enviado ? (
            <div className="form-success">
              <h3>¡Listo!</h3>
              <p>Recibimos tu solicitud. Te confirmaremos el horario por correo o teléfono.</p>
            </div>
          ) : (
            <>
              <label>
                Tu nombre
                <input type="text" name="nombre" required />
              </label>
              <label>
                Nombre de tu mascota
                <input type="text" name="mascota" />
              </label>
              <label>
                Teléfono o correo
                <input type="text" name="contacto" required />
              </label>
              <label>
                Motivo de la visita
                <select name="motivo" defaultValue="consulta">
                  <option value="consulta">Consulta general</option>
                  <option value="vacunacion">Vacunación</option>
                  <option value="cirugia">Cirugía</option>
                  <option value="urgencia">Urgencia</option>
                  <option value="estetica">Estética y baño</option>
                </select>
              </label>
              <button type="submit" className="btn btn-primary">Solicitar cita</button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}
