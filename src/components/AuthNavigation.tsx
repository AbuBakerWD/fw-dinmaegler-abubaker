import Link from "next/link";
import { UserRound } from "lucide-react";

import { getCurrentUser } from "../lib/auth";
import LogoutButton from "./LogoutButton";

export default async function AuthNavigation() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <Link
        href="/login"
        className="flex items-center gap-2 text-sm hover:underline"
      >
        <UserRound size={18} />
        Log ind
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-5">

      <span className="hidden items-center gap-2 text-sm sm:flex">
        <UserRound size={18} />
        {user.name}
      </span>

      <LogoutButton />

    </div>
  );
}