import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-bold text-slate-900">No s&apos;ha trobat</h1>
      <p className="text-slate-600">Aquesta pagina no existeix o l&apos;article no esta al blog.</p>
      <Link
        href="/"
        className="rounded text-blue-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        Tornar a l&apos;inici
      </Link>
    </div>
  );
}