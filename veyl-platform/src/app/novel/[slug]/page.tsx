"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Clock,
  Globe,
  MessageSquare,
  Sparkles,
  Users,
} from "lucide-react";
import { useVeyl } from "@/context/VeylContext";
import { CoverArtwork } from "@/components/CoverArtwork";

type TabKey = "chapters" | "dna" | "world" | "characters" | "reviews";

export default function NovelDetailPage() {
  const params = useParams<{ slug: string }>();
  const { novels, state, toggleSavedNovel } = useVeyl();
  const [activeTab, setActiveTab] = useState<TabKey>("chapters");

  const novel = novels.find((n) => n.slug === params?.slug) || novels[0];
  const isSaved = state.savedSlugs.includes(novel.slug);

  const tabs: { id: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "chapters", label: `Chapters (${novel.chapters.length})`, icon: BookOpen },
    { id: "dna", label: "Story DNA", icon: Sparkles },
    { id: "world", label: "World Atlas", icon: Globe },
    { id: "characters", label: `Characters (${novel.characters.length})`, icon: Users },
    { id: "reviews", label: `Reviews (${novel.reviews.length})`, icon: MessageSquare },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/discover"
        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-parchment-muted hover:text-parchment"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Discover</span>
      </Link>

      {/* Top Novel Header */}
      <div className="mt-6 grid gap-8 border-b border-ink-border pb-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="mx-auto aspect-[3/4] max-w-xs lg:max-w-none">
            <CoverArtwork novel={novel} />
          </div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-bronze-light">
              <span>{novel.genre}</span>
              <span>·</span>
              <span>{novel.subgenre}</span>
              <span>·</span>
              <span>{novel.atmosphere}</span>
              <span>·</span>
              <span>{novel.origin}</span>
            </div>

            <h1 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
              {novel.title}
            </h1>
            <p className="mt-1 font-serif italic text-xl text-parchment-muted">
              {novel.subtitle}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-parchment-muted">
              <span>
                By{" "}
                <Link
                  href={`/author/${novel.authorUsername}`}
                  className="font-medium text-parchment underline decoration-bronze/60 hover:text-bronze-light"
                >
                  {novel.authorName}
                </Link>
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-bronze-light" />~{novel.estimatedHours}h ·{" "}
                {novel.totalChapters} chapters
              </span>
              <span>Status: {novel.status}</span>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-parchment-muted sm:text-base">
              {novel.synopsis}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {novel.themes.map((theme) => (
                <span
                  key={theme}
                  className="border border-ink-border bg-ink-elevated px-3 py-1 text-xs text-parchment-dim"
                >
                  {theme}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`/read/${novel.slug}/1`}
              className="inline-flex items-center gap-2 border border-bronze bg-plum/50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-parchment transition hover:border-bronze-light hover:bg-plum/75"
            >
              <BookOpen className="h-4 w-4" />
              <span>Start Reading · Chapter I</span>
            </Link>

            <button
              type="button"
              onClick={() => toggleSavedNovel(novel.slug)}
              className="inline-flex items-center gap-2 border border-ink-border bg-ink-elevated px-5 py-3 text-xs font-medium text-parchment transition hover:border-bronze/60"
            >
              <Bookmark
                className={`h-4 w-4 ${isSaved ? "fill-bronze-light text-bronze-light" : ""}`}
              />
              <span>{isSaved ? "Saved in Library" : "Add to Library"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-ink-border pb-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 border px-4 py-2 text-xs uppercase tracking-[0.14em] transition ${
                active
                  ? "border-bronze-light bg-plum/45 text-parchment"
                  : "border-ink-border bg-ink-elevated/60 text-parchment-muted hover:text-parchment"
              }`}
            >
              <Icon className="h-3.5 w-3.5 text-bronze-light" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="mt-8">
        {activeTab === "chapters" && (
          <div className="space-y-4">
            {novel.chapters.map((ch) => (
              <div
                key={ch.number}
                className="flex flex-col justify-between gap-4 border border-ink-border bg-ink-elevated/70 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-bronze-light">
                    Chapter {ch.number} · ~{ch.readMinutes} min read
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-parchment">
                    {ch.title}
                  </h3>
                  <p className="mt-1 text-xs text-parchment-muted">{ch.summary}</p>
                </div>
                <Link
                  href={`/read/${novel.slug}/${ch.number}`}
                  className="inline-flex shrink-0 items-center gap-2 border border-bronze/60 bg-plum/30 px-4 py-2 text-xs font-medium text-parchment hover:border-bronze-light"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Read Chapter</span>
                </Link>
              </div>
            ))}
          </div>
        )}

        {activeTab === "dna" && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="border border-ink-border bg-ink-elevated/70 p-6">
              <h3 className="font-serif text-2xl font-semibold text-parchment">
                Narrative & Atmospheric Profile
              </h3>
              <p className="mt-1 text-xs text-parchment-muted">
                Editorial Story DNA helps readers gauge rhythm and depth before opening Chapter I.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  { label: "Narrative Pacing", val: novel.storyDna.pacing },
                  { label: "Worldbuilding Depth", val: novel.storyDna.worldDepth },
                  { label: "Emotional Weight", val: novel.storyDna.emotionalWeight },
                  { label: "Mystery & Tension", val: novel.storyDna.mysteryTension },
                ].map((metric) => (
                  <div key={metric.label}>
                    <div className="mb-1.5 flex justify-between text-xs">
                      <span className="text-parchment">{metric.label}</span>
                      <span className="text-bronze-light">{metric.val}/100</span>
                    </div>
                    <div className="h-1.5 w-full bg-ink">
                      <div
                        className="h-full bg-bronze-light"
                        style={{ width: `${metric.val}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-ink-border bg-ink-elevated/70 p-6">
              <h3 className="font-serif text-2xl font-semibold text-parchment">Craft Signature</h3>
              <dl className="mt-5 space-y-4 text-xs">
                <div className="border-b border-ink-border pb-3">
                  <dt className="uppercase tracking-[0.16em] text-parchment-dim">Prose Style</dt>
                  <dd className="mt-1 text-sm text-parchment">{novel.storyDna.proseDensity}</dd>
                </div>
                <div className="border-b border-ink-border pb-3">
                  <dt className="uppercase tracking-[0.16em] text-parchment-dim">Point of View</dt>
                  <dd className="mt-1 text-sm text-parchment">{novel.storyDna.perspective}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.16em] text-parchment-dim">
                    Setting Anchor
                  </dt>
                  <dd className="mt-1 text-sm text-parchment">{novel.worldAtlas.worldName}</dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        {activeTab === "world" && (
          <div className="space-y-8">
            <div className="border border-ink-border bg-ink-elevated/70 p-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-bronze-light">
                World Atlas
              </p>
              <h3 className="mt-1 font-serif text-3xl font-semibold text-parchment">
                {novel.worldAtlas.worldName}
              </h3>
              <p className="mt-2 text-sm text-parchment-muted">{novel.worldAtlas.overview}</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="border border-ink-border bg-ink-elevated/70 p-6">
                <h4 className="font-serif text-2xl font-semibold text-parchment">
                  Key Locations
                </h4>
                <div className="mt-4 space-y-4">
                  {novel.worldAtlas.locations.map((loc) => (
                    <div key={loc.name} className="border border-ink-border bg-ink/60 p-4">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-bronze-light">
                        {loc.region}
                      </p>
                      <h5 className="mt-0.5 font-serif text-xl font-semibold text-parchment">
                        {loc.name}
                      </h5>
                      <p className="mt-1.5 text-xs leading-relaxed text-parchment-muted">
                        {loc.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-ink-border bg-ink-elevated/70 p-6">
                <h4 className="font-serif text-2xl font-semibold text-parchment">
                  Chronicle & Timeline
                </h4>
                <div className="mt-4 space-y-4">
                  {novel.worldAtlas.timeline.map((item, idx) => (
                    <div key={idx} className="border-l-2 border-bronze-light pl-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-bronze-light">
                        {item.era}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-parchment-muted">
                        {item.event}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "characters" && (
          <div className="grid gap-6 md:grid-cols-2">
            {novel.characters
              .filter((c) => c.isPublic)
              .map((char) => (
                <div key={char.id} className="border border-ink-border bg-ink-elevated/70 p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center border border-bronze/50 bg-plum/40 font-serif text-lg font-semibold text-parchment">
                      {char.portraitInitials}
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-parchment">
                        {char.name}
                      </h3>
                      <p className="text-xs text-bronze-light">
                        {char.role} · First seen {char.firstAppearance}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-parchment-muted">
                    <strong className="text-parchment">Background:</strong> {char.background}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-parchment-muted">
                    <strong className="text-parchment">Temperament:</strong> {char.personality}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-parchment-muted">
                    <strong className="text-parchment">Ties:</strong> {char.relationships}
                  </p>
                </div>
              ))}
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-4">
            {novel.reviews.length === 0 ? (
              <div className="border border-ink-border bg-ink-elevated/70 p-8 text-center">
                <p className="font-serif text-2xl text-parchment">
                  No formal reviews filed yet.
                </p>
                <p className="mt-1 text-xs text-parchment-muted">
                  Open Chapter I to start reading or join the conversation in VEYL Circle.
                </p>
              </div>
            ) : (
              novel.reviews.map((rev) => (
                <div key={rev.id} className="border border-ink-border bg-ink-elevated/70 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-medium text-parchment">{rev.reviewer}</span>{" "}
                      <span className="text-xs text-parchment-dim">{rev.handle}</span>
                    </div>
                    <span className="text-xs text-bronze-light">
                      {"★".repeat(rev.rating)} · Through Chapter {rev.chapterReached}
                    </span>
                  </div>
                  <p className="mt-3 font-serif italic text-lg text-parchment">“{rev.quote}”</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-parchment-muted">
                    {rev.comment}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
