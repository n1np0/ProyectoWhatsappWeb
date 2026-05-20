import Mensaje from "./Mensaje";
import InputMensaje from "./InputMensaje";

function ListaMsg({ contacto, enviarMensaje }) {
  return (
    <section className="flex flex-col w-2/3">
      <header className="p-4 bg-white border-b font-semibold">
        {contacto.nombre}
      </header>

      <div className="flex-1 p-4 overflow-y-auto bg-[url('/bg-chat.png')]">
        {contacto.mensajes.map(msg => (
          <Mensaje key={msg.id} msg={msg} />
        ))}
      </div>

      <InputMensaje enviarMensaje={enviarMensaje} />
    </section>
  );
}

export default ListaMsg;
