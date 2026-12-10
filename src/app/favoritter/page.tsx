import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Heart } from "lucide-react";

import { getAccessToken } from "../../lib/auth";
import { getFavorites } from "../../lib/favorites";

import PropertyImage from "../../components/PropertyImage";
import FavoriteButton from "../../components/FavoriteButton";

import type { Home } from "../../types/home";

export const metadata: Metadata = {
  title: "Mine favoritboliger",
  robots: {
    index: false,
    follow: false,
  },
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("da-DK").format(price);
}

async function FavoritesContent() {
  const token = await getAccessToken();

  if (!token) {
    redirect("/login");
  }

  let favorites: Home[] = [];
  let failed = false;

  try {
    favorites = await getFavorites();
  } catch {
    failed = true;
  }

  if (failed) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 text-center">

        <p role="alert" className="bg-red-100 p-5 text-red-700">
          Favoritterne kunne ikke hentes.
          Prøv at logge ind igen.
        </p>

        <Link
          href="/login"
          className="mt-6 inline-block bg-[#162a41] px-6 py-3 text-white"
        >
          Log ind
        </Link>

      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-16">

      <h2 className="mb-8 text-2xl font-bold">
        {favorites.length} favoritboliger
      </h2>

      {favorites.length === 0 ? (

        <div className="border border-gray-200 p-12 text-center">

          <Heart
            size={50}
            className="mx-auto mb-5 text-gray-400"
          />

          <h3 className="mb-3 text-2xl font-bold">
            Du har ingen favoritboliger
          </h3>

          <p className="mb-8 text-gray-600">
            Find en bolig og klik på hjertet
            for at gemme den.
          </p>

          <Link
            href="/boliger"
            className="inline-block bg-[#162a41] px-8 py-4 text-white"
          >
            Se boliger til salg
          </Link>

        </div>

      ) : (

        <div className="space-y-5">

          {favorites.map((home) => (

            <article
              key={home.id}
              className="grid items-center gap-6 border border-gray-200 bg-white p-5 shadow-sm md:grid-cols-[200px_1fr_auto]"
            >

              <Link
                href={`/boliger/${home.slug}`}
                className="block h-36 overflow-hidden"
              >

                <PropertyImage
                  path={home.thumbnail?.path}
                  alt={home.address1}
                />

              </Link>

              <div>

                <Link
                  href={`/boliger/${home.slug}`}
                  className="hover:underline"
                >

                  <h3 className="text-xl font-bold">
                    {home.address1}
                  </h3>

                </Link>

                <p className="mt-2 text-gray-600">
                  {home.postalcode} {home.city}
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  {home.type}
                </p>

                <p className="mt-3 text-xl font-bold">
                  Kr. {formatPrice(home.price)}
                </p>

              </div>

              <div className="flex flex-wrap items-center gap-5">

                <Link
                  href={`/boliger/${home.slug}`}
                  className="bg-[#162a41] px-5 py-3 text-sm text-white"
                >
                  Se bolig
                </Link>

                <FavoriteButton homeId={home.id} />

              </div>

            </article>

          ))}

        </div>

      )}

    </section>
  );
}

export default function FavoritterPage() {
  return (
    <main className="bg-white">

      <section
        className="bg-cover bg-center px-5 py-16 text-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(22,42,65,0.85), rgba(22,42,65,0.85)), url('/images/banner-large.jpg')",
        }}
      >

        <h1 className="text-4xl font-bold">
          Mine favoritboliger
        </h1>

      </section>

      <Suspense
        fallback={
          <p className="py-20 text-center">
            Indlæser favoritter...
          </p>
        }
      >

        <FavoritesContent />

      </Suspense>

    </main>
  );
}