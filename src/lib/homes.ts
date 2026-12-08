import { apiFetch } from "./api";

import type {
  Home,
  HomesResponse,
  HomesCountResponse,
} from "../types/home";

export async function getHomes(
  limit?: number
): Promise<Home[]> {
  const endpoint = limit
    ? `/homes?limit=${limit}`
    : "/homes";

  const response =
    await apiFetch<HomesResponse>(endpoint);

  return response.data;
}

export async function getHomesCount(): Promise<number> {
  const response =
    await apiFetch<HomesCountResponse>("/homes/count");

  return response.data.count;
}