import React from "react";

interface KosaLogoProps {
  variant?: "full" | "mark" | "seal";
  theme?: "light" | "dark" | "terracotta";
  className?: string;
}

export function KosaLogo({
  variant = "full",
  theme = "light",
  className = "",
}: KosaLogoProps) {
  const ink =
    theme === "dark"
      ? "#F5EFE4"
      : theme === "terracotta"
      ? "#F5EFE4"
      : "#1D1916";
  const accentClay = theme === "terracotta" ? "#F5EFE4" : "#B84A27";
  const accentIndigo = theme === "dark" ? "#C88A2E" : "#1E3448";
  const accentOchre = "#C88A2E";

  const emblem = (
    <svg
      width="42"
      height="42"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Outer Adinkra-inspired loom diamond frame */}
      <path
        d="M24 3L45 24L24 45L3 24L24 3Z"
        stroke={accentIndigo}
        strokeWidth="1.75"
      />
      {/* Inner woven thread diamond */}
      <path
        d="M24 10L38 24L24 38L10 24L24 10Z"
        stroke={accentClay}
        strokeWidth="1.5"
      />
      {/* Weaver's horizontal shuttle eye */}
      <path
        d="M9 24C14.5 18.2 33.5 18.2 39 24C33.5 29.8 14.5 29.8 9 24Z"
        stroke={ink}
        strokeWidth="1.6"
      />
      {/* Warp & weft core cross */}
      <line x1="24" y1="14" x2="24" y2="34" stroke={accentOchre} strokeWidth="1.5" />
      <circle cx="24" cy="24" r="3.2" fill={accentClay} />
      {/* Hand-stamped corner dots */}
      <circle cx="24" cy="6.5" r="1.1" fill={accentOchre} />
      <circle cx="24" cy="41.5" r="1.1" fill={accentOchre} />
      <circle cx="6.5" cy="24" r="1.1" fill={accentOchre} />
      <circle cx="41.5" cy="24" r="1.1" fill={accentOchre} />
    </svg>
  );

  if (variant === "mark") {
    return <span className={`inline-flex items-center ${className}`}>{emblem}</span>;
  }

  if (variant === "seal") {
    return (
      <div
        className={`inline-flex flex-col items-center gap-1.5 text-center ${className}`}
      >
        {emblem}
        <span
          className="font-serif text-sm tracking-[0.26em] font-semibold uppercase"
          style={{ color: ink }}
        >
          KOSA-ART
        </span>
        <span
          className="font-mono text-[9px] tracking-[0.22em] uppercase opacity-75"
          style={{ color: ink }}
        >
          Atelier · Handloom
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {emblem}
      <div className="flex flex-col leading-none">
        <span
          className="font-serif text-[21px] font-semibold tracking-[0.16em] uppercase"
          style={{ color: ink }}
        >
          Kosa-Art
        </span>
        <span
          className="font-mono text-[9.5px] tracking-[0.24em] uppercase mt-1 opacity-75"
          style={{ color: ink }}
        >
          Handwoven Atelier
        </span>
      </div>
    </div>
  );
}
