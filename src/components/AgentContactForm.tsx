"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { z } from "zod";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Indtast dit navn.")
    .max(100),

  email: z
    .string()
    .trim()
    .email("Indtast en gyldig emailadresse.")
    .max(254),

  subject: z
    .string()
    .trim()
    .min(2, "Indtast et emne.")
    .max(150),

  message: z
    .string()
    .trim()
    .min(10, "Beskeden skal indeholde mindst 10 tegn.")
    .max(3000),
});

interface AgentContactFormProps {
  agentName: string;
  agentEmail: string;
}

export default function AgentContactForm({
  agentName,
  agentEmail,
}: AgentContactFormProps) {
  const [errors, setErrors] = useState<
    Record<string, string>
  >({});

  const [success, setSuccess] = useState(false);

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setSuccess(false);
    setErrors({});

    const formData = new FormData(
      event.currentTarget
    );

    const result = contactSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    });

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};

      result.error.issues.forEach((issue) => {
        fieldErrors[String(issue.path[0])] =
          issue.message;
      });

      setErrors(fieldErrors);
      return;
    }

    console.log("Agent contact message:", {
      ...result.data,
      recipient: agentEmail,
    });

    setSuccess(true);

    event.currentTarget.reset();
  }

  return (
    <section className="mt-12 border border-gray-200 p-6 md:p-8">

      <h2 className="mb-6 text-2xl font-bold">
        Kontakt {agentName}
      </h2>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
      >

        <div className="grid gap-5 md:grid-cols-2">

          <div>

            <label
              htmlFor="name"
              className="mb-2 block font-medium"
            >
              Dit navn
            </label>

            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              placeholder="Indtast dit navn"
              className="w-full border border-gray-300 p-3"
            />

            {errors.name && (
              <p id="name-error" className="mt-1 text-sm text-red-600">
                {errors.name}
              </p>
            )}

          </div>

          <div>

            <label
              htmlFor="email"
              className="mb-2 block font-medium"
            >
              Din email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              placeholder="Indtast din email"
              className="w-full border border-gray-300 p-3"
            />

            {errors.email && (
              <p id="email-error" className="mt-1 text-sm text-red-600">
                {errors.email}
              </p>
            )}

          </div>

        </div>

        <div>

          <label
            htmlFor="subject"
            className="mb-2 block font-medium"
          >
            Emne
          </label>

          <input
            id="subject"
            name="subject"
            type="text"
            required
            maxLength={150}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "subject-error" : undefined}
            placeholder="Indtast emne"
            className="w-full border border-gray-300 p-3"
          />

          {errors.subject && (
            <p id="subject-error" className="mt-1 text-sm text-red-600">
              {errors.subject}
            </p>
          )}

        </div>

        <div>

          <label
            htmlFor="message"
            className="mb-2 block font-medium"
          >
            Besked
          </label>

          <textarea
            id="message"
            name="message"
            rows={6}
            required
            maxLength={3000}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            placeholder="Skriv din besked her..."
            className="w-full border border-gray-300 p-3"
          />

          {errors.message && (
            <p id="message-error" className="mt-1 text-sm text-red-600">
              {errors.message}
            </p>
          )}

        </div>

        <button
          type="submit"
          className="bg-[#162a41] px-7 py-3 text-white hover:bg-[#263f59]"
        >
          Send besked
        </button>

        {success && (
          <p
            role="status"
            className="bg-green-100 p-4 text-green-700"
          >
            Beskeden er valideret og registreret i konsollen.
            Dette er en demoformular.
          </p>
        )}

      </form>

    </section>
  );
}