"use client";

import React from "react";
import Link from "next/link";
import { Bookmark, BookOpen, Compass } from "lucide-react";
import { Novel } from "@/types/veyl";
import { CoverArtwork } from "./CoverArtwork";
import { useVeyl } from "@/context/VeylContext";

interface NovelCardProps {
  novel: Novel;
  rankLabel?: string;
}

export function NovelCard({ novel, rankLabel }: NovelCardProps) {
  const { state, toggleSavedNovel } = useVeyl();
  const isSaved = state.savedSlugs.includes(novel.slug);
  const progress = state.history[novel.slug];

  return (
    <article className="group flex flex-col justify-between border border-ink-border bg-ink-elevated/80 p-4 transition-colors duration-300 hover:border-bronze/60">
      <div>
        <div className="relative aspect-[3/4] w-full overflow-hidden">
          <Link href={`/novel/${novel.slug}`} className="block h-full w-full">
            <CoverArtwork novel={novel} />
          </Link>

          {rankLabel && (
            <span className="absolute left-3 top-3 z-20 border border-bronze/50 bg-ink/90 px-2 py-0.5 font-serif text-xs tracking-widest text-parchment">
              {rankLabel}
            </span>
          )}

          <button
            type="button"
            onClick={() => toggleSavedNovel(novel.slug)}
            aria-label={isSaved ? `Remove ${novel.title} from library` : `Save ${novel.title} to library`}
            className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center border border-bronze/40 bg-ink/85 text-parchment-muted transition hover:border-bronze-light hover:text-parchment"
          >
            <Bookmark className={`h-3.5 w-3.5 ${isSaved ? "fill-bronze-light text-bronze-light" : ""}`} />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-parchment-dim">
          <span className="text-bronze-light">{novel.genre}</span>
          <span>·</span>
          <span>{novel.atmosphere}</span>
          <span>·</span>
          <span>{novel.status}</span>
        </div>

        <Link href={`/novel/${novel.slug}`} className="mt-2 block">
          <h3 className="font-serif text-xl font-semibold leading-snug text-parchment transition-colors group-hover:text-bronze-light">
            {novel.title}
          </h3>
        </Link>

        <Link
          href={`/author/${novel.authorUsername}`}
          className="mt-1 inline-block text-xs text-parchment-muted hover:text-parchment"
        >
          by {novel.authorName}
        </Link>

        <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-parchment-muted">
          {novel.synopsis}
        </p>
      </div>

      <div className="mt-5 border-t border-ink-border pt-3.5">
        {progress ? (
          <div className="mb-3">
            <div className="mb-1 flex justify-between text-[11px] text-parchment-dim">
              <span>Ch. {progress.chapter} in progress</span>
              <span>{progress.progressPct}%</span>
            </div>
            <div className="h-1 w-full bg-ink-surface">
              <div
                className="h-full bg-bronze-light"
                style={{ width: `${progress.progressPct}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="mb-3 flex items-center justify-between text-[11px] text-parchment-dim">
            <span>{novel.totalChapters} Chapters · ~{novel.estimatedHours}h</span>
            <span>{novel.readsCount} reads</span>
          </div>
        )}

        <div className="flex items-center justify-between gap-2">
          <Link
            href={`/read/${novel.slug}/1`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 border border-bronze/60 bg-plum/30 px-3 py-2 text-xs font-medium text-parchment transition hover:border-bronze-light hover:bg-plum/50"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>{progress ? "Continue" : "Read Ch. 1"}</span>
          </Link>

          <Link
            href={`/novel/${novel.slug}`}
            className="inline-flex items-center justify-center gap-1 border border-ink-border px-3 py-2 text-xs text-parchment-muted transition hover:border-bronze/50 hover:text-parchment"
          >
            <Compass className="h-3.5 w-3.5" />
            <span>Dossier</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
