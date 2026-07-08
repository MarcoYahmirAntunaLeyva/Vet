import './footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <span>© {year} Clínica Veterinaria Manada</span>
        <span className="footer-note">Hecho con cuidado para quienes cuidan mascotas.</span>
      </div>
    </footer>
  )
}
