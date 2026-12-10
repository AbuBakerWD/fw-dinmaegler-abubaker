"use client";

import { useActionState } from "react";
import Link from "next/link";

import { loginAction } from "../actions/auth";
import type { AuthState } from "../types/auth";

const initialState: AuthState = {
  success: false,
  message: "",
};

export default function LoginForm() {
  const [state, formAction, pending] =
    useActionState(loginAction, initialState);

  return (
    <div className="mx-auto max-w-xl border border-gray-200 bg-white p-8 md:p-12">

      <h2 className="mb-8 text-center text-3xl font-bold text-[#162a41]">
        Log ind på din konto
      </h2>

      <form
        action={formAction}
        noValidate
        className="space-y-6"
      >

        <div>
          <label
            htmlFor="email"
            className="mb-2 block font-medium"
          >
            Email
          </label>

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Indtast din email"
            aria-invalid={Boolean(state.errors?.email)}
            className="w-full border border-gray-300 p-4"
          />

          {state.errors?.email && (
            <p className="mt-2 text-sm text-red-600">
              {state.errors.email[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-2 block font-medium"
          >
            Adgangskode
          </label>

          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Indtast din adgangskode"
            aria-invalid={Boolean(state.errors?.password)}
            className="w-full border border-gray-300 p-4"
          />

          {state.errors?.password && (
            <p className="mt-2 text-sm text-red-600">
              {state.errors.password[0]}
            </p>
          )}
        </div>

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
          {pending ? "Logger ind..." : "Log ind"}
        </button>

      </form>

      <div className="mt-8 text-center">

        <p className="mb-5 text-gray-600">
          Log ind med
        </p>

        <div className="grid gap-3 sm:grid-cols-3">

          <button
            type="button"
            disabled
            className="bg-[#db4437] p-3 text-white opacity-80"
          >
            Google
          </button>

          <button
            type="button"
            disabled
            className="bg-[#4267b2] p-3 text-white opacity-80"
          >
            Facebook
          </button>

          <button
            type="button"
            disabled
            className="bg-[#1da1f2] p-3 text-white opacity-80"
          >
            Twitter
          </button>

        </div>

        <p className="mt-2 text-xs text-gray-500">
          Social login er ikke tilgængeligt i demoen.
        </p>

      </div>

      <p className="mt-8 text-center text-gray-600">
        Har du ikke en konto?{" "}

        <Link
          href="/register"
          className="font-bold text-[#162a41] underline"
        >
          Opret bruger
        </Link>
      </p>

    </div>
  );
}