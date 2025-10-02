import { useCart } from "../context/CartContext";
import React, { useState } from "react";
import { FaTrash, FaShoppingBag } from "react-icons/fa";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

function Cart() {
  const { cartItems, removeFromCart, processPayment, cartStatus } = useCart();
  const [showForm, setShowForm] = useState(false);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleRemove = (id) => {
    removeFromCart(id);
    toast.success("Producto eliminado del carrito");
  };

  const handlePayment = (e) => {
    e.preventDefault();
    processPayment();
    toast.success("Pago realizado con éxito 🎉");
    setShowForm(false);
  };

  return (
    <div className="content-container cart-page">
      <h2 className="page-title">
        <FaShoppingBag /> Carrito de Compras
      </h2>
      <p className="page-subtitle">
        Estado actual: <strong>{cartStatus}</strong>
      </p>

      {cartItems.length === 0 && cartStatus !== "pagado" ? (
        <div className="empty-cart">
          <h3>Tu carrito está vacío</h3>
          <Link to="/" className="button-primary">
            Ver Productos
          </Link>
        </div>
      ) : cartStatus === "pagado" ? (
        <div className="order-confirmation">
          <h3>✅ ¡Gracias por tu compra!</h3>
          <p>Recibirás un correo con los detalles de tu pedido.</p>
          <Link to="/" className="button-primary">
            Seguir Comprando
          </Link>
        </div>
      ) : (
        <>
          <ul className="cart-items-list">
            {cartItems.map((item) => (
              <li key={item.id} className="cart-item">
                <span>
                  {item.name} (x{item.quantity})
                </span>
                <span>S/ {(item.price * item.quantity).toFixed(2)}</span>
                <button onClick={() => handleRemove(item.id)}>
                  <FaTrash />
                </button>
              </li>
            ))}
          </ul>

          <div className="cart-total">
            <h3>Total: S/ {total.toFixed(2)}</h3>
            <button className="checkout-btn" onClick={() => setShowForm(true)}>
              Proceder al Pago
            </button>
          </div>

          {showForm && (
            <form className="payment-form" onSubmit={handlePayment}>
              <h2>Formulario de Pago</h2>
              <input type="text" placeholder="Nombre completo" required />
              <input type="email" placeholder="Correo electrónico" required />
              <input type="text" placeholder="Dirección" required />
              <select required>
                <option value="">Seleccionar método</option>
                <option value="tarjeta">Tarjeta</option>
                <option value="yape">Yape / Plin</option>
                <option value="transferencia">Transferencia</option>
              </select>
              <button type="submit">Pagar Ahora</button>
            </form>
          )}
        </>
      )}
    </div>
  );
}

export default Cart;
