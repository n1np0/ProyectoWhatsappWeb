function Contacto({ contacto, activo, setContactoActivoId }) {
  return (
    <div
      onClick={() => setContactoActivoId(contacto.id)}
      className={`p-4 cursor-pointer hover:bg-gray-100 ${activo ? "bg-gray-200" : ""}`}
    >
      <div className="font-medium">{contacto.nombre}</div>
      <div className="text-sm text-gray-500 truncate">
        {contacto.mensajes && contacto.mensajes.length > 0 ? contacto.mensajes[contacto.mensajes.length - 1].texto : ""}
      </div>
    </div>
  );
}

export default Contacto;
