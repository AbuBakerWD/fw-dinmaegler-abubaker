import type { Metadata } from "next";
import { Suspense } from "react";

import PropertyFilters from "../../components/PropertyFilters";
import { getHomes } from "../../lib/homes";
import type { Home } from "../../types/home";

export const metadata: Metadata = {
  title: "Boliger til salg",
  description:
    "Find boliger til salg hos Din Mægler. Søg efter adresse, boligtype og pris.",
};

interface BoligerPageProps {
  searchParams: Promise<{
    q?: string | string[];
  }>;
}

async function Properties({
  searchParams,
}: BoligerPageProps) {
  const params = await searchParams;

  const rawQuery = Array.isArray(params.q)
    ? params.q[0]
    : params.q;

  const query = (rawQuery ?? "")
    .trim()
    .slice(0, 100);

  let homes: Home[] = [];
  let failed = false;

  try {
    homes = await getHomes();
  } catch (error) {
    console.error("Could not fetch homes:", error);
    failed = true;
  }

  if (failed) {
    return (
      <div
        role="alert"
        className="rounded-lg bg-red-100 p-6 text-red-700"
      >

        <h2 className="text-xl font-bold">
          Kunne ikke hente boliger
        </h2>

        <p>
          Der opstod en fejl.
          Prøv igen senere.
        </p>

      </div>
    );
  }

  return (
    <PropertyFilters
      key={query}
      homes={homes}
      initialQuery={query}
    />
  );
}

export default function BoligerPage({
  searchParams,
}: BoligerPageProps) {
  return (
    <main className="min-h-screen bg-white">

      {/* Page banner */}

      <section
        className="bg-cover bg-center px-6 py-16 text-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(22,42,65,0.85), rgba(22,42,65,0.85)), url('/images/banner-large.jpg')",
        }}
      >

        <h1 className="text-4xl font-bold">
          Boliger til salg
        </h1>

      </section>

      {/* Property results */}

      <div className="mx-auto max-w-6xl px-5 py-14">

        <Suspense
          fallback={
            <p className="py-10 text-center">
              Indlæser boliger...
            </p>
          }
        >

          <Properties
            searchParams={searchParams}
          />

        </Suspense>

      </div>

    </main>
  );
}