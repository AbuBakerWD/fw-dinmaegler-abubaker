export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100">

      <section className="flex min-h-screen items-center justify-center px-6">

        <div className="w-full max-w-3xl rounded-xl bg-white p-12 text-center shadow-lg">

          <p className="mb-4 font-semibold uppercase tracking-widest text-slate-500">
            Velkommen til
          </p>

          <h1 className="mb-6 text-5xl font-bold text-slate-900">
            Din Mægler
          </h1>

          <p className="mb-8 text-lg text-slate-600">
            Find din drømmebolig med Din Mægler.
          </p>

          <span className="inline-block rounded-lg bg-green-100 px-5 py-3 font-medium text-green-700">
            Projektet er klar
          </span>

        </div>

      </section>

    </main>
  );
}