"use client";

import { useFormStatus } from "react-dom";
import { LogOut } from "lucide-react";

import { logoutAction } from "../actions/auth";

function LogoutSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex items-center gap-2 text-sm hover:underline disabled:opacity-50"
    >
      <LogOut size={18} />

      {pending ? "Logger ud..." : "Log ud"}

    </button>
  );
}

export default function LogoutButton() {
  return (
    <form action={logoutAction}>
      <LogoutSubmitButton />
    </form>
  );
}