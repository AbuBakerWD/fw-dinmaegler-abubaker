import Link from "next/link";
import { Suspense } from "react";

import {
  Mail,
  Phone,
  UserRound,
  Menu,
} from "lucide-react";

import Logo from "./Logo";
import AuthNavigation from "./AuthNavigation";
import FavoritesLink from "./FavoritesLink";

const navigation = [
  {
    label: "Boliger til salg",
    href: "/boliger",
  },
  {
    label: "Mæglere",
    href: "/maeglere",
  },
  {
    label: "Kontakt os",
    href: "/kontakt",
  },
];

export default function Header() {
  return (
    <header className="w-full bg-white">

      {/* Top contact bar */}

      <div className="bg-[#162a41] text-white">

        <div className="mx-auto flex min-h-12 max-w-6xl items-center justify-between gap-4 px-5">

          <div className="flex items-center gap-6 text-sm">

            <Link
              href="/kontakt"
              className="flex items-center gap-2 hover:underline"
            >
              <Mail size={18} />
              Kontakt os
            </Link>

            <Link
              href="/kontakt"
              className="hidden items-center gap-2 hover:underline sm:flex"
            >
              <Phone size={17} />
              Ring til os
            </Link>

          </div>

          <Suspense
            fallback={
              <span className="flex items-center gap-2 text-sm">
                <UserRound size={18} />
                Indlæser...
              </span>
            }
          >
            <AuthNavigation />
          </Suspense>

        </div>

      </div>

      {/* Main navigation */}

      <div className="border-b border-gray-200">

        <div className="mx-auto flex min-h-24 max-w-6xl items-center justify-between px-5">

          <Logo />

          {/* Desktop navigation */}

          <nav
            aria-label="Hovedmenu"
            className="hidden items-center gap-8 md:flex"
          >

            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[16px] text-[#162a41] hover:underline"
              >
                {item.label}
              </Link>
            ))}

            <Suspense fallback={null}>
              <FavoritesLink />
            </Suspense>

          </nav>

          {/* Mobile navigation */}

          <details className="relative md:hidden">

            <summary
              aria-label="Åbn menu"
              className="cursor-pointer list-none"
            >
              <Menu size={30} />
            </summary>

            <nav
              aria-label="Mobilmenu"
              className="absolute right-0 z-50 mt-5 flex w-64 flex-col gap-5 border bg-white p-5 shadow-lg"
            >

              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                >
                  {item.label}
                </Link>
              ))}

              <Suspense fallback={null}>
                <FavoritesLink />
              </Suspense>

            </nav>

          </details>

        </div>

      </div>

    </header>
  );
}