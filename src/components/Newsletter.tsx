"use client";

import { useActionState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";

import { newsletterAction } from "../actions/newsletter";

import type {
  NewsletterState,
} from "../types/newsletter";

const initialState: NewsletterState = {
  success: false,
  message: "",
};

export default function Newsletter() {
  const [state, formAction, pending] = useActionState(
    newsletterAction,
    initialState
  );

  return (
    <section className="bg-[#17283e] py-16 text-white">

      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 md:grid-cols-2">

        <div>
          <h2 className="text-2xl font-bold leading-relaxed md:text-3xl">
            Tilmeld dig vores nyhedsbrev
            og hold dig opdateret
          </h2>

          <p className="mt-3 text-sm text-slate-200">
            Få besked om nye boliger og spændende
            nyheder fra Din Mægler.
          </p>
        </div>

        <form action={formAction} noValidate>

          <label
            htmlFor="newsletter-email"
            className="sr-only"
          >
            Emailadresse
          </label>

          <div className="flex bg-white">

            <input
              id="newsletter-email"
              type="email"
              name="email"
              placeholder="Indtast din emailadresse"
              autoComplete="email"
              required
              disabled={pending}
              aria-invalid={Boolean(state.errors?.email)}
              aria-describedby={
                state.errors?.email
                  ? "newsletter-error"
                  : undefined
              }
              className="min-w-0 flex-1 px-5 py-5 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-400"
            />

            <button
              type="submit"
              name="intent"
              value="subscribe"
              disabled={pending}
              aria-label="Tilmeld nyhedsbrev"
              className="flex items-center justify-center px-6 text-[#17283e] transition hover:bg-slate-100 disabled:opacity-50"
            >
              {pending ? (
                <LoaderCircle
                  size={22}
                  className="animate-spin"
                />
              ) : (
                <ArrowRight size={24} />
              )}
            </button>

          </div>

          {state.errors?.email && (
            <p
              id="newsletter-error"
              role="alert"
              className="mt-3 text-sm text-red-300"
            >
              {state.errors.email[0]}
            </p>
          )}

          {state.message && (
            <p
              role="status"
              aria-live="polite"
              className={`mt-3 text-sm ${
                state.success
                  ? "text-green-300"
                  : "text-red-300"
              }`}
            >
              {state.message}
            </p>
          )}

          <button
            type="submit"
            name="intent"
            value="unsubscribe"
            disabled={pending}
            className="mt-4 text-sm text-slate-300 underline transition hover:text-white disabled:opacity-50"
          >
            Afmeld nyhedsbrev
          </button>

        </form>

      </div>

    </section>
  );
}