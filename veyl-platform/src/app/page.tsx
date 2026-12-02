"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Feather, Layers, Sparkles, Users } from "lucide-react";
import { useVeyl } from "@/context/VeylContext";
import { AUTHORS, GENRES, READING_CLUBS } from "@/data/novels";
import { CoverArtwork } from "@/components/CoverArtwork";
import { NovelCard } from "@/components/NovelCard";

export default function HomePage() {
  const { novels, state } = useVeyl();
  const featuredNovel = novels.find((n) => n.featured) || novels[0];
  const trendingNovels = novels.filter((n) => n.trendingRank).slice(0, 4);
  const recentNovels = novels.slice(0, 3);

  const continueSlug = Object.keys(state.history)[0];
  const continueNovel = continueSlug
    ? novels.find((n) => n.slug === continueSlug) || featuredNovel
    : featuredNovel;
  const continueMeta = continueSlug ? state.history[continueSlug] : null;

  return (
    <div className="bg-editorial-radial">
      {/* HERO SECTION */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-bronze-light">
              A Universe Beyond the Page · Read · Create · Discover · Connect
            </p>
            <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.04] tracking-tight text-parchment sm:text-6xl lg:text-7xl">
              Enter another world.
            </h1>
            <p className="mt-4 font-serif italic text-2xl text-parchment-muted sm:text-3xl">
              Every story hides a world.
            </p>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-parchment-muted sm:text-base">
              VEYL is a dark-luxury reading room, worldbuilding atlas, manuscript studio, and
              literary circle. Step straight into Chapter One with zero account friction, or craft
              characters, timelines, and chapters of your own.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/read/${featuredNovel.slug}/1`}
                className="inline-flex items-center gap-2 border border-bronze bg-plum/50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-parchment transition hover:border-bronze-light hover:bg-plum/75"
              >
                <BookOpen className="h-4 w-4" />
                <span>Start Reading</span>
              </Link>
              <Link
                href="/discover"
                className="inline-flex items-center gap-2 border border-ink-border bg-ink-elevated px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-parchment-muted transition hover:border-bronze/60 hover:text-parchment"
              >
                <Compass className="h-4 w-4" />
                <span>Explore Catalogue</span>
              </Link>
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 px-3 py-3 text-xs uppercase tracking-[0.16em] text-bronze-light transition hover:text-parchment"
              >
                <Feather className="h-3.5 w-3.5" />
                <span>Open Studio</span>
              </Link>
            </div>
          </div>

          {/* Featured Spotlight Card */}
          <div className="lg:col-span-5">
            <div className="border border-bronze/40 bg-ink-elevated/90 p-5 shadow-2xl">
              <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-parchment-dim">
                <span>Featured World</span>
                <span className="text-bronze-light">{featuredNovel.atmosphere}</span>
              </div>
              <div className="grid gap-5 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <Link href={`/novel/${featuredNovel.slug}`} className="block aspect-[3/4]">
                    <CoverArtwork novel={featuredNovel} compact />
                  </Link>
                </div>
                <div className="flex flex-col justify-between sm:col-span-7">
                  <div>
                    <h2 className="font-serif text-2xl font-semibold leading-snug text-parchment">
                      {featuredNovel.title}
                    </h2>
                    <p className="mt-1 text-xs text-parchment-muted">
                      by{" "}
                      <Link
                        href={`/author/${featuredNovel.authorUsername}`}
                        className="underline decoration-bronze/50 hover:text-parchment"
                      >
                        {featuredNovel.authorName}
                      </Link>
                    </p>
                    <p className="mt-3 line-clamp-4 text-xs leading-relaxed text-parchment-muted">
                      {featuredNovel.synopsis}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 pt-2">
                    <Link
                      href={`/novel/${featuredNovel.slug}`}
                      className="inline-flex items-center gap-1.5 border border-bronze/50 px-3 py-1.5 text-xs text-parchment transition hover:border-bronze-light"
                    >
                      <span>World Atlas & DNA</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="editorial-rule mx-auto max-w-7xl" />

      {/* CONTINUE READING BAR */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border border-ink-border bg-ink-elevated/70 p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-bronze-light">
              {continueMeta ? "Continue Reading" : "Open Reading Room · No Account Needed"}
            </p>
            <h2 className="mt-1 font-serif text-xl font-semibold text-parchment">
              {continueNovel.title}{" "}
              <span className="font-sans text-xs font-normal text-parchment-muted">
                — {continueMeta ? `Chapter ${continueMeta.chapter} (${continueMeta.progressPct}%)` : "Chapter I available immediately"}
              </span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href={`/read/${continueNovel.slug}/${continueMeta ? continueMeta.chapter : 1}`}
              className="inline-flex items-center gap-2 border border-bronze/60 bg-plum/40 px-4 py-2 text-xs font-medium text-parchment transition hover:border-bronze-light"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{continueMeta ? "Resume Chapter" : "Open Chapter I"}</span>
            </Link>
            <Link
              href="/my/library"
              className="border border-ink-border px-3.5 py-2 text-xs text-parchment-muted hover:text-parchment"
            >
              My Library
            </Link>
          </div>
        </div>
      </section>

      {/* TRENDING NOVELS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-bronze-light">
              Across the Archive
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-parchment sm:text-4xl">
              Trending Stories
            </h2>
          </div>
          <Link
            href="/discover"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-parchment-muted hover:text-parchment"
          >
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trendingNovels.map((novel) => (
            <NovelCard key={novel.slug} novel={novel} rankLabel={novel.trendingRank} />
          ))}
        </div>
      </section>

      <div className="editorial-rule mx-auto max-w-7xl" />

      {/* DISCOVER BY GENRE & ATMOSPHERE */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-bronze-light">
            Curated Imprints
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-parchment sm:text-4xl">
            Discover by Genre
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GENRES.map((genre, idx) => {
            const count = novels.filter((n) => n.genre === genre).length;
            return (
              <Link
                key={genre}
                href={`/discover?genre=${encodeURIComponent(genre)}`}
                className="group flex items-center justify-between border border-ink-border bg-ink-elevated/70 p-5 transition hover:border-bronze/60 hover:bg-ink-elevated"
              >
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-parchment-dim">
                    0{idx + 1} · {count} {count === 1 ? "Title" : "Titles"}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-parchment group-hover:text-bronze-light">
                    {genre}
                  </h3>
                </div>
                <ArrowRight className="h-4 w-4 text-bronze-light transition-transform group-hover:translate-x-1" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* NEW RELEASES & COLLECTIONS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-bronze-light">
              Freshly Indexed
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-parchment sm:text-4xl">
              New Releases & Originals
            </h2>
          </div>
          <Link
            href="/discover?origin=VEYL%20Original"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-parchment-muted hover:text-parchment"
          >
            <span>VEYL Originals</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {recentNovels.map((novel) => (
            <NovelCard key={novel.slug} novel={novel} />
          ))}
        </div>
      </section>

      <div className="editorial-rule mx-auto max-w-7xl" />

      {/* VEYL FOR READERS, WORLDBUILDERS & WRITERS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="border border-ink-border bg-ink-elevated/80 p-6">
            <Sparkles className="h-5 w-5 text-bronze-light" />
            <h3 className="mt-4 font-serif text-2xl font-semibold text-parchment">
              For Unhurried Readers
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-parchment-muted">
              Read without walls. Switch between Ink Dark, Parchment Sepia, and Paper Light, adjust
              typography rhythm, save passage bookmarks, and keep private reading notes.
            </p>
            <Link
              href={`/read/${featuredNovel.slug}/1`}
              className="mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-bronze-light hover:text-parchment"
            >
              <span>Enter Reading Room</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="border border-ink-border bg-ink-elevated/80 p-6">
            <Layers className="h-5 w-5 text-bronze-light" />
            <h3 className="mt-4 font-serif text-2xl font-semibold text-parchment">
              For Worldbuilders & Studios
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-parchment-muted">
              Draft chapters with debounced autosave, map characters and visibility notes, and build
              a living World Atlas of locations and timelines beside every novel.
            </p>
            <Link
              href="/studio"
              className="mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-bronze-light hover:text-parchment"
            >
              <span>Open Author Studio</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="border border-ink-border bg-ink-elevated/80 p-6">
            <Users className="h-5 w-5 text-bronze-light" />
            <h3 className="mt-4 font-serif text-2xl font-semibold text-parchment">
              For Literary Circles
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-parchment-muted">
              Join reading clubs with chapter spoiler boundaries so readers at Chapter I never
              stumble onto later plot twists while discussing craft and themes.
            </p>
            <Link
              href="/circle"
              className="mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-bronze-light hover:text-parchment"
            >
              <span>Explore VEYL Circle</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Featured Authors & Active Reading Clubs */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="border border-ink-border bg-ink-elevated/60 p-6 lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.22em] text-bronze-light">
              Voices in the Archive
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-parchment">
              Featured Authors
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {AUTHORS.map((author) => (
                <Link
                  key={author.username}
                  href={`/author/${author.username}`}
                  className="border border-ink-border bg-ink/60 p-4 transition hover:border-bronze/60"
                >
                  <p className="font-serif text-lg font-semibold text-parchment">{author.name}</p>
                  <p className="text-[11px] text-bronze-light">{author.roleTitle}</p>
                  <p className="mt-2 line-clamp-2 text-xs text-parchment-muted">{author.bio}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="border border-ink-border bg-ink-elevated/60 p-6 lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-bronze-light">
              Spoiler-Protected Salons
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-parchment">
              Reading Clubs
            </h3>
            <div className="mt-5 space-y-4">
              {READING_CLUBS.map((club) => (
                <div key={club.id} className="border border-ink-border bg-ink/60 p-4">
                  <div className="flex items-center justify-between text-[11px] text-bronze-light">
                    <span>{club.currentPace}</span>
                    <span>{club.members} members</span>
                  </div>
                  <p className="mt-1 font-serif text-lg font-semibold text-parchment">
                    {club.name}
                  </p>
                  <p className="mt-1 text-xs text-parchment-muted">{club.description}</p>
                  <Link
                    href="/circle"
                    className="mt-3 inline-block text-xs text-bronze-light hover:underline"
                  >
                    Join discussion in Circle →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
