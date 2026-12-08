import { Suspense } from "react";

import PropertyCard from "../../components/PropertyCard";

import {
  getHomes,
  getHomesCount,
} from "../../lib/homes";

async function Properties() {
  try {
    const [homes, count] = await Promise.all([
      getHomes(),
      getHomesCount(),
    ]);

    return (
      <section>

        <div className="mb-8">

          <h2 className="text-2xl font-bold text-[#162a41]">
            {count} boliger til salg
          </h2>

          <p className="mt-2 text-gray-600">
            Find din næste bolig hos Din Mægler.
          </p>

        </div>

        {homes.length === 0 ? (
          <p>Ingen boliger fundet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

            {homes.map((home) => (
              <PropertyCard
                key={home.id}
                home={home}
              />
            ))}

          </div>
        )}

      </section>
    );
  } catch (error) {
    return (
      <div className="rounded-lg bg-red-100 p-6 text-red-700">

        <h2 className="text-xl font-bold">
          Kunne ikke hente boliger
        </h2>

        <p>
          {error instanceof Error
            ? error.message
            : "Der opstod en fejl"}
        </p>

      </div>
    );
  }
}

export default function BoligerPage() {
  return (
    <main className="min-h-screen bg-slate-100">

      <section className="bg-[#162a41] px-6 py-20 text-center text-white">

        <h1 className="text-4xl font-bold">
          Boliger til salg
        </h1>

        <p className="mt-4 text-slate-200">
          Vi hjælper dig med at finde din drømmebolig.
        </p>

      </section>

      <div className="mx-auto max-w-7xl px-6 py-16">

        <Suspense
          fallback={<p>Indlæser boliger...</p>}
        >
          <Properties />
        </Suspense>

      </div>

    </main>
  );
}
