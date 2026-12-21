import React from "react";

interface WovenBorderProps {
  className?: string;
  subtle?: boolean;
}

export function WovenBorder({ className = "", subtle = false }: WovenBorderProps) {
  return (
    <div
      className={`w-full overflow-hidden select-none ${
        subtle ? "opacity-55" : "opacity-90"
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        className="w-full h-3.5"
        preserveAspectRatio="none"
        viewBox="0 0 1200 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="bogolan-strip"
            x="0"
            y="0"
            width="96"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            {/* Top & bottom thin warp threads */}
            <line x1="0" y1="1.5" x2="96" y2="1.5" stroke="#1D1916" strokeWidth="0.8" strokeOpacity="0.35" />
            <line x1="0" y1="14.5" x2="96" y2="14.5" stroke="#1D1916" strokeWidth="0.8" strokeOpacity="0.35" />

            {/* Terracotta triangle motif */}
            <polygon points="4,12 12,4 20,12" fill="#B84A27" />
            {/* Indigo woven vertical bars */}
            <rect x="26" y="4" width="3" height="8" fill="#1E3448" />
            <rect x="32" y="4" width="3" height="8" fill="#1E3448" />
            {/* Shea Ochre diamond */}
            <polygon points="48,3.5 54,8 48,12.5 42,8" fill="#C88A2E" />
            {/* Charcoal resist dashes */}
            <line x1="60" y1="5.5" x2="70" y2="5.5" stroke="#1D1916" strokeWidth="1.6" />
            <line x1="60" y1="10.5" x2="70" y2="10.5" stroke="#1D1916" strokeWidth="1.6" />
            {/* Savanna green chevron */}
            <path d="M76 11.5L83 4.5L90 11.5" stroke="#4E614B" strokeWidth="1.75" strokeLinecap="square" />
          </pattern>
        </defs>
        <rect width="1200" height="16" fill="url(#bogolan-strip)" />
      </svg>
    </div>
  );
}
