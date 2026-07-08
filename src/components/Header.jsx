import { useEffect, useState } from 'react'
import './header.css'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#servicios', label: 'Servicios' },
    { href: '#equipo', label: 'Equipo' },
    { href: '#testimonios', label: 'Familias Manada' },
    { href: '#contacto', label: 'Contacto' },
  ]

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-row">
        <a href="#top" className="brand">
          <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
            <circle cx="32" cy="32" r="30" fill="#1F3A34"/>
            <circle cx="21" cy="24" r="4.2" fill="#EFA347"/>
            <circle cx="31" cy="19" r="4.6" fill="#EFA347"/>
            <circle cx="41" cy="24" r="4.2" fill="#EFA347"/>
            <ellipse cx="31" cy="35" rx="9" ry="7.5" fill="#EFA347"/>
          </svg>
          <span>Manada</span>
        </a>

        <nav className={`main-nav ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#contacto" className="btn btn-primary nav-cta" onClick={() => setOpen(false)}>Agendar cita</a>
        </nav>

        <button className="menu-toggle" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
