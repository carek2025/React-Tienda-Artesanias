import React, { useState } from "react";
import toast from "react-hot-toast";

function Registro() {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(`¡Bienvenido, ${userData.name}! Tu registro fue exitoso.`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Crear una Cuenta</h2>
      <input
        type="text"
        name="name"
        placeholder="Nombre Completo"
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Correo Electrónico"
        onChange={handleChange}
        required
      />
      <input
        type="password"
        name="password"
        placeholder="Contraseña"
        onChange={handleChange}
        required
      />
      <button type="submit">Registrarse</button>
    </form>
  );
}

export default Registro;
