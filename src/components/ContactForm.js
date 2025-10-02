import React, { useState } from "react";
import toast from "react-hot-toast";

function ContactForm() {
  // ... (la lógica se mantiene igual) ...
  const [formData, setFormData] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(`¡Gracias por contactarnos, ${formData.name}!`);
    setFormData({ name: "", email: "" });
  };

  return (
    // Contenedor añadido
    <div className="content-container form-container">
      <h2 className="page-title">Contáctanos</h2>
      <p className="page-subtitle">
        ¿Tienes alguna duda o consulta? Escríbenos y te responderemos a la
        brevedad.
      </p>
      <form onSubmit={handleSubmit} noValidate>
        <input
          type="text"
          name="name"
          placeholder="Tu Nombre"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Tu Correo Electrónico"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <button type="submit">Enviar Mensaje</button>
      </form>
    </div>
  );
}

export default ContactForm;
