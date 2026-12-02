import React from "react";
import { Novel } from "@/types/veyl";

interface CoverArtworkProps {
  novel: Novel;
  compact?: boolean;
}

export function CoverArtwork({ novel, compact = false }: CoverArtworkProps) {
  const { bgFrom, bgTo, accent, sigil } = novel.coverPalette;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden border border-bronze/35 p-4 select-none"
      style={{
        background: `linear-gradient(155deg, ${bgFrom} 0%, ${bgTo} 65%, #111116 100%)`,
      }}
    >
      {/* Subtle architectural frame */}
      <div
        className="pointer-events-none absolute inset-2 border opacity-25"
        style={{ borderColor: accent }}
      />

      {/* Top imprint tag */}
      <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-parchment-muted">
        <span>{novel.origin === "VEYL Original" ? "VEYL IMPRINT" : "EDITION"}</span>
        <span style={{ color: accent }}>✦</span>
      </div>

      {/* Geometric literary emblem */}
      <div className="relative z-10 my-auto flex items-center justify-center py-2">
        <svg
          viewBox="0 0 120 120"
          className={compact ? "h-16 w-16" : "h-24 w-24"}
          fill="none"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="44" stroke={accent} strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="60" cy="60" r="28" stroke={accent} strokeOpacity="0.5" strokeWidth="0.9" />
          {sigil === "prism" && (
            <>
              <polygon points="60,20 94,80 26,80" stroke={accent} strokeWidth="1.2" />
              <line x1="60" y1="20" x2="60" y2="96" stroke={accent} strokeOpacity="0.5" strokeWidth="0.9" />
            </>
          )}
          {sigil === "spire" && (
            <>
              <path d="M60 16 L76 62 L60 102 L44 62 Z" stroke={accent} strokeWidth="1.2" />
              <line x1="34" y1="62" x2="86" y2="62" stroke={accent} strokeOpacity="0.55" strokeWidth="0.9" />
            </>
          )}
          {sigil === "astrolabe" && (
            <>
              <ellipse cx="60" cy="60" rx="42" ry="18" stroke={accent} strokeWidth="1.1" transform="rotate(-24 60 60)" />
              <ellipse cx="60" cy="60" rx="42" ry="18" stroke={accent} strokeWidth="1.1" transform="rotate(24 60 60)" />
              <circle cx="60" cy="60" r="5" fill={accent} />
            </>
          )}
          {sigil === "monolith" && (
            <>
              <rect x="42" y="24" width="36" height="72" stroke={accent} strokeWidth="1.2" />
              <line x1="42" y1="48" x2="78" y2="48" stroke={accent} strokeOpacity="0.45" strokeWidth="0.9" />
              <line x1="42" y1="72" x2="78" y2="72" stroke={accent} strokeOpacity="0.45" strokeWidth="0.9" />
            </>
          )}
          {sigil === "lantern" && (
            <>
              <polygon points="60,22 78,42 74,88 46,88 42,42" stroke={accent} strokeWidth="1.15" />
              <circle cx="60" cy="62" r="9" stroke={accent} strokeWidth="1.1" />
            </>
          )}
          {sigil === "tide" && (
            <>
              <path d="M24 54 Q42 36 60 54 T96 54" stroke={accent} strokeWidth="1.2" />
              <path d="M24 70 Q42 52 60 70 T96 70" stroke={accent} strokeOpacity="0.6" strokeWidth="1.1" />
            </>
          )}
        </svg>
      </div>

      {/* Bottom title & author */}
      <div className="relative z-10 border-t border-bronze/25 pt-2.5">
        <p
          className={`font-serif font-semibold leading-tight text-parchment ${
            compact ? "line-clamp-2 text-sm" : "line-clamp-2 text-lg"
          }`}
        >
          {novel.title}
        </p>
        <p className="mt-1 truncate text-[11px] tracking-wide text-parchment-muted">
          {novel.authorName}
        </p>
      </div>
    </div>
  );
}
