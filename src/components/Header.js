import React from "react";
import { NavLink } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa"; // Importamos un icono
import { useCart } from "../context/CartContext"; // Importamos nuestro hook

function Header() {
  const { cartItems } = useCart(); // Obtenemos los items del carrito

  // Calculamos el total de items en el carrito
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="app-header">
      <NavLink to="/" className="logo">
        Artesanías EIRL
      </NavLink>
      <nav className="main-nav">
        <NavLink to="/">Productos</NavLink>
        <NavLink to="/contacto">Contacto</NavLink>
        <NavLink to="/registro">Registro</NavLink>
        <NavLink to="/ayuda">Ayuda</NavLink>
        <NavLink to="/carrito" className="cart-link">
          <FaShoppingCart />
          {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
