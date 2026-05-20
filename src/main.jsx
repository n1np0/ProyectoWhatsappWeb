import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import "./styles/index.css";
import Login from "./component/Login";
import ListaContactos from "./component/ListaContactos";
import ListaMsg from "./component/ListaMsg";

const DIRECCION = "https://miglqcooqzxobuklgwhy.supabase.co";
const CLAVE = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1pZ2xxY29vcXp4b2J1a2xnd2h5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2ODM1NzksImV4cCI6MjA5NDI1OTU3OX0.XYxuLk8suyKmlZwNEta5mexNpU7ArjCqib2urh024_w";

function App() {
  const [session, setSession] = useState(null);
  const [contactos, setContactos] = useState([]);
  const [contactoActivoId, setContactoActivoId] = useState(null);
  const [mensajes, setMensajes] = useState([]);

  useEffect(() => {
    let guardado = localStorage.getItem("mi_sesion_whatsapp");
    if (guardado != null) {
      setSession(JSON.parse(guardado));
    }
  }, []);

  useEffect(() => {
    if (session != null) {
      let cabeceras = {
        "apikey": CLAVE,
        "Authorization": "Bearer " + session.access_token,
        "Content-Type": "application/json"
      };

      fetch(DIRECCION + "/rest/v1/contactos?select=*&order=id", { headers: cabeceras })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          if (Array.isArray(data)) {
            setContactos(data);
            if (data.length > 0) {
              setContactoActivoId(data[0].id);
            }
          } else {
            salir();
          }
        });
    }
  }, [session]);

  useEffect(() => {
    if (contactoActivoId != null && session != null) {
      let cabeceras = {
        "apikey": CLAVE,
        "Authorization": "Bearer " + session.access_token,
        "Content-Type": "application/json"
      };

      let url = DIRECCION + "/rest/v1/mensajes?contacto_id=eq." + contactoActivoId + "&select=*&order=created_at";

      fetch(url, { headers: cabeceras })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          if (Array.isArray(data)) {
            setMensajes(data);
          }
        });
    }
  }, [contactoActivoId, session]);

  function enviarMensaje(texto, autor) {
    let cabeceras = {
      "apikey": CLAVE,
      "Authorization": "Bearer " + session.access_token,
      "Content-Type": "application/json",
      "Prefer": "return=representation"
    };

    let datosMandar = {
      contacto_id: contactoActivoId,
      texto: texto,
      autor: autor,
      user_id: session.user.id
    };

    fetch(DIRECCION + "/rest/v1/mensajes", {
      method: "POST",
      headers: cabeceras,
      body: JSON.stringify(datosMandar)
    })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        if (data != null && data.length > 0) {
          let nuevoMensaje = data[0];
          let todosLosMensajes = [...mensajes, nuevoMensaje];
          setMensajes(todosLosMensajes);
        }
      });
  }

  function salir() {
    localStorage.removeItem("mi_sesion_whatsapp");
    setSession(null);
    setContactos([]);
    setMensajes([]);
    setContactoActivoId(null);
  }

  if (session == null) {
    return <Login setSesion={setSession} />;
  }

  let contactoActual = null;
  for (let i = 0; i < contactos.length; i++) {
    if (contactos[i].id == contactoActivoId) {
      contactoActual = contactos[i];
    }
  }

  let contactoParaListaMsg = null;
  if (contactoActual != null) {
    contactoParaListaMsg = {
      id: contactoActual.id,
      nombre: contactoActual.nombre,
      avatar: contactoActual.avatar,
      mensajes: mensajes
    };
  }

  let contactosParaSidebar = [];
  for (let i = 0; i < contactos.length; i++) {

    let mensajesDelContacto = [];
    if (contactos[i].id == contactoActivoId) {
      mensajesDelContacto = mensajes;
    }

    contactosParaSidebar.push({
      id: contactos[i].id,
      nombre: contactos[i].nombre,
      avatar: contactos[i].avatar,
      mensajes: mensajesDelContacto
    });
  }

  let nombreUsuario = "Usuario";
  if (session.user != null && session.user.email != null) {
    nombreUsuario = session.user.email;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-1/3 flex flex-col">
        <div className="p-3 bg-[#f0f2f5] flex justify-between items-center border-b">
          <span className="text-sm text-gray-600 truncate">
            {nombreUsuario}
          </span>
          <button onClick={salir} className="text-xs text-red-500 hover:text-red-700 font-medium">
            Salir
          </button>
        </div>

        <ListaContactos
          contactos={contactosParaSidebar}
          contactoActivoId={contactoActivoId}
          setContactoActivoId={setContactoActivoId}
        />
      </div>

      {contactoParaListaMsg != null ? (
        <ListaMsg
          contacto={contactoParaListaMsg}
          enviarMensaje={enviarMensaje}
        />
      ) : null}
    </div>
  );
}

const root = document.getElementById("root");
ReactDOM.createRoot(root).render(<App />);