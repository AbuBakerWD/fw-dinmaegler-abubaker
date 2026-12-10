"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import {
  loginUser,
  registerUser,
} from "../lib/auth";

import type { AuthState } from "../types/auth";

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Indtast en gyldig emailadresse."),

  password: z
    .string()
    .min(1, "Indtast din adgangskode."),
});

const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Indtast dit fulde navn.")
      .max(100),

    email: z
      .string()
      .trim()
      .email("Indtast en gyldig emailadresse.")
      .max(254),

    password: z
      .string()
      .min(8, "Adgangskoden skal have mindst 8 tegn.")
      .max(128),

    confirmPassword: z.string(),
  })
  .refine(
    (data) =>
      data.password === data.confirmPassword,
    {
      message: "Adgangskoderne er ikke ens.",
      path: ["confirmPassword"],
    }
  );

export async function registerAction(
  previousState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const validated = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!validated.success) {
    return {
      success: false,
      message: "Kontrollér oplysningerne.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    await registerUser({
      name: validated.data.name,
      email: validated.data.email,
      password: validated.data.password,
    });
  } catch {
    return {
      success: false,
      message:
        "Brugeren kunne ikke oprettes. Emailen er muligvis allerede registreret.",
    };
  }

  redirect("/login?registered=1");
}

export async function loginAction(
  previousState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const validated = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validated.success) {
    return {
      success: false,
      message: "Kontrollér dine loginoplysninger.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const response = await loginUser(
      validated.data
    );

    const { accessToken, validUntil } =
      response.user;

    if (
      !accessToken ||
      !Number.isFinite(validUntil) ||
      validUntil <= Date.now()
    ) {
      return {
        success: false,
        message: "Login kunne ikke gennemføres.",
      };
    }

    const cookieStore = await cookies();

    cookieStore.set(
      "accessToken",
      accessToken,
      {
        httpOnly: true,
        secure:
          process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        expires: new Date(validUntil),
      }
    );

  } catch {
    return {
      success: false,
      message:
        "Login mislykkedes. Kontrollér email og adgangskode.",
    };
  }

  redirect("/");
}

export async function logoutAction() {
  const cookieStore = await cookies();

  cookieStore.delete("accessToken");

  redirect("/login");
}