export default function ContactForm() {
  return (
    <form className="mt-4 flex max-w-md flex-col gap-3 rounded border p-4" aria-label="Formulario de contacto">
      <label className="flex flex-col gap-1" htmlFor="contact-name">
        Nom
      </label>
      <input
        id="contact-name"
        className="rounded border px-2 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        type="text"
        name="name"
        aria-label="Nombre"
      />

      <label className="flex flex-col gap-1" htmlFor="contact-message">
        Missatge
      </label>
      <textarea
        id="contact-message"
        className="rounded border px-2 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        name="message"
        rows={4}
        aria-label="Mensaje"
      />

      <button
        className="rounded border px-3 py-2 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        type="submit"
      >
        Enviar
      </button>
    </form>
  );
}