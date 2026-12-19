import React from "react";

export function GoldLeafOrnament({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left smaller leaf */}
      <path
        d="M15.5 22C10.5 21.2 6.2 17.4 5.2 12.2C10.2 11.4 14.8 14.8 15.8 20.2C15.9 20.8 15.8 21.4 15.5 22Z"
        stroke="#C5A46D"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#C5A46D"
        fillOpacity="0.14"
      />
      <path
        d="M7.5 14.2C10.6 15.8 13.2 18.2 15.4 21.6"
        stroke="#C5A46D"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Right larger leaf */}
      <path
        d="M16.5 22.5C17.2 15.2 22.5 9.2 29.8 7.5C30.4 14.8 25.4 21.2 18.2 22.6C17.6 22.7 17 22.7 16.5 22.5Z"
        stroke="#C5A46D"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#C5A46D"
        fillOpacity="0.18"
      />
      <path
        d="M17.2 22C20.8 17.6 24.4 13.6 28.2 9.6"
        stroke="#C5A46D"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  withLeaves?: boolean;
  light?: boolean;
  as?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  withLeaves = true,
  light = false,
  as = "h2",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const HeadingTag = as;

  return (
    <div className={isCenter ? "text-center max-w-2xl mx-auto" : "text-left max-w-2xl"}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.2em] mb-3 ${
            light ? "text-[#C5A46D]" : "text-[#C5A46D]"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <div
        className={`flex items-center gap-3 ${
          isCenter ? "justify-center" : "justify-start"
        }`}
      >
        <HeadingTag
          className={`font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-tight tracking-tight ${
            light ? "text-white" : "text-[#164A32]"
          }`}
        >
          {title}
        </HeadingTag>
        {withLeaves && <GoldLeafOrnament className="w-7 h-7 shrink-0" />}
      </div>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            light ? "text-white/85" : "text-[#4A5A50]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
