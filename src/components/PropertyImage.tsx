"use client";

import { useState } from "react";
import { ImageOff } from "lucide-react";

interface PropertyImageProps {
  path?: string;
  alt: string;
  className?: string;
}

export default function PropertyImage({
  path,
  alt,
  className = "h-full w-full object-cover",
}: PropertyImageProps) {
  const [failed, setFailed] = useState(false);

  const imageUrl = path
    ? `/images/${path.replace(/^\/+/, "")}`
    : "";

  if (!imageUrl || failed) {
    return (
      <div className="flex h-full min-h-40 w-full flex-col items-center justify-center gap-3 bg-slate-200 text-slate-500">
        <ImageOff size={48} />

        <p>Billede ikke tilgængeligt</p>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imageUrl}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}