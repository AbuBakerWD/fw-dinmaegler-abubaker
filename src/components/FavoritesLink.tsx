import Link from "next/link";
import { Heart } from "lucide-react";

import { getCurrentUser } from "../lib/auth";

export default async function FavoritesLink() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  return (
    <Link
      href="/favoritter"
      className="flex items-center gap-2 text-[#162a41] hover:underline"
    >
      <Heart size={18} />
      Mine favoritter
    </Link>
  );
}