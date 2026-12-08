import Link from "next/link";
import {
  Mail,
  Phone,
  UserRound,
  Menu,
} from "lucide-react";

import Logo from "./Logo";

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

          <Link
            href="/login"
            className="flex items-center gap-2 text-sm hover:underline"
          >
            <UserRound size={18} />
            Log ind
          </Link>

        </div>
      </div>

      {/* Main navigation */}

      <div className="border-b border-gray-200">

        <div className="mx-auto flex min-h-24 max-w-6xl items-center justify-between px-5">

          <Logo />

          {/* Desktop navigation */}

          <nav
            aria-label="Hovedmenu"
            className="hidden items-center gap-10 md:flex"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[16px] text-[#162a41] transition hover:underline"
              >
                {item.label}
              </Link>
            ))}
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
              className="absolute right-0 z-50 mt-5 flex w-56 flex-col gap-5 border bg-white p-5 shadow-lg"
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                >
                  {item.label}
                </Link>
              ))}

              <Link href="/login">
                Log ind
              </Link>

            </nav>

          </details>

        </div>
      </div>

    </header>
  );
}