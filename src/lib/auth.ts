import "server-only";

import { apiFetch } from "./api";

import type {
  LoginCredentials,
  LoginResponse,
  RegisterCredentials,
  RegisterResponse,
} from "../types/auth";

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