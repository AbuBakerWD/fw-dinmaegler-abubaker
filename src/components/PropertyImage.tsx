"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

interface PropertyImageProps {
  path?: string;
  alt: string;
  className?: string;
}

interface ImageContentProps {
  src: string;
  alt: string;
  className: string;
}

function ImageContent({
  src,
  alt,
  className,
}: ImageContentProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full min-h-40 w-full flex-col items-center justify-center gap-3 bg-slate-200 text-slate-500">

        <ImageOff size={48} aria-hidden="true" />

        <p className="text-sm">
          Billede ikke tilgængeligt
        </p>

      </div>
    );
  }

  return (
    <div className="relative h-full w-full">

      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        sizes="(max-width: 768px) 100vw, 50vw"
        className={className}
        onError={() => setFailed(true)}
      />

    </div>
  );
}

export default function PropertyImage({
  path,
  alt,
  className = "h-full w-full object-cover",
}: PropertyImageProps) {

  const filename = path?.replace(/^\/+/, "") ?? "";

  const baseUrl = (
    process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "/images"
  ).replace(/\/+$/, "");

  const src = filename
    ? `${baseUrl}/${filename}`
    : "";

  return (
    <ImageContent
      key={src}
      src={src}
      alt={alt}
      className={className}
    />
  );
}