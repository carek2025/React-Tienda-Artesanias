// components/Home.js
import React, { useState } from "react";
import ProductList from "./ProductList";

function Home() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const categories = ["Todos", "Cerámica", "Textiles", "Joyería", "Decoración"];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <video className="hero-video" autoPlay loop muted playsInline>
          <source src="/videos/artesania.mp4" type="video/mp4" />
          Tu navegador no soporta video.
        </video>

        <div className="hero-overlay"></div>

        <div className="hero-text">
          <h1>Artesanías del Perú</h1>
          <p>
            Descubre piezas únicas hechas a mano por artesanos locales. Cada
            compra apoya directamente a comunidades peruanas.
          </p>
        </div>
      </section>

      {/* Categorías rápidas */}
      <section className="categories">
        <h2>Categorías Destacadas</h2>
        <div className="category-grid">
          {categories.map((cat) => (
            <div
              key={cat}
              className={`category-card ${
                selectedCategory === cat ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </div>
          ))}
        </div>
      </section>

      {/* Productos */}
      <ProductList category={selectedCategory} />
    </div>
  );
}

export default Home;
