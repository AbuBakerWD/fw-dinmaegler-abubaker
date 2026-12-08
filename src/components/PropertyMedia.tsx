"use client";

import { useRef, useState } from "react";

import {
  Images,
  MapPin,
  Scan,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import PropertyImage from "./PropertyImage";

import type { HomeDetails } from "../types/home";

interface PropertyMediaProps {
  home: HomeDetails;
}

type MediaMode = "gallery" | "floorplan" | "map";

export default function PropertyMedia({
  home,
}: PropertyMediaProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [mode, setMode] =
    useState<MediaMode>("gallery");

  const [currentImage, setCurrentImage] =
    useState(0);

  const images = home.images ?? [];

  function openModal(nextMode: MediaMode) {
    setMode(nextMode);
    setCurrentImage(0);

    dialogRef.current?.showModal();
  }

  function closeModal() {
    dialogRef.current?.close();
  }

  function previousImage() {
    if (images.length === 0) return;

    setCurrentImage(
      (previous) =>
        (previous - 1 + images.length) %
        images.length
    );
  }

  function nextImage() {
    if (images.length === 0) return;

    setCurrentImage(
      (previous) =>
        (previous + 1) % images.length
    );
  }

  const hasCoordinates =
    Number.isFinite(home.lat) &&
    Number.isFinite(home.long) &&
    Math.abs(home.lat) <= 90 &&
    Math.abs(home.long) <= 180;

  const mapUrl = hasCoordinates
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${
        home.long - 0.015
      },${
        home.lat - 0.01
      },${
        home.long + 0.015
      },${
        home.lat + 0.01
      }&layer=mapnik&marker=${home.lat},${home.long}`
    : "";

  const mediaButtons = [
    {
      label: "Galleri",
      mode: "gallery" as const,
      icon: Images,
    },
    {
      label: "Plantegning",
      mode: "floorplan" as const,
      icon: Scan,
    },
    {
      label: "Kort",
      mode: "map" as const,
      icon: MapPin,
    },
  ];

  return (
    <>
      {/* Media buttons */}

      <div className="flex flex-wrap items-center justify-center gap-5 py-5">

        {mediaButtons.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.mode}
              type="button"
              onClick={() => openModal(item.mode)}
              className="flex flex-col items-center gap-2 text-[#162a41] transition hover:opacity-60"
            >
              <Icon size={28} />

              <span className="text-sm">
                {item.label}
              </span>
            </button>
          );
        })}

      </div>

      {/* Modal */}

      <dialog
        ref={dialogRef}
        aria-labelledby="media-title"
        className="fixed inset-0 m-auto max-h-[90vh] w-[92%] max-w-5xl overflow-y-auto rounded-lg bg-white p-0 shadow-2xl backdrop:bg-black/80"
      >

        {/* Modal header */}

        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">

          <h2
            id="media-title"
            className="text-xl font-bold text-[#162a41]"
          >
            {mode === "gallery" && "Galleri"}

            {mode === "floorplan" && "Plantegning"}

            {mode === "map" && "Boligens placering"}
          </h2>

          <button
            type="button"
            onClick={closeModal}
            aria-label="Luk vindue"
            className="p-2 text-gray-600 hover:bg-gray-100"
          >
            <X size={28} />
          </button>

        </div>

        {/* Gallery */}

        {mode === "gallery" && (
          <section className="p-5">

            {images.length > 0 ? (
              <>
                <div className="relative h-[300px] bg-slate-100 md:h-[500px]">

                  <PropertyImage
                    key={images[currentImage]?.path}
                    path={images[currentImage]?.path}
                    alt={`${home.address1} - billede ${currentImage + 1}`}
                    className="h-full w-full object-contain"
                  />

                  <button
                    type="button"
                    onClick={previousImage}
                    aria-label="Forrige billede"
                    disabled={images.length < 2}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-[#162a41] p-3 text-white disabled:opacity-40"
                  >
                    <ChevronLeft size={25} />
                  </button>

                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Næste billede"
                    disabled={images.length < 2}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#162a41] p-3 text-white disabled:opacity-40"
                  >
                    <ChevronRight size={25} />
                  </button>

                </div>

                <p
                  aria-live="polite"
                  className="mt-4 text-center text-gray-600"
                >
                  Billede {currentImage + 1} af{" "}
                  {images.length}
                </p>
              </>
            ) : (
              <p className="py-16 text-center">
                Ingen billeder fundet.
              </p>
            )}

          </section>
        )}

        {/* Floorplan */}

        {mode === "floorplan" && (
          <section className="p-6">

            <div className="h-[400px] bg-slate-100 md:h-[500px]">

              <PropertyImage
                key={home.floorplan?.path}
                path={home.floorplan?.path}
                alt={`Plantegning for ${home.address1}`}
                className="h-full w-full object-contain"
              />

            </div>

          </section>
        )}

        {/* Map */}

        {mode === "map" && (
          <section className="p-6">

            {hasCoordinates ? (
              <>
                <iframe
                  title={`Kort over ${home.address1}`}
                  src={mapUrl}
                  loading="lazy"
                  className="h-[400px] w-full border-0 md:h-[500px]"
                />

                <p className="mt-4 text-center text-sm text-gray-600">
                  {home.address1}, {home.postalcode}{" "}
                  {home.city}
                </p>

                <p className="mt-2 text-center text-sm text-gray-500">
                  Placeringen er vejledende.
                </p>
              </>
            ) : (
              <p className="py-16 text-center">
                Kortplacering er ikke tilgængelig.
              </p>
            )}

          </section>
        )}

        {/* Modal navigation */}

        <div className="flex flex-wrap justify-center gap-8 border-t border-gray-200 px-6 py-5">

          {mediaButtons.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.mode}
                type="button"
                aria-pressed={mode === item.mode}
                onClick={() => setMode(item.mode)}
                className={`flex flex-col items-center gap-2 ${
                  mode === item.mode
                    ? "font-bold text-[#162a41]"
                    : "text-gray-500"
                }`}
              >
                <Icon size={26} />

                <span className="text-sm">
                  {item.label}
                </span>
              </button>
            );
          })}

        </div>

      </dialog>
    </>
  );
}