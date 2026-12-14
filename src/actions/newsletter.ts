"use server";

import { z } from "zod";

import {
  createSubscriber,
  deleteSubscriber,
} from "../lib/subscribers";

import type {
  NewsletterState,
} from "../types/newsletter";

const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Indtast en gyldig emailadresse."),
});

export async function newsletterAction(
  previousState: NewsletterState,
  formData: FormData
): Promise<NewsletterState> {
  const validated = newsletterSchema.safeParse({
    email: formData.get("email"),
  });

  if (!validated.success) {
    return {
      success: false,
      message: "",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  const intent = formData.get("intent");

  if (intent !== "subscribe" && intent !== "unsubscribe") {
    return {
      success: false,
      message: "Ugyldig handling.",
    };
  }

  try {
    if (intent === "unsubscribe") {
      await deleteSubscriber(validated.data);

      return {
        success: true,
        message:
          "Du er nu afmeldt vores nyhedsbrev.",
      };
    }

    await createSubscriber(validated.data);

    return {
      success: true,
      message:
        "Tak! Du er nu tilmeldt vores nyhedsbrev.",
    };
  } catch (error) {
    console.error("Newsletter error:", error);

    return {
      success: false,
      message:
        intent === "unsubscribe"
          ? "Afmeldingen mislykkedes. Prøv igen senere."
          : "Tilmeldingen mislykkedes. Du er muligvis allerede tilmeldt.",
    };
  }
}