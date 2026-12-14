import type { Metadata } from "next";
import Image from "next/image";

import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import AgentContactForm from "../../components/AgentContactForm";

export const metadata: Metadata = {
  title: "Kontakt os",
  description:
    "Kontakt Din Mægler i Roskilde og få hjælp til dit boligkøb eller boligsalg.",
};

export default function KontaktPage() {
  return (
    <main className="bg-white">

      {/* Page banner */}

      <section
        className="bg-cover bg-center px-5 py-16 text-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(22,42,65,0.85), rgba(22,42,65,0.85)), url('/images/banner-large.jpg')",
        }}
      >

        <h1 className="text-4xl font-bold">
          Kontakt os
        </h1>

      </section>

      {/* Contact content */}

      <section className="mx-auto max-w-6xl px-5 py-16">

        <div className="mb-10">

          <h2 className="mb-5 text-3xl font-bold text-[#162a41]">
            Vi sidder klar til at besvare dine spørgsmål
          </h2>

          <p className="max-w-3xl leading-8 text-gray-600">
            Har du spørgsmål om køb eller salg af bolig?
            Hos Din Mægler står vi klar til at hjælpe dig.
            Udfyld kontaktformularen nedenfor.
          </p>

        </div>

        <div className="grid gap-10 lg:grid-cols-3">

          {/* Contact form */}

          <div className="lg:col-span-2">

            <AgentContactForm
              agentName="Din Mægler"
              agentEmail="kontoret"
            />

          </div>

          {/* Contact information */}

          <aside className="self-start border border-gray-200 bg-white p-8 shadow-sm">

            <div className="border-b border-gray-200 pb-8 text-center">

              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#162a41] text-white">

                <Phone size={26} />

              </div>

              <h3 className="mb-2 text-xl font-bold">
                Ring til os
              </h3>

              <p className="text-gray-600">
                Kontakt vores kontor
              </p>

            </div>

            <div className="border-b border-gray-200 py-8 text-center">

              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#162a41] text-white">

                <Mail size={26} />

              </div>

              <h3 className="mb-2 text-xl font-bold">
                Send en mail
              </h3>

              <p className="text-gray-600">
                Brug kontaktformularen
              </p>

            </div>

            <div className="pt-8 text-center">

              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#162a41] text-white">

                <MapPin size={26} />

              </div>

              <h3 className="mb-2 text-xl font-bold">
                Besøg os
              </h3>

              <p className="text-gray-600">
                4000 Roskilde
              </p>

              <p className="text-gray-600">
                Danmark
              </p>

            </div>

          </aside>

        </div>

      </section>

      {/* Office map */}

      <section aria-label="Kort over kontoret">

        <div className="relative h-[350px] w-full overflow-hidden md:h-[450px]">

        <section className="w-full">
  <iframe
    title="Din Mægler - Roskilde"
    src="https://maps.google.com/maps?q=4000%20Roskilde%2C%20Denmark&t=&z=14&ie=UTF8&iwloc=&output=embed"
    width="100%"
    height="450"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  />
</section>

        </div>

      </section>

    </main>
  );
}