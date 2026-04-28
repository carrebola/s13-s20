import SiteNav from "./components/SiteNav";

export default function SiteLayout({ children }) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 py-8">
      <header className="mb-8 border-b pb-4">
        <SiteNav />
      </header>
      <main id="main-content" className="flex-1" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}