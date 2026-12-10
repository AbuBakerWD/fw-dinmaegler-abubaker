import "server-only";

import { apiFetch } from "./api";
import { getAccessToken } from "./auth";

import type { Home } from "../types/home";

async function getAuthorizationHeaders() {
  const token = await getAccessToken();

  if (!token) {
    throw new Error("Du skal være logget ind.");
  }

  return {
    Authorization: `Bearer ${token}`,
  };
}

function isHome(value: unknown): value is Home {
  if (!value || typeof value !== "object") {
    return false;
  }

  const home = value as Partial<Home>;

  return (
    typeof home.id === "string" &&
    typeof home.slug === "string" &&
    typeof home.address1 === "string" &&
    typeof home.price === "number"
  );
}

function parseFavorites(response: unknown): Home[] {
  let items: unknown = response;

  if (
    response &&
    typeof response === "object" &&
    "data" in response
  ) {
    items = response.data;
  } else if (
    response &&
    typeof response === "object" &&
    "favorites" in response
  ) {
    items = response.favorites;
  }

  if (!Array.isArray(items)) {
    throw new Error("Ugyldigt svar fra favorit-API.");
  }

  return items.map((item) => {
    const home =
      item &&
      typeof item === "object" &&
      "home" in item
        ? item.home
        : item;

    if (!isHome(home)) {
      throw new Error("Ukendt favoritformat.");
    }

    return home;
  });
}

export async function getFavorites(): Promise<Home[]> {
  const headers = await getAuthorizationHeaders();

  const response = await apiFetch<unknown>(
    "/favorites",
    {
      method: "GET",
      headers,
      cache: "no-store",
    }
  );

  return parseFavorites(response);
}

export async function addFavorite(
  homeId: string
): Promise<void> {
  const headers = await getAuthorizationHeaders();

  await apiFetch<unknown>(
    `/favorites/add/${encodeURIComponent(homeId)}`,
    {
      method: "POST",
      headers,
      cache: "no-store",
    }
  );
}

export async function removeFavorite(
  homeId: string
): Promise<void> {
  const headers = await getAuthorizationHeaders();

  await apiFetch<unknown>(
    `/favorites/remove/${encodeURIComponent(homeId)}`,
    {
      method: "DELETE",
      headers,
      cache: "no-store",
    }
  );
}