import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-[#f5f5f7]">

      {/* Footer main content */}

      <div className="mx-auto max-w-6xl px-5 py-16">

        <Logo />

        <p className="mt-6 max-w-xl leading-7 text-gray-600">
          Hos Din Mægler hjælper vi dig med at finde
          din drømmebolig. Vi står klar til at rådgive
          dig gennem hele dit boligkøb eller boligsalg.
        </p>

        <div className="mt-10 grid gap-10 md:grid-cols-2">

          {/* Contact information */}

          <div className="bg-white p-8 shadow-sm">

            <h2 className="mb-8 text-2xl font-bold text-[#162a41]">
              Kontakt os
            </h2>

            <div className="space-y-7">

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#162a41] text-white">
                  <Phone size={20} />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Ring til os
                  </p>

                  <Link href="/kontakt" className="font-medium">
                    Kontakt Din Mægler
                  </Link>
                </div>

              </div>

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#162a41] text-white">
                  <Mail size={20} />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Send en mail
                  </p>

                  <Link href="/kontakt" className="font-medium">
                    Skriv til os
                  </Link>
                </div>

              </div>

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#162a41] text-white">
                  <MapPin size={20} />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Besøg os
                  </p>

                  <p className="font-medium">
                    4000 Roskilde
                  </p>
                </div>

              </div>

            </div>

            <p className="mt-8 text-sm leading-6 text-gray-600">
              Din Mægler er klar til at hjælpe dig
              med dit næste boligkøb.
            </p>

          </div>

          {/* Quick links */}

          <div className="p-5">

            <h2 className="mb-6 text-2xl font-bold text-[#162a41]">
              Quick Links
            </h2>

            <nav
              aria-label="Footer menu"
              className="flex flex-col items-start gap-4 text-gray-600"
            >
              <Link href="/" className="hover:underline">
                Forside
              </Link>

              <Link href="/boliger" className="hover:underline">
                Boliger til salg
              </Link>

              <Link href="/maeglere" className="hover:underline">
                Mæglere
              </Link>

              <Link href="/kontakt" className="hover:underline">
                Kontakt os
              </Link>

              <Link href="/login" className="hover:underline">
                Log ind
              </Link>

            </nav>

            <div className="mt-10">
              <p className="text-sm text-gray-500">
                Medlem af
              </p>

              <p className="mt-2 text-xl font-bold text-[#162a41]">
                Dansk Mægler
              </p>

              <p className="font-medium text-[#162a41]">
                Sammenslutning
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Bottom credits */}

      <div className="bg-[#162a41] px-5 py-5 text-center text-sm text-white">
        Din Mægler – Frameworks II · WU15
      </div>

    </footer>
  );
}