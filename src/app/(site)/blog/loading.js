export default function BlogLoading() {
  return (
    <section className="space-y-3" aria-live="polite" aria-busy="true">
      <h1 className="text-3xl font-bold text-slate-900">Blog</h1>
      <p className="text-slate-600">Cargando posts...</p>
    </section>
  );
}