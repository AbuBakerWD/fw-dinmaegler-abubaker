import Link from "next/link";
import { MapPin, BedDouble } from "lucide-react";

import PropertyImage from "./PropertyImage";
import FavoriteButton from "./FavoriteButton";

import type { Home } from "../types/home";

interface PropertyCardProps {
  home: Home;
}

export default function PropertyCard({
  home,
}: PropertyCardProps) {
  function formatPrice(price: number) {
    return new Intl.NumberFormat("da-DK").format(price);
  }

  return (
    <article className="overflow-hidden border border-gray-200 bg-white shadow-sm transition hover:shadow-lg">

      {/* Property image and favorite button */}

      <div className="relative h-64 bg-slate-200">

        <Link
          href={`/boliger/${home.slug}`}
          className="block h-full"
        >

          <PropertyImage
            path={home.thumbnail?.path}
            alt={home.address1}
          />

        </Link>

        <div className="absolute right-4 top-4 z-10">

          <FavoriteButton homeId={home.id} />

        </div>

      </div>

      {/* Property information */}

      <div className="p-6">

        <Link href={`/boliger/${home.slug}`}>

          <h2 className="mb-2 text-xl font-bold text-[#162a41] hover:underline">
            {home.address1}
          </h2>

        </Link>

        <div className="mb-4 flex items-center gap-2 text-sm text-gray-500">

          <MapPin size={16} />

          <span>
            {home.postalcode} {home.city}
          </span>

        </div>

        <p className="mb-5 text-sm text-gray-600">
          {home.type} · Ejerudgift:{" "}
          {formatPrice(home.cost)} kr.
        </p>

        <hr className="border-gray-200" />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

          <div className="flex items-center gap-3">

            <span className="flex h-7 w-7 items-center justify-center bg-[#162a41] text-sm font-bold text-white">
              {home.energylabel}
            </span>

            <div className="flex items-center gap-1 text-gray-600">

              <BedDouble size={18} />

              <span>{home.rooms}</span>

            </div>

          </div>

          <p className="text-xl font-bold text-[#162a41]">
            Kr. {formatPrice(home.price)}
          </p>

        </div>

      </div>

    </article>
  );
}