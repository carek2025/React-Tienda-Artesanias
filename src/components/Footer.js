import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-column about">
          <h3 className="logo-footer">Artesanías EIRL</h3>
          <p>
            Conectando el talento de nuestros artesanos con el corazón del
            mundo. Cada pieza cuenta una historia única.
          </p>
        </div>
        <div className="footer-column links">
          <h4>Navegación</h4>
          <Link to="/">Productos</Link>
          <Link to="/contacto">Contacto</Link>
          <Link to="/ayuda">Ayuda (FAQ)</Link>
          <Link to="#">Términos y Condiciones</Link>
        </div>
        <div className="footer-column contact">
          <h4>Contacto</h4>
          <p>Email: contacto@artesanias.pe</p>
          <p>Teléfono: +51 987 654 321</p>
          <div className="social-icons">
            <a href="https://facebook.com/" aria-label="Facebook">
              <FaFacebook />
            </a>
            <a href="https://instagram.com/" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://wa.me/51938602639" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          &copy; {currentYear} Tienda de Artesanías. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
