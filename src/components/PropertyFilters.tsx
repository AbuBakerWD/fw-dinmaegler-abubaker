"use client";

import { useState } from "react";
import { Search, RotateCcw } from "lucide-react";

import PropertyCard from "./PropertyCard";
import type { Home } from "../types/home";

interface PropertyFiltersProps {
  homes: Home[];
  initialQuery: string;
}

export default function PropertyFilters({
  homes,
  initialQuery,
}: PropertyFiltersProps) {
  const maxAvailablePrice = Math.max(
    1000000,
    ...homes.map((home) => home.price)
  );

  const priceLimit =
    Math.ceil(maxAvailablePrice / 1000000) * 1000000;

  const [query, setQuery] = useState(initialQuery);
  const [propertyType, setPropertyType] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(priceLimit);

  const propertyTypes = [
    ...new Set(homes.map((home) => home.type)),
  ].sort();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("da-DK").format(price);
  };

  const filteredHomes = homes.filter((home) => {
    const searchText = [
      home.address1,
      home.address2,
      home.postalcode,
      home.city,
      home.type,
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchText.includes(
      query.trim().toLowerCase()
    );

    const matchesType =
      propertyType === "" ||
      home.type === propertyType;

    const matchesPrice =
      home.price >= minPrice &&
      home.price <= maxPrice;

    return (
      matchesSearch &&
      matchesType &&
      matchesPrice
    );
  });

  function resetFilters() {
    setQuery("");
    setPropertyType("");
    setMinPrice(0);
    setMaxPrice(priceLimit);

    window.history.replaceState(
      null,
      "",
      "/boliger"
    );
  }

  return (
    <section>

      {/* Filter section */}

      <div className="mb-12 border-b border-gray-200 pb-10">

        <h2 className="mb-6 text-2xl font-bold text-[#162a41]">
          Søg efter boliger
        </h2>

        <div className="grid gap-8 lg:grid-cols-3">

          {/* Free text search */}

          <div>

            <label
              htmlFor="search"
              className="mb-3 block font-semibold"
            >
              Søg efter bolig
            </label>

            <div className="relative">

              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                id="search"
                type="search"
                value={query}
                maxLength={100}
                onChange={(event) =>
                  setQuery(event.target.value)
                }
                placeholder="Adresse, by eller postnummer"
                className="w-full border border-gray-300 bg-white py-3 pl-12 pr-4"
              />

            </div>

          </div>

          {/* Property type */}

          <div>

            <label
              htmlFor="property-type"
              className="mb-3 block font-semibold"
            >
              Boligtype
            </label>

            <select
              id="property-type"
              value={propertyType}
              onChange={(event) =>
                setPropertyType(event.target.value)
              }
              className="w-full border border-gray-300 bg-white px-4 py-3"
            >

              <option value="">
                Alle boligtyper
              </option>

              {propertyTypes.map((type) => (
                <option
                  key={type}
                  value={type}
                >
                  {type}
                </option>
              ))}

            </select>

          </div>

          {/* Price range */}

          <div>

            <h3 className="mb-3 font-semibold">
              Prisinterval
            </h3>

            <div className="space-y-4">

              <div>

                <label
                  htmlFor="min-price"
                  className="flex justify-between text-sm"
                >
                  <span>Minimum</span>

                  <span>
                    {formatPrice(minPrice)} kr.
                  </span>
                </label>

                <input
                  id="min-price"
                  type="range"
                  min={0}
                  max={priceLimit}
                  step={50000}
                  value={minPrice}
                  onChange={(event) =>
                    setMinPrice(
                      Math.min(
                        Number(event.target.value),
                        maxPrice
                      )
                    )
                  }
                  className="w-full accent-[#162a41]"
                />

              </div>

              <div>

                <label
                  htmlFor="max-price"
                  className="flex justify-between text-sm"
                >
                  <span>Maksimum</span>

                  <span>
                    {formatPrice(maxPrice)} kr.
                  </span>
                </label>

                <input
                  id="max-price"
                  type="range"
                  min={0}
                  max={priceLimit}
                  step={50000}
                  value={maxPrice}
                  onChange={(event) =>
                    setMaxPrice(
                      Math.max(
                        Number(event.target.value),
                        minPrice
                      )
                    )
                  }
                  className="w-full accent-[#162a41]"
                />

              </div>

            </div>

          </div>

        </div>

        {/* Reset button */}

        <button
          type="button"
          onClick={resetFilters}
          className="mt-8 flex items-center gap-2 border border-[#162a41] px-5 py-3 text-[#162a41] transition hover:bg-[#162a41] hover:text-white"
        >
          <RotateCcw size={17} />
          Nulstil filtre
        </button>

      </div>

      {/* Search result */}

      <div className="mb-8">

        <h2
          aria-live="polite"
          className="text-2xl font-bold text-[#162a41]"
        >
          {filteredHomes.length} boliger fundet
        </h2>

        {query.trim() && (
          <p className="mt-2 text-gray-600">
            Søgeresultat for: &quot;{query.trim()}&quot;
          </p>
        )}

      </div>

      {/* Property cards */}

      {filteredHomes.length === 0 ? (

        <div className="border border-gray-200 bg-white p-12 text-center">

          <Search
            size={40}
            className="mx-auto mb-4 text-gray-400"
          />

          <h3 className="mb-3 text-xl font-bold">
            Ingen boliger fundet
          </h3>

          <p className="mb-6 text-gray-600">
            Prøv at ændre dine søgekriterier.
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="bg-[#162a41] px-6 py-3 text-white"
          >
            Vis alle boliger
          </button>

        </div>

      ) : (

        <div className="grid gap-8 md:grid-cols-2">

          {filteredHomes.map((home) => (
            <PropertyCard
              key={home.id}
              home={home}
            />
          ))}

        </div>

      )}

    </section>
  );
}