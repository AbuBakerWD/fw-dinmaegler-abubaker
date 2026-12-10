"use client";

import { useActionState } from "react";
import Link from "next/link";

import { registerAction } from "../actions/auth";
import type { AuthState } from "../types/auth";

const initialState: AuthState = {
  success: false,
  message: "",
};

const fields = [
  {
    name: "name",
    label: "Fulde navn",
    type: "text",
    placeholder: "Indtast dit fulde navn",
    autoComplete: "name",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "Indtast din email",
    autoComplete: "email",
  },
  {
    name: "password",
    label: "Adgangskode",
    type: "password",
    placeholder: "Indtast din adgangskode",
    autoComplete: "new-password",
  },
  {
    name: "confirmPassword",
    label: "Gentag adgangskode",
    type: "password",
    placeholder: "Gentag din adgangskode",
    autoComplete: "new-password",
  },
] as const;

export default function RegisterForm() {
  const [state, formAction, pending] =
    useActionState(registerAction, initialState);

  return (
    <div className="mx-auto max-w-xl border border-gray-200 bg-white p-8 md:p-12">

      <h2 className="mb-8 text-center text-3xl font-bold text-[#162a41]">
        Opret bruger hos Din Mægler
      </h2>

      <form
        action={formAction}
        noValidate
        className="space-y-6"
      >

        {fields.map((field) => (
          <div key={field.name}>

            <label
              htmlFor={field.name}
              className="mb-2 block font-medium"
            >
              {field.label}
            </label>

            <input
              id={field.name}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              placeholder={field.placeholder}
              aria-invalid={Boolean(
                state.errors?.[field.name]
              )}
              className="w-full border border-gray-300 p-4"
            />

            {state.errors?.[field.name] && (
              <p className="mt-2 text-sm text-red-600">
                {state.errors[field.name]?.[0]}
              </p>
            )}

          </div>
        ))}

        {state.message && (
          <p
            role="alert"
            className="bg-red-100 p-4 text-sm text-red-700"
          >
            {state.message}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="w-full bg-[#162a41] p-4 font-medium text-white hover:bg-[#263f59] disabled:opacity-50"
        >
          {pending
            ? "Opretter bruger..."
            : "Opret bruger"}
        </button>

      </form>

      <p className="mt-8 text-center text-gray-600">
        Har du allerede en konto?{" "}

        <Link
          href="/login"
          className="font-bold text-[#162a41] underline"
        >
          Log ind
        </Link>
      </p>

    </div>
  );
}