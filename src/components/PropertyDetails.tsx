import PropertyMedia from "./PropertyMedia";
import PropertyImage from "./PropertyImage";
import FavoriteButton from "./FavoriteButton";

import Link from "next/link";

import {
  Phone,
  Mail,
  UserRound,
} from "lucide-react";

import type { HomeDetails } from "../types/home";

interface PropertyDetailsProps {
  home: HomeDetails;
}

export default function PropertyDetails({
  home,
}: PropertyDetailsProps) {
  function formatNumber(value: number) {
    return new Intl.NumberFormat("da-DK").format(value);
  }

  const details = [
    {
      label: "Sagsnummer",
      value: home.id.slice(0, 8),
    },
    {
      label: "Boligtype",
      value: home.type,
    },
{
  label: "Boligareal",
  value: `${formatNumber(home.livingspace ?? 0)} m²`,
},
{
  label: "Grundareal",
  value: `${formatNumber(home.lotsize ?? 0)} m²`,
},
{
  label: "Kælder",
  value: `${formatNumber(home.basementsize ?? 0)} m²`,
},
    {
      label: "Værelser",
      value: home.rooms,
    },
    {
      label: "Byggeår",
      value: home.built || "Ikke oplyst",
    },
    {
      label: "Ombygget",
      value: home.remodel || "Ikke oplyst",
    },
    {
      label: "Energimærke",
      value: home.energylabel,
    },
    {
      label: "Kontantpris",
      value: `${formatNumber(home.price)} kr.`,
    },
    {
      label: "Udbetaling",
      value: `${formatNumber(home.payment)} kr.`,
    },
    {
      label: "Brutto",
      value: `${formatNumber(home.gross)} kr.`,
    },
    {
      label: "Netto",
      value: `${formatNumber(home.netto)} kr.`,
    },
    {
      label: "Ejerudgift",
      value: `${formatNumber(home.cost)} kr.`,
    },
  ];

  return (
    <article className="bg-white">

  {/* Main property image */}

<section
  aria-label="Boligbillede"
  className="h-[350px] overflow-hidden bg-slate-200 md:h-[500px]"
>
  <PropertyImage
    path={home.images?.[0]?.path}
    alt={home.address1}
  />
</section>
      <div className="mx-auto max-w-6xl px-5 py-12">

        {/* Address and price */}

        <div className="flex flex-col justify-between gap-6 border-b border-gray-200 pb-8 md:flex-row md:items-center">

          <div>
            <h1 className="text-3xl font-bold text-[#162a41]">
              {home.address1}
            </h1>

            <p className="mt-2 text-gray-600">
              {home.postalcode} {home.city}
            </p>
          </div>

          <div className="md:text-right">

            <p className="text-sm text-gray-500">
              Kontantpris
            </p>

            <p className="text-3xl font-bold text-[#162a41]">
              Kr. {formatNumber(home.price)}
            </p>

          </div>

        </div>
      <div className="flex flex-wrap items-center justify-center gap-6">

  <PropertyMedia home={home} />

  <FavoriteButton homeId={home.id} />

</div>
        {/* Property information */}

        <section className="border-b border-gray-200 py-10">

          <h2 className="mb-8 text-2xl font-bold">
            Boligens detaljer
          </h2>

          <dl className="grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">

            {details.map((detail) => (
              <div
                key={detail.label}
                className="flex justify-between gap-4 border-b border-gray-100 py-4"
              >

                <dt className="text-gray-600">
                  {detail.label}
                </dt>

                <dd className="text-right font-semibold">
                  {detail.value}
                </dd>

              </div>
            ))}

          </dl>

        </section>

        {/* Description and agent */}

        <div className="grid gap-12 py-12 lg:grid-cols-3">

          <section className="lg:col-span-2">

            <h2 className="mb-6 text-3xl font-bold">
              Om boligen
            </h2>

            <p className="whitespace-pre-line leading-8 text-gray-600">
             {home.description.replace(/\\n/g, "\n")}
            </p>

          </section>

          {home.agent && (
            <aside>

              <h2 className="mb-6 text-2xl font-bold">
                Ansvarlig mægler
              </h2>

              <div className="border border-gray-200 bg-white p-6 shadow-sm">

                <div className="mb-6 flex h-64 items-center justify-center bg-slate-100">

                  <UserRound
                    size={70}
                    className="text-slate-400"
                  />

                </div>

                <h3 className="text-xl font-bold">
                  {home.agent.name}
                </h3>

                <p className="mt-2 text-gray-600">
                  {home.agent.title}
                </p>

                <div className="mt-6 space-y-4">

                  <a
                    href={`tel:${home.agent.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 hover:underline"
                  >
                    <Phone size={18} />
                    {home.agent.phone}
                  </a>

                  <a
                    href={`mailto:${home.agent.email}`}
                    className="flex items-center gap-3 break-all hover:underline"
                  >
                    <Mail size={18} />
                    {home.agent.email}
                  </a>

                </div>

                <Link
                  href={`/maeglere/${home.agent.slug}`}
                  className="mt-8 block bg-[#162a41] px-5 py-3 text-center text-white hover:bg-[#263f59]"
                >
                  Læs mere om mægleren
                </Link>

              </div>

            </aside>
          )}

        </div>

        <Link
          href="/boliger"
          className="inline-block border border-[#162a41] px-6 py-3 transition hover:bg-[#162a41] hover:text-white"
        >
          ← Tilbage til alle boliger
        </Link>

      </div>

    </article>
  );
}