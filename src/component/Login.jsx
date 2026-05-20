import React, { useState } from "react";

function Login(props) {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mensajeError, setMensajeError] = useState("");

  function iniciarSesion(evento) {
    evento.preventDefault();
    let url = "https://miglqcooqzxobuklgwhy.supabase.co/auth/v1/token?grant_type=password";
    let clave = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1pZ2xxY29vcXp4b2J1a2xnd2h5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2ODM1NzksImV4cCI6MjA5NDI1OTU3OX0.XYxuLk8suyKmlZwNEta5mexNpU7ArjCqib2urh024_w";

    let datosMandar = {
      email: correo,
      password: contrasena
    };

    fetch(url, {
      method: "POST",
      headers: {
        "apikey": clave,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(datosMandar)
    })
      .then((respuesta) => {
        return respuesta.json();
      })
      .then((datos) => {
        if (datos.error != null) {
          setMensajeError("Error al iniciar sesion");
        } else {
          localStorage.setItem("mi_sesion_whatsapp", JSON.stringify(datos));
          props.setSesion(datos);
        }
      })
      .catch((error) => {
        setMensajeError("Hubo un problema de conexion");
      });
  }

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <form onSubmit={iniciarSesion} className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Acceso</h2>

        {mensajeError != "" ? (
          <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-sm">
            {mensajeError}
          </div>
        ) : null}

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Correo</label>
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2">Contraseña</label>
          <input
            type="password"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
          Entrar
        </button>
      </form>
    </div>
  );
}

export default Login;
