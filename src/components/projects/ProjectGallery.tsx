"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import Lightbox from "./Lightbox";
import FadeImage from "./FadeImage";

interface ProjectGalleryProps {
  images: string[];
  title: string;
}

export default function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const t = useTranslations("ProjectDetail");
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  if (images.length === 0) return null;

  return (
    <div className="mb-12">
      <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-term-fg-muted">
        {t("screenshots")}
      </div>

      {/* Main image */}
      <button
        onClick={() => setOpen(true)}
        aria-label={`Open ${title} screenshot`}
        className="relative w-full aspect-video rounded-lg overflow-hidden border border-term-border bg-term-bg-inset cursor-pointer block group"
      >
        <FadeImage
          key={images[active]}
          src={images[active]}
          alt={`${title} — ${active + 1}`}
          sizes="(max-width: 1280px) 100vw, 1216px"
          priority
        />
      </button>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={img}
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              className={cn(
                "relative shrink-0 w-[112px] aspect-video rounded overflow-hidden border bg-term-bg-inset cursor-pointer transition-colors motion-reduce:transition-none",
                i === active
                  ? "border-term-accent"
                  : "border-term-border hover:border-term-fg-muted"
              )}
            >
              <Image
                src={img}
                alt={`${title} thumbnail ${i + 1}`}
                fill
                sizes="112px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {open && (
        <Lightbox
          images={images}
          index={active}
          alt={title}
          onClose={() => setOpen(false)}
          onIndexChange={setActive}
        />
      )}
    </div>
  );
}
