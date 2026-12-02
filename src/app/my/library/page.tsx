"use client";

import React from "react";
import Link from "next/link";
import { Bookmark, BookOpen, Trash2 } from "lucide-react";
import { useVeyl } from "@/context/VeylContext";
import { NovelCard } from "@/components/NovelCard";

export default function MyLibraryPage() {
  const { novels, state, removeBookmark } = useVeyl();
  const savedNovels = novels.filter((n) => state.savedSlugs.includes(n.slug));
  const historyEntries = Object.entries(state.history)
    .map(([slug, meta]) => ({
      novel: novels.find((n) => n.slug === slug),
      meta,
    }))
    .filter((item) => Boolean(item.novel));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-ink-border pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-bronze-light">
            Personal Reading Archive
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            My VEYL Library
          </h1>
          <p className="mt-2 text-xs text-parchment-muted">
            Signed in as <strong className="text-parchment">{state.userName}</strong> (
            {state.userHandle}) · Saved novels, chapter progress, and bookmarked passages persist in
            your browser.
          </p>
        </div>

        <Link
          href="/login"
          className="border border-bronze/60 bg-plum/35 px-4 py-2 text-xs text-parchment hover:border-bronze-light"
        >
          {state.signedIn ? "Account & Preferences" : "Sign In or Create Account"}
        </Link>
      </div>

      {/* Reading History */}
      <section className="mt-10">
        <h2 className="font-serif text-2xl font-semibold text-parchment">
          Continue Reading & History
        </h2>
        {historyEntries.length === 0 ? (
          <p className="mt-3 text-xs text-parchment-muted">
            No chapters opened yet. Pick any novel in Discover to begin.
          </p>
        ) : (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {historyEntries.map(({ novel, meta }) =>
              novel ? (
                <div
                  key={novel.slug}
                  className="flex items-center justify-between gap-4 border border-ink-border bg-ink-elevated/70 p-4"
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-bronze-light">
                      Chapter {meta.chapter} · {meta.progressPct}% · {meta.updatedAt}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-parchment">
                      {novel.title}
                    </h3>
                    <p className="text-xs text-parchment-muted">by {novel.authorName}</p>
                  </div>
                  <Link
                    href={`/read/${novel.slug}/${meta.chapter}`}
                    className="inline-flex items-center gap-1.5 border border-bronze/60 bg-plum/40 px-3.5 py-2 text-xs text-parchment hover:border-bronze-light"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Resume</span>
                  </Link>
                </div>
              ) : null
            )}
          </div>
        )}
      </section>

      {/* Saved Novels */}
      <section className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-parchment">
          Saved Novels ({savedNovels.length})
        </h2>
        {savedNovels.length === 0 ? (
          <div className="mt-4 border border-ink-border bg-ink-elevated/60 p-6 text-xs text-parchment-muted">
            Your saved shelf is empty. Click the bookmark icon on any novel card to store it here.
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedNovels.map((novel) => (
              <NovelCard key={novel.slug} novel={novel} />
            ))}
          </div>
        )}
      </section>

      {/* Saved Passages */}
      <section className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-parchment">
          Bookmarked Passages ({state.bookmarks.length})
        </h2>
        <div className="mt-4 space-y-4">
          {state.bookmarks.map((bm) => (
            <div
              key={bm.id}
              className="border border-ink-border bg-ink-elevated/70 p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-bronze-light">
                    <Bookmark className="mr-1 inline h-3 w-3" />
                    {bm.novelTitle} · {bm.chapterTitle} · {bm.savedAt}
                  </p>
                  <p className="mt-2 font-serif italic text-lg text-parchment">“{bm.excerpt}”</p>
                  {bm.note && (
                    <p className="mt-2 text-xs text-parchment-muted">Note: {bm.note}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => removeBookmark(bm.id)}
                  aria-label="Remove bookmark"
                  className="border border-ink-border p-2 text-parchment-dim hover:border-bronze/50 hover:text-parchment"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
