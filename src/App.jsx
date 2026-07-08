import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Servicios from './components/Servicios.jsx'
import Equipo from './components/Equipo.jsx'
import Testimonios from './components/Testimonios.jsx'
import Contacto from './components/Contacto.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Servicios />
        <Equipo />
        <Testimonios />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}

export default App
