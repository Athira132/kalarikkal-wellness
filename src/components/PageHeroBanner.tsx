import React from "react";
import Image from "next/image";
import { GoldLeafOrnament } from "./GoldLeafOrnament";

interface PageHeroBannerProps {
  title: string;
  image: string;
  imageAlt: string;
  eyebrow?: string;
  objectPosition?: string;
}

export function PageHeroBanner({
  title,
  image,
  imageAlt,
  eyebrow,
  objectPosition = "object-center",
}: PageHeroBannerProps) {
  return (
    <section className="relative w-full h-[260px] sm:h-[360px] lg:h-[420px] flex items-end overflow-hidden bg-[#164A32]">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className={`object-cover ${objectPosition}`}
      />
      {/* Subtle readability gradient at bottom/left without excessively darkening the image */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0F3624]/80 via-[#164A32]/35 to-transparent"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12 w-full">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A46D] mb-2">
            {eyebrow}
          </p>
        )}
        <div className="flex items-center gap-3">
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold text-white leading-tight tracking-tight drop-shadow-xs">
            {title}
          </h1>
          <GoldLeafOrnament className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
        </div>
      </div>
    </section>
  );
}
