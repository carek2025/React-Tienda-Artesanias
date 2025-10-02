import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

// Datos para las preguntas y respuestas
const faqData = [
  {
    question: "¿Cómo puedo realizar una compra?",
    answer:
      'Es muy sencillo. Navega por nuestra galería de productos, haz clic en el botón "Agregar al Carrito" en los artículos que desees y, una vez que termines de seleccionar, ve al ícono del carrito en el menú para finalizar tu compra.',
  },
  {
    question: "¿Qué métodos de pago aceptan?",
    answer:
      "Actualmente aceptamos pagos a través de transferencia bancaria directa, Yape y Plin. Estamos trabajando para integrar pasarelas de pago con tarjetas de crédito y débito muy pronto.",
  },
  {
    question: "¿Realizan envíos a todo el Perú?",
    answer:
      "¡Sí! Realizamos envíos a nivel nacional. El costo y tiempo de envío varían según la provincia y se calcularán en el proceso de pago. Todos nuestros paquetes van cuidadosamente embalados para proteger tu artesanía.",
  },
  {
    question: "¿Puedo devolver un producto?",
    answer:
      "Debido a la naturaleza única y artesanal de nuestros productos, solo aceptamos devoluciones en caso de que el artículo llegue dañado. Por favor, contáctanos dentro de las 24 horas posteriores a la recepción con fotos del daño para coordinar una solución.",
  },
];

// Sub-componente para cada item del acordeón
const AccordionItem = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="accordion-item">
      <button className="accordion-title" onClick={() => setIsOpen(!isOpen)}>
        {item.question}
        <span>{isOpen ? <FaChevronUp /> : <FaChevronDown />}</span>
      </button>
      {isOpen && <div className="accordion-content">{item.answer}</div>}
    </div>
  );
};

function Ayuda() {
  return (
    <div className="content-container">
      <h2 className="page-title">Centro de Ayuda</h2>
      <p className="page-subtitle">
        ¿Tienes preguntas? Tenemos respuestas. Aquí encontrarás la información
        más solicitada por nuestros clientes.
      </p>
      <div className="accordion">
        {faqData.map((item, index) => (
          <AccordionItem key={index} item={item} />
        ))}
      </div>
    </div>
  );
}

export default Ayuda;
