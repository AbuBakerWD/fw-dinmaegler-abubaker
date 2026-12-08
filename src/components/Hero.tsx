import { Search } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[550px] items-center justify-center bg-cover bg-center px-5 py-20"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.40), rgba(0,0,0,0.40)), url('/images/banner-large.jpg')",
      }}
    >
      <div className="w-full max-w-3xl">

        <h1 className="mb-8 text-center text-4xl font-bold text-white md:text-5xl">
          Søg efter din drømmebolig
        </h1>

        <div className="bg-white p-7 shadow-lg md:p-10">

          <h2 className="mb-2 text-xl font-bold text-[#162a41]">
            Søg blandt boliger til salg
          </h2>

          <p className="mb-6 text-sm text-gray-600">
            Find din bolig ved at søge på adresse,
            by, postnummer eller boligtype.
          </p>

          <form
            action="/boliger"
            method="GET"
            className="flex flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="property-search" className="sr-only">
              Søg efter bolig
            </label>

            <input
              id="property-search"
              name="q"
              type="search"
              placeholder="Indtast søgeord"
              required
              maxLength={100}
              className="min-w-0 flex-1 border border-gray-300 px-5 py-4 outline-none focus:border-[#162a41]"
            />

            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-[#162a41] px-8 py-4 font-medium text-white transition hover:bg-[#263f59]"
            >
              <Search size={20} />
              Søg
            </button>
          </form>

        </div>

      </div>
    </section>
  );
}