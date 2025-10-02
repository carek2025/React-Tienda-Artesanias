// components/ProductList.js
import React from "react";
import { useCart } from "../context/CartContext";
import { FaShoppingCart } from "react-icons/fa";

const products = [
  // --- Cerámica ---
  {
    id: 1,
    name: "Cerámica Chulucanas",
    price: 50,
    category: "Cerámica",
    image: "/img/cc.png",
  },
  {
    id: 2,
    name: "Vasija Mochica",
    price: 90,
    category: "Cerámica",
    image: "/img/vm.png",
  },
  {
    id: 3,
    name: "Plato decorativo Nazca",
    price: 70,
    category: "Cerámica",
    image: "/img/pdn.png",
  },

  // --- Textiles ---
  {
    id: 4,
    name: "Textil Cusqueño",
    price: 85,
    category: "Textiles",
    image: "/img/tc.png",
  },
  {
    id: 5,
    name: "Manta Shipibo",
    price: 150,
    category: "Textiles",
    image: "/img/ms.png",
  },
  {
    id: 6,
    name: "Poncho Andino",
    price: 120,
    category: "Textiles",
    image: "/img/pa.png",
  },

  // --- Joyería ---
  {
    id: 7,
    name: "Aretes Filigrana",
    price: 95,
    category: "Joyería",
    image: "/img/af.png",
  },
  {
    id: 8,
    name: "Collar de Plata",
    price: 180,
    category: "Joyería",
    image: "/img/cp.png",
  },
  {
    id: 9,
    name: "Pulsera de Nácar",
    price: 60,
    category: "Joyería",
    image: "/img/pdn.png",
  },

  // --- Decoración ---
  {
    id: 10,
    name: "Retablo Ayacuchano",
    price: 120,
    category: "Decoración",
    image: "/img/ra.png",
  },
  {
    id: 11,
    name: "Toro de Pucará",
    price: 40,
    category: "Decoración",
    image: "/img/tp.png",
  },
  {
    id: 12,
    name: "Máscara de la Diablada",
    price: 250,
    category: "Decoración",
    image: "/img/md.png",
  },
  {
    id: 13,
    name: "Mate Burilado",
    price: 55,
    category: "Decoración",
    image: "/img/mb.png",
  },
  {
    id: 14,
    name: "Tapiz Decorativo",
    price: 95,
    category: "Decoración",
    image: "/img/td.png",
  },
  {
    id: 15,
    name: "Escultura de Piedra Huamanga",
    price: 130,
    category: "Decoración",
    image: "/img/eph.png",
  },

  // --- Más productos variados para llegar a 20+ ---
  {
    id: 16,
    name: "Cartera de Cuero Repujado",
    price: 180,
    category: "Textiles",
    image: "/img/ccr.png",
  },
  {
    id: 17,
    name: "Sombrero de Paja Toquilla",
    price: 110,
    category: "Textiles",
    image: "/img/spt.png",
  },
  {
    id: 18,
    name: "Anillo Incaico",
    price: 200,
    category: "Joyería",
    image: "/img/ai.png",
  },
  {
    id: 19,
    name: "Camino de Mesa Bordado",
    price: 80,
    category: "Textiles",
    image: "/img/cmb.png",
  },
  {
    id: 20,
    name: "Candelabro de Barro",
    price: 75,
    category: "Cerámica",
    image: "/img/cb.png",
  },
];

function ProductList({ category }) {
  const { addToCart } = useCart();

  const filteredProducts =
    category === "Todos"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <div>
      <h2 className="page-title">Nuestros Productos</h2>
      <ul className="product-grid">
        {filteredProducts.map((product) => (
          <li key={product.id} className="product-card">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="product-price">S/ {product.price.toFixed(2)}</p>
              <button onClick={() => addToCart(product)}>
                <FaShoppingCart style={{ marginRight: "8px" }} />
                Agregar al Carrito
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
