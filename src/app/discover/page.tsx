"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw, Search } from "lucide-react";
import { useVeyl } from "@/context/VeylContext";
import { ATMOSPHERES, GENRES } from "@/data/novels";
import { NovelCard } from "@/components/NovelCard";

function DiscoverContent() {
  const { novels } = useVeyl();
  const searchParams = useSearchParams();

  const initialGenre = searchParams.get("genre") || "All";
  const initialOrigin = searchParams.get("origin") || "All";

  const [query, setQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState(initialGenre);
  const [selectedAtmosphere, setSelectedAtmosphere] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedOrigin, setSelectedOrigin] = useState(initialOrigin);

  const filtered = useMemo(() => {
    return novels.filter((n) => {
      if (selectedGenre !== "All" && n.genre !== selectedGenre) return false;
      if (selectedAtmosphere !== "All" && n.atmosphere !== selectedAtmosphere) return false;
      if (selectedStatus !== "All" && n.status !== selectedStatus) return false;
      if (selectedOrigin !== "All" && n.origin !== selectedOrigin) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const match =
          n.title.toLowerCase().includes(q) ||
          n.authorName.toLowerCase().includes(q) ||
          n.synopsis.toLowerCase().includes(q) ||
          n.genre.toLowerCase().includes(q) ||
          n.atmosphere.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [novels, query, selectedGenre, selectedAtmosphere, selectedStatus, selectedOrigin]);

  const resetFilters = () => {
    setQuery("");
    setSelectedGenre("All");
    setSelectedAtmosphere("All");
    setSelectedStatus("All");
    setSelectedOrigin("All");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-ink-border pb-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-bronze-light">
          Catalogue & Curated Discovery
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
          Discover Worlds
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-parchment-muted">
          Filter by literary genre, editorial atmosphere, completion status, or edition rights.
          Every story can be sampled from Chapter I without signing in.
        </p>

        {/* Search Input */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-parchment-dim" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles, authors, themes, or atmospheres..."
              className="w-full border border-ink-border bg-ink-elevated py-2.5 pl-10 pr-4 text-sm text-parchment placeholder:text-parchment-dim focus:border-bronze focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center gap-2 border border-ink-border bg-ink-elevated px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-parchment-muted hover:border-bronze/60 hover:text-parchment"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>

        {/* Genre Chips */}
        <div className="mt-6">
          <span className="mr-3 text-[11px] uppercase tracking-[0.18em] text-parchment-dim">
            Genre:
          </span>
          <div className="mt-2 flex flex-wrap gap-2">
            {["All", ...GENRES].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setSelectedGenre(g)}
                className={`border px-3 py-1.5 text-xs transition ${
                  selectedGenre === g
                    ? "border-bronze-light bg-plum/50 text-parchment"
                    : "border-ink-border bg-ink-elevated/60 text-parchment-muted hover:border-bronze/40 hover:text-parchment"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Atmosphere & Secondary Filters */}
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-parchment-dim">
              Editorial Atmosphere
            </label>
            <select
              value={selectedAtmosphere}
              onChange={(e) => setSelectedAtmosphere(e.target.value)}
              className="mt-1.5 w-full border border-ink-border bg-ink-elevated px-3 py-2 text-xs text-parchment focus:border-bronze focus:outline-none"
            >
              <option value="All">All Atmospheres</option>
              {ATMOSPHERES.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-parchment-dim">
              Completion Status
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="mt-1.5 w-full border border-ink-border bg-ink-elevated px-3 py-2 text-xs text-parchment focus:border-bronze focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Ongoing">Ongoing Serial</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-parchment-dim">
              Edition Origin
            </label>
            <select
              value={selectedOrigin}
              onChange={(e) => setSelectedOrigin(e.target.value)}
              className="mt-1.5 w-full border border-ink-border bg-ink-elevated px-3 py-2 text-xs text-parchment focus:border-bronze focus:outline-none"
            >
              <option value="All">All Editions</option>
              <option value="VEYL Original">VEYL Original</option>
              <option value="Licensed Edition">Licensed Edition</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-8">
        <p className="mb-6 text-xs text-parchment-dim">
          Showing <span className="text-parchment">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "novel" : "novels"}
        </p>

        {filtered.length === 0 ? (
          <div className="border border-ink-border bg-ink-elevated p-10 text-center">
            <p className="font-serif text-2xl text-parchment">No novels match those filters.</p>
            <p className="mt-2 text-xs text-parchment-muted">
              Try broadening your search phrase or resetting genre and atmosphere filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 border border-bronze/60 bg-plum/40 px-4 py-2 text-xs text-parchment"
            >
              Show All Novels
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((novel) => (
              <NovelCard key={novel.slug} novel={novel} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function DiscoverPage() {
  return (
    <Suspense fallback={<div className="p-10 text-xs text-parchment-muted">Loading archive...</div>}>
      <DiscoverContent />
    </Suspense>
  );
}
