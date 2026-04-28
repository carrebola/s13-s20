"use client";

export default function ApiDemoError({ error, reset }) {
  return (
    <section className="space-y-4" role="alert" aria-live="assertive">
      <h1 className="text-2xl font-bold text-red-700">No se pudo cargar la demo API</h1>
      <p className="text-slate-700">{error.message}</p>
      <button
        type="button"
        onClick={reset}
        className="rounded border px-3 py-2 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
      >
        Reintentar
      </button>
    </section>
  );
}