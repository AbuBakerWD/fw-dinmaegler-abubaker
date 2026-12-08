import Link from "next/link";
import { House } from "lucide-react";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="Din Mægler forside"
      className="inline-flex items-center gap-2 text-[#162a41]"
    >
      <House size={36} strokeWidth={1.5} />

      <span className="text-3xl font-bold tracking-tight">
        Din<span className="font-normal">Mægler</span>
      </span>
    </Link>
  );
}