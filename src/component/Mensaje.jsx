function Mensaje({ msg }) {
  const esYo = msg.autor === "yo";

  return (
    <div className={`flex mb-2 ${esYo ? "justify-end" : "justify-start"}`}>
      <div
        className={`px-3 py-2 rounded-lg max-w-xs text-sm ${esYo
            ? "bg-green-200 text-right"
            : "bg-white border"
          }`}
      >
        {msg.texto}
      </div>
    </div>
  );
}

export default Mensaje;
