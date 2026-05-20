import { useState } from "react";

function InputMensaje({ enviarMensaje }) {
  const [texto, setTexto] = useState("");
  const [autor, setAutor] = useState("yo");

  const controlSubmit = e => {
    e.preventDefault();
    if (!texto.trim()) return;

    enviarMensaje(texto, autor);
    setTexto("");
  };

  return (
    <form
      onSubmit={controlSubmit}
      className="flex items-center gap-2 p-3 bg-white border-t"
    >
      <select
        value={autor}
        onChange={e => setAutor(e.target.value)}
        className="border rounded px-2 py-1 text-sm"
      >
        <option value="yo">Yo</option>
        <option value="el">El</option>
      </select>

      <input
        value={texto}
        onChange={e => setTexto(e.target.value)}
        placeholder="Escribe un mensaje"
        className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none"
      />

      <button className="bg-green-500 text-white px-4 py-2 rounded-full">
        Enviar
      </button>
    </form>
  );
}

export default InputMensaje;
