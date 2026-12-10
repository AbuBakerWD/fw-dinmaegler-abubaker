import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";

import { requireAuth } from "../../lib/auth";

export const metadata: Metadata = {
  title: "Mine favoritter",
  robots: {
    index: false,
    follow: false,
  },
};

async function FavoritesContent() {
  const user = await requireAuth();

  return (
    <section className="mx-auto max-w-6xl px-5 py-16">

      <h2 className="mb-3 text-3xl font-bold">
        Velkommen, {user.name}
      </h2>

      <p className="mb-10 text-gray-600">
        Her kan du se dine favoritboliger.
      </p>

      <div className="border border-gray-200 bg-white p-12 text-center">

        <Heart
          size={50}
          className="mx-auto mb-5 text-gray-400"
        />

        <h3 className="mb-3 text-2xl font-bold">
          Dine favoritboliger
        </h3>

        <p className="mb-8 text-gray-600">
          Favoritlisten bliver tilgængelig,
          når favoritfunktionen er implementeret.
        </p>

        <Link
          href="/boliger"
          className="inline-block bg-[#162a41] px-8 py-4 text-white hover:bg-[#263f59]"
        >
          Se boliger til salg
        </Link>

      </div>

    </section>
  );
}

export default function FavoritterPage() {
  return (
    <main className="min-h-screen bg-white">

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