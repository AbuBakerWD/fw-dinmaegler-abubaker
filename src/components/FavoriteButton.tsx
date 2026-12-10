"use client";

import {
  useEffect,
  useState,
  useTransition,
} from "react";

import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";

import {
  getFavoriteStatusAction,
  toggleFavoriteAction,
} from "../actions/favorites";

interface FavoriteButtonProps {
  homeId: string;
}

export default function FavoriteButton({
  homeId,
}: FavoriteButtonProps) {
  const router = useRouter();

  const [isFavorite, setIsFavorite] =
    useState(false);

  const [authenticated, setAuthenticated] =
    useState(false);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [pending, startTransition] =
    useTransition();

  useEffect(() => {
    let active = true;

    async function loadStatus() {
      try {
        const status =
          await getFavoriteStatusAction(homeId);

        if (active) {
          setAuthenticated(status.authenticated);
          setIsFavorite(status.isFavorite);
        }
      } catch {
        if (active) {
          setError("Favoritstatus kunne ikke hentes.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadStatus();

    return () => {
      active = false;
    };
  }, [homeId]);

  function handleToggle() {
    if (!authenticated) {
      router.push("/login");
      return;
    }

    setError("");

    startTransition(async () => {
      try {
        const result =
          await toggleFavoriteAction(homeId);

        if (!result.success) {
          setError(result.message);
          return;
        }

        const status =
          await getFavoriteStatusAction(homeId);

        setIsFavorite(status.isFavorite);
        setAuthenticated(status.authenticated);

        router.refresh();
      } catch {
        setError("Der opstod en fejl.");
      }
    });
  }

  return (
    <div className="relative">

      <button
        type="button"
        onClick={handleToggle}
        disabled={pending || loading}
        aria-pressed={isFavorite}
        aria-label={
          isFavorite
            ? "Fjern fra favoritter"
            : "Tilføj til favoritter"
        }
        title={
          isFavorite
            ? "Fjern fra favoritter"
            : "Tilføj til favoritter"
        }
        className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110 disabled:opacity-50"
      >

        <Heart
          size={24}
          fill={isFavorite ? "#dc2626" : "none"}
          className={
            isFavorite
              ? "text-red-600"
              : "text-[#162a41]"
          }
        />

      </button>

      {error && (
        <p
          role="alert"
          className="absolute right-0 top-full z-20 mt-2 w-52 rounded bg-red-100 p-3 text-xs text-red-700 shadow"
        >
          {error}
        </p>
      )}

    </div>
  );
}