import { Suspense } from "react";
import Link from "next/link";

import PropertyDetails from "../../../components/PropertyDetails";

import { getHomeBySlug } from "../../../lib/homes";

import type { HomeDetails } from "../../../types/home";

interface BoligDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function PropertyContent({
  params,
}: BoligDetailsPageProps) {
  const { slug } = await params;

  let home: HomeDetails | null = null;

  try {
    home = await getHomeBySlug(slug);
  } catch (error) {
    console.error("Could not fetch property:", error);
  }

  if (!home) {
    return (
      <section className="px-5 py-24 text-center">

        <h1 className="mb-5 text-4xl font-bold">
          Boligen kunne ikke hentes
        </h1>

        <p className="mb-8 text-gray-600">
          Boligen findes ikke, eller der opstod en fejl.
        </p>

        <Link
          href="/boliger"
          className="inline-block bg-[#162a41] px-6 py-3 text-white"
        >
          Se alle boliger
        </Link>

      </section>
    );
  }

  return <PropertyDetails home={home} />;
}

export default function BoligDetailsPage({
  params,
}: BoligDetailsPageProps) {
  return (
    <main>

      <Suspense
        fallback={
          <div className="py-24 text-center">
            Indlæser bolig...
          </div>
        }
      >

        <PropertyContent params={params} />

      </Suspense>

    </main>
  );
}