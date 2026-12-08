import Link from "next/link";

import PropertyCard from "./PropertyCard";
import { getHomes } from "../lib/homes";
import type { Home } from "../types/home";

export default async function FeaturedProperties() {
  let homes: Home[] = [];
  let failed = false;

  try {
    homes = await getHomes(4);
  } catch {
    failed = true;
  }

  return (
    <section className="bg-[#f5f5f7] px-5 py-20">

      <div className="mx-auto max-w-6xl">

        <div className="mb-12 text-center">

          <h2 className="mb-4 text-4xl font-bold text-[#162a41]">
            Udvalgte boliger
          </h2>

          <p className="mx-auto max-w-2xl text-gray-600">
            Se et udvalg af vores boliger til salg
            og find dit næste hjem hos Din Mægler.
          </p>

        </div>

        {failed ? (
          <p role="alert" className="text-center text-red-700">
            Boligerne kunne ikke hentes.
            Prøv igen senere.
          </p>
        ) : homes.length === 0 ? (
          <p className="text-center">
            Ingen boliger fundet.
          </p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">

            {homes.map((home) => (
              <PropertyCard
                key={home.id}
                home={home}
              />
            ))}

          </div>
        )}

        <div className="mt-12 text-center">

          <Link
            href="/boliger"
            className="inline-block bg-[#162a41] px-8 py-4 font-medium text-white transition hover:bg-[#263f59]"
          >
            Se alle boliger
          </Link>

        </div>

      </div>

    </section>
  );
}