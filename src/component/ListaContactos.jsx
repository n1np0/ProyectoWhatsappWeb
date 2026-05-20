import Contacto from "./Contacto";

function ListaContactos({ contactos, contactoActivoId, setContactoActivoId }) {
  return (
    <aside className="w-1/3 bg-white border-r">
      <div className="p-4 font-bold text-lg border-b">Chats</div>

      {contactos.map(c => (
        <Contacto
          key={c.id}
          contacto={c}
          activo={c.id === contactoActivoId}
          setContactoActivoId={setContactoActivoId}
        />
      ))}
    </aside>
  );
}

export default ListaContactos;
