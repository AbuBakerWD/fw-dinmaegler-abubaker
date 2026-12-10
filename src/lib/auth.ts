import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { apiFetch } from "./api";

import type {
  AuthUser,
  LoginCredentials,
  LoginResponse,
  RegisterCredentials,
  RegisterResponse,
} from "../types/auth";

export async function getAccessToken(): Promise<string | null> {
  const cookieStore = await cookies();

  return cookieStore.get("accessToken")?.value ?? null;
}

export async function registerUser(
  credentials: RegisterCredentials
): Promise<RegisterResponse> {
  return apiFetch<RegisterResponse>(
    "/auth/register",
    {
      method: "POST",
      body: JSON.stringify(credentials),
    }
  );
}

export async function loginUser(
  credentials: LoginCredentials
): Promise<LoginResponse> {
  return apiFetch<LoginResponse>(
    "/auth/login",
    {
      method: "POST",
      body: JSON.stringify(credentials),
    }
  );
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const token = await getAccessToken();

  if (!token) {
    return null;
  }

  const endpoint = process.env.AUTH_CURRENT_USER_PATH;

  if (!endpoint) {
    return null;
  }

  try {
    const response = await apiFetch<{
      user: AuthUser;
    }>(endpoint, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (
      !response.user ||
      typeof response.user.id !== "number" ||
      typeof response.user.name !== "string"
    ) {
      return null;
    }

    return response.user;

  } catch {
    return null;
  }
}

export async function requireAuth(): Promise<AuthUser> {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}