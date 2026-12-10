"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { getAccessToken } from "../lib/auth";

import {
  getFavorites,
  addFavorite,
  removeFavorite,
} from "../lib/favorites";

import type {
  FavoriteState,
  FavoriteStatus,
} from "../types/favorite";

export async function getFavoriteStatusAction(
  homeId: string
): Promise<FavoriteStatus> {
  const token = await getAccessToken();

  if (!token) {
    return {
      authenticated: false,
      isFavorite: false,
    };
  }

  const favorites = await getFavorites();

  return {
    authenticated: true,
    isFavorite: favorites.some(
      (home) => home.id === homeId
    ),
  };
}

export async function toggleFavoriteAction(
  homeId: string
): Promise<FavoriteState> {
  const validated = z.string().uuid().safeParse(homeId);

  if (!validated.success) {
    return {
      success: false,
      message: "Ugyldigt bolig-ID.",
    };
  }

  const token = await getAccessToken();

  if (!token) {
    return {
      success: false,
      message: "Du skal være logget ind.",
    };
  }

  try {
    const favorites = await getFavorites();

    const isFavorite = favorites.some(
      (home) => home.id === homeId
    );

    if (isFavorite) {
      await removeFavorite(homeId);
    } else {
      await addFavorite(homeId);
    }
  } catch {
    return {
      success: false,
      message: "Favoritten kunne ikke opdateres.",
    };
  }

  revalidatePath("/favoritter");
  revalidatePath("/boliger");
  revalidatePath("/boliger/[slug]", "page");
  revalidatePath("/");

  return {
    success: true,
    message: "Favoritten er opdateret.",
  };
}