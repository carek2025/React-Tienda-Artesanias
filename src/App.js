import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast"; // Importamos el Toaster
import { CartProvider } from "./context/CartContext"; // Importamos nuestro proveedor

// Estilos e Iconos
import "./styles/App.css";

// Componentes
import Header from "./components/Header";
import Cart from "./components/Cart";
import ContactForm from "./components/ContactForm";
import Registro from "./components/Registro";
import Ayuda from "./components/Ayuda";
import Footer from "./components/Footer";
import Home from "./components/Home";

function App() {
  return (
    // Envolvemos todo con el CartProvider
    <CartProvider>
      <Router>
        {/* Componente para mostrar las notificaciones */}
        <Toaster position="bottom-center" />
        <div className="App">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/carrito" element={<Cart />} />
              <Route path="/contacto" element={<ContactForm />} />
              <Route path="/registro" element={<Registro />} />
              <Route path="/ayuda" element={<Ayuda />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
