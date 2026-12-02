"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Feather,
  Globe,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useVeyl } from "@/context/VeylContext";
import { ATMOSPHERES, GENRES } from "@/data/novels";
import { Novel } from "@/types/veyl";

type StudioTab = "editor" | "characters" | "world" | "new-work" | "publishing";

export default function AuthorStudioPage() {
  const {
    novels,
    updateChapterBody,
    addNewChapter,
    addCharacterToNovel,
    addLocationToWorld,
    addTimelineEntryToWorld,
    createNewNovelWork,
    showToast,
  } = useVeyl();

  const [activeTab, setActiveTab] = useState<StudioTab>("editor");
  const [selectedSlug, setSelectedSlug] = useState<string>(novels[0]?.slug || "");
  const activeNovel = novels.find((n) => n.slug === selectedSlug) || novels[0];

  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const activeChapter =
    activeNovel.chapters.find((c) => c.number === selectedChapterNum) || activeNovel.chapters[0];

  const [chapterTitle, setChapterTitle] = useState<string>(activeChapter.title);
  const [manuscriptText, setManuscriptText] = useState<string>(activeChapter.body.join("

"));
  const [saveStatus, setSaveStatus] = useState<"Saved" | "Saving draft...">("Saved");
  const [newChapterTitle, setNewChapterTitle] = useState("");

  // Sync editor when novel or chapter changes
  useEffect(() => {
    const ch =
      activeNovel.chapters.find((c) => c.number === selectedChapterNum) || activeNovel.chapters[0];
    if (ch) {
      setChapterTitle(ch.title);
      setManuscriptText(ch.body.join("

"));
    }
  }, [activeNovel, selectedChapterNum]);

  // Debounced autosave (650ms quiet window)
  useEffect(() => {
    setSaveStatus("Saving draft...");
    const timer = window.setTimeout(() => {
      const paras = manuscriptText
        .split(/
\s*
/)
        .map((p) => p.trim())
        .filter(Boolean);
      updateChapterBody(activeNovel.slug, activeChapter.number, chapterTitle, paras);
      setSaveStatus("Saved");
    }, 650);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterTitle, manuscriptText]);

  // Character builder form state
  const [charName, setCharName] = useState("");
  const [charRole, setCharRole] = useState("");
  const [charBg, setCharBg] = useState("");
  const [charPers, setCharPers] = useState("");
  const [charRel, setCharRel] = useState("");
  const [charFirst, setCharFirst] = useState("Chapter 1");
  const [charNotes, setCharNotes] = useState("");
  const [charPublic, setCharPublic] = useState(true);

  const handleAddCharacter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!charName.trim()) return;
    addCharacterToNovel(activeNovel.slug, {
      name: charName.trim(),
      role: charRole.trim() || "Supporting Figure",
      background: charBg.trim() || "Recorded in author notes.",
      personality: charPers.trim() || "Measured and observant.",
      relationships: charRel.trim() || "Connected to central cast.",
      firstAppearance: charFirst.trim() || "Chapter 1",
      notes: charNotes.trim(),
      isPublic: charPublic,
    });
    setCharName("");
    setCharRole("");
    setCharBg("");
    setCharPers("");
    setCharRel("");
    setCharNotes("");
  };

  // World Atlas builder state
  const [locName, setLocName] = useState("");
  const [locRegion, setLocRegion] = useState("");
  const [locDesc, setLocDesc] = useState("");
  const [eraLabel, setEraLabel] = useState("");
  const [eraEvent, setEraEvent] = useState("");

  const handleAddLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!locName.trim() || !locDesc.trim()) return;
    addLocationToWorld(
      activeNovel.slug,
      locName.trim(),
      locRegion.trim() || "Outer Quarter",
      locDesc.trim()
    );
    setLocName("");
    setLocRegion("");
    setLocDesc("");
  };

  const handleAddTimeline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eraLabel.trim() || !eraEvent.trim()) return;
    addTimelineEntryToWorld(activeNovel.slug, eraLabel.trim(), eraEvent.trim());
    setEraLabel("");
    setEraEvent("");
  };

  // Create New Novel form state
  const [newTitle, setNewTitle] = useState("");
  const [newSubtitle, setNewSubtitle] = useState("");
  const [newGenre, setNewGenre] = useState<string>(GENRES[0]);
  const [newAtmosphere, setNewAtmosphere] = useState<Novel["atmosphere"]>(ATMOSPHERES[0]);
  const [newSynopsis, setNewSynopsis] = useState("");

  const handleCreateNovel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const created = createNewNovelWork({
      title: newTitle,
      subtitle: newSubtitle,
      genre: newGenre,
      atmosphere: newAtmosphere,
      synopsis: newSynopsis,
    });
    setSelectedSlug(created.slug);
    setSelectedChapterNum(1);
    setNewTitle("");
    setNewSubtitle("");
    setNewSynopsis("");
    setActiveTab("editor");
  };

  const wordCount = manuscriptText.trim()
    ? manuscriptText.trim().split(/\s+/).length
    : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Studio Top Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-ink-border pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-bronze-light">
            VEYL Author Studio · Manuscripts & Worldbuilding
          </p>
          <h1 className="mt-1 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            Author Studio
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="text-xs text-parchment-dim">Active Work:</label>
          <select
            value={activeNovel.slug}
            onChange={(e) => {
              setSelectedSlug(e.target.value);
              setSelectedChapterNum(1);
            }}
            className="border border-bronze/50 bg-ink-elevated px-3 py-2 text-xs font-medium text-parchment focus:outline-none"
          >
            {novels.map((n) => (
              <option key={n.slug} value={n.slug}>
                {n.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setActiveTab("new-work")}
            className="inline-flex items-center gap-1.5 border border-bronze bg-plum/50 px-4 py-2 text-xs font-medium text-parchment hover:border-bronze-light"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Novel</span>
          </button>
        </div>
      </div>

      {/* Studio Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { id: "editor", label: "Manuscript Editor", icon: Feather },
          { id: "characters", label: "Character Builder", icon: Users },
          { id: "world", label: "World Atlas Builder", icon: Globe },
          { id: "publishing", label: "Publishing & Rights", icon: ShieldCheck },
          { id: "new-work", label: "Create Novel", icon: Sparkles },
        ].map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id as StudioTab)}
              className={`inline-flex items-center gap-2 border px-4 py-2 text-xs uppercase tracking-[0.14em] transition ${
                active
                  ? "border-bronze-light bg-plum/45 text-parchment"
                  : "border-ink-border bg-ink-elevated/60 text-parchment-muted hover:text-parchment"
              }`}
            >
              <Icon className="h-3.5 w-3.5 text-bronze-light" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. THREE-COLUMN MANUSCRIPT EDITOR */}
      {activeTab === "editor" && (
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Left Column: Chapters */}
          <div className="border border-ink-border bg-ink-elevated/70 p-4 lg:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-bronze-light">
              Chapters ({activeNovel.chapters.length})
            </p>
            <div className="mt-3 space-y-2">
              {activeNovel.chapters.map((ch) => (
                <button
                  key={ch.number}
                  type="button"
                  onClick={() => setSelectedChapterNum(ch.number)}
                  className={`block w-full border p-3 text-left text-xs transition ${
                    ch.number === activeChapter.number
                      ? "border-bronze-light bg-plum/45 text-parchment"
                      : "border-ink-border bg-ink/60 text-parchment-muted hover:text-parchment"
                  }`}
                >
                  <p className="text-[10px] uppercase tracking-[0.16em] text-bronze-light">
                    Chapter {ch.number}
                  </p>
                  <p className="mt-0.5 line-clamp-1 font-serif text-base font-semibold text-parchment">
                    {ch.title}
                  </p>
                </button>
              ))}
            </div>

            <div className="mt-5 border-t border-ink-border pt-4">
              <label className="block text-[10px] uppercase tracking-[0.16em] text-parchment-dim">
                Add New Chapter
              </label>
              <input
                type="text"
                value={newChapterTitle}
                onChange={(e) => setNewChapterTitle(e.target.value)}
                placeholder={`Chapter ${activeNovel.chapters.length + 1} title...`}
                className="mt-2 w-full border border-ink-border bg-ink px-3 py-2 text-xs text-parchment focus:border-bronze focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  addNewChapter(activeNovel.slug, newChapterTitle);
                  setNewChapterTitle("");
                  setSelectedChapterNum(activeNovel.chapters.length + 1);
                }}
                className="mt-2 w-full border border-bronze/60 bg-plum/30 py-2 text-xs font-medium text-parchment hover:border-bronze-light"
              >
                + Append Chapter
              </button>
            </div>
          </div>

          {/* Center Column: Writing Editor */}
          <div className="border border-ink-border bg-ink-elevated/80 p-5 lg:col-span-6">
            <div className="mb-4 flex items-center justify-between border-b border-ink-border pb-3 text-xs">
              <span className="text-parchment-muted">{activeNovel.title}</span>
              <span className="text-bronze-light">{saveStatus}</span>
            </div>

            <input
              type="text"
              value={chapterTitle}
              onChange={(e) => setChapterTitle(e.target.value)}
              aria-label="Chapter heading"
              className="w-full border border-ink-border bg-ink px-3.5 py-2.5 font-serif text-2xl font-semibold text-parchment focus:border-bronze focus:outline-none"
            />

            <textarea
              rows={16}
              value={manuscriptText}
              onChange={(e) => setManuscriptText(e.target.value)}
              aria-label="Manuscript text"
              placeholder="Begin writing your scene. Separate paragraphs with a blank line..."
              className="mt-4 w-full border border-ink-border bg-ink p-4 font-serif text-lg leading-relaxed text-parchment focus:border-bronze focus:outline-none"
            />
          </div>

          {/* Right Column: Manuscript Telemetry */}
          <div className="border border-ink-border bg-ink-elevated/70 p-4 lg:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-bronze-light">
              Manuscript Details
            </p>
            <div className="mt-4 space-y-3 text-xs">
              <div className="flex justify-between border-b border-ink-border pb-2">
                <span className="text-parchment-dim">Chapter Words</span>
                <span className="font-semibold text-parchment">{wordCount}</span>
              </div>
              <div className="flex justify-between border-b border-ink-border pb-2">
                <span className="text-parchment-dim">Status</span>
                <span className="text-parchment">{activeNovel.status}</span>
              </div>
              <div className="flex justify-between border-b border-ink-border pb-2">
                <span className="text-parchment-dim">Atmosphere</span>
                <span className="text-parchment">{activeNovel.atmosphere}</span>
              </div>
              <div className="flex justify-between border-b border-ink-border pb-2">
                <span className="text-parchment-dim">Characters</span>
                <span className="text-parchment">{activeNovel.characters.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-parchment-dim">Atlas Locations</span>
                <span className="text-parchment">{activeNovel.worldAtlas.locations.length}</span>
              </div>
            </div>

            <div className="mt-6 border border-bronze/35 bg-ink/60 p-3.5 text-xs text-parchment-muted">
              <p className="font-medium text-parchment">Debounced Autosave Active</p>
              <p className="mt-1 leading-relaxed">
                Changes settle and save automatically after you pause typing, updating the public
                reading room immediately.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 2. CHARACTER BUILDER */}
      {activeTab === "characters" && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleAddCharacter}
            className="space-y-4 border border-ink-border bg-ink-elevated/80 p-6 lg:col-span-5"
          >
            <h2 className="font-serif text-2xl font-semibold text-parchment">
              New Character Profile
            </h2>
            <div>
              <label className="block text-xs text-parchment-muted">Character Name *</label>
              <input
                required
                type="text"
                value={charName}
                onChange={(e) => setCharName(e.target.value)}
                placeholder="e.g., Astrid Lind"
                className="mt-1 w-full border border-ink-border bg-ink px-3 py-2 text-xs text-parchment"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs text-parchment-muted">Role</label>
                <input
                  type="text"
                  value={charRole}
                  onChange={(e) => setCharRole(e.target.value)}
                  placeholder="e.g., Harbor Cartographer"
                  className="mt-1 w-full border border-ink-border bg-ink px-3 py-2 text-xs text-parchment"
                />
              </div>
              <div>
                <label className="block text-xs text-parchment-muted">First Appearance</label>
                <input
                  type="text"
                  value={charFirst}
                  onChange={(e) => setCharFirst(e.target.value)}
                  className="mt-1 w-full border border-ink-border bg-ink px-3 py-2 text-xs text-parchment"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-parchment-muted">Background</label>
              <textarea
                rows={2}
                value={charBg}
                onChange={(e) => setCharBg(e.target.value)}
                className="mt-1 w-full border border-ink-border bg-ink px-3 py-2 text-xs text-parchment"
              />
            </div>
            <div>
              <label className="block text-xs text-parchment-muted">Personality</label>
              <input
                type="text"
                value={charPers}
                onChange={(e) => setCharPers(e.target.value)}
                className="mt-1 w-full border border-ink-border bg-ink px-3 py-2 text-xs text-parchment"
              />
            </div>
            <div>
              <label className="block text-xs text-parchment-muted">Relationships</label>
              <input
                type="text"
                value={charRel}
                onChange={(e) => setCharRel(e.target.value)}
                className="mt-1 w-full border border-ink-border bg-ink px-3 py-2 text-xs text-parchment"
              />
            </div>
            <label className="flex items-center gap-2 text-xs text-parchment-muted">
              <input
                type="checkbox"
                checked={charPublic}
                onChange={(e) => setCharPublic(e.target.checked)}
              />
              <span>Publish character entry in public novel dossier</span>
            </label>
            <button
              type="submit"
              className="w-full border border-bronze bg-plum/50 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-parchment hover:border-bronze-light"
            >
              Add Character to {activeNovel.title}
            </button>
          </form>

          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-serif text-2xl font-semibold text-parchment">
              Cast & Notes ({activeNovel.characters.length})
            </h2>
            {activeNovel.characters.map((c) => (
              <div key={c.id} className="border border-ink-border bg-ink-elevated/70 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-parchment">{c.name}</h3>
                    <p className="text-xs text-bronze-light">
                      {c.role} · {c.firstAppearance}
                    </p>
                  </div>
                  <span className="border border-ink-border px-2.5 py-0.5 text-[10px] uppercase text-parchment-dim">
                    {c.isPublic ? "Public" : "Private Note"}
                  </span>
                </div>
                <p className="mt-3 text-xs text-parchment-muted">{c.background}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. WORLD ATLAS BUILDER */}
      {activeTab === "world" && (
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <form
              onSubmit={handleAddLocation}
              className="space-y-3 border border-ink-border bg-ink-elevated/80 p-6"
            >
              <h2 className="font-serif text-2xl font-semibold text-parchment">Add Location</h2>
              <input
                required
                type="text"
                value={locName}
                onChange={(e) => setLocName(e.target.value)}
                placeholder="Location name (e.g., The Whispering Vault)"
                className="w-full border border-ink-border bg-ink px-3 py-2 text-xs text-parchment"
              />
              <input
                type="text"
                value={locRegion}
                onChange={(e) => setLocRegion(e.target.value)}
                placeholder="Region or ward"
                className="w-full border border-ink-border bg-ink px-3 py-2 text-xs text-parchment"
              />
              <textarea
                required
                rows={3}
                value={locDesc}
                onChange={(e) => setLocDesc(e.target.value)}
                placeholder="Atmosphere, architecture, or role in the story..."
                className="w-full border border-ink-border bg-ink px-3 py-2 text-xs text-parchment"
              />
              <button
                type="submit"
                className="border border-bronze/60 bg-plum/45 px-4 py-2 text-xs font-medium text-parchment"
              >
                Save Location
              </button>
            </form>

            <form
              onSubmit={handleAddTimeline}
              className="space-y-3 border border-ink-border bg-ink-elevated/80 p-6"
            >
              <h2 className="font-serif text-2xl font-semibold text-parchment">
                Add Timeline Chronicle Entry
              </h2>
              <input
                required
                type="text"
                value={eraLabel}
                onChange={(e) => setEraLabel(e.target.value)}
                placeholder="Era or date (e.g., Third Tide Era)"
                className="w-full border border-ink-border bg-ink px-3 py-2 text-xs text-parchment"
              />
              <textarea
                required
                rows={2}
                value={eraEvent}
                onChange={(e) => setEraEvent(e.target.value)}
                placeholder="Historical event or turning point..."
                className="w-full border border-ink-border bg-ink px-3 py-2 text-xs text-parchment"
              />
              <button
                type="submit"
                className="border border-bronze/60 bg-plum/45 px-4 py-2 text-xs font-medium text-parchment"
              >
                Add to Timeline
              </button>
            </form>
          </div>

          <div className="space-y-6 border border-ink-border bg-ink-elevated/70 p-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-bronze-light">
                Live Atlas Preview
              </p>
              <h3 className="mt-1 font-serif text-3xl font-semibold text-parchment">
                {activeNovel.worldAtlas.worldName}
              </h3>
            </div>

            <div>
              <h4 className="font-serif text-xl font-semibold text-parchment">Locations</h4>
              <div className="mt-3 space-y-3">
                {activeNovel.worldAtlas.locations.map((loc) => (
                  <div key={loc.name} className="border border-ink-border bg-ink/60 p-3.5">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-bronze-light">
                      {loc.region}
                    </p>
                    <p className="font-serif text-lg font-semibold text-parchment">{loc.name}</p>
                    <p className="mt-1 text-xs text-parchment-muted">{loc.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-serif text-xl font-semibold text-parchment">Timeline</h4>
              <div className="mt-3 space-y-3">
                {activeNovel.worldAtlas.timeline.map((t, i) => (
                  <div key={i} className="border-l-2 border-bronze-light pl-3.5">
                    <p className="text-xs font-semibold text-bronze-light">{t.era}</p>
                    <p className="text-xs text-parchment-muted">{t.event}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. PUBLISHING & RIGHTS CHECKLIST */}
      {activeTab === "publishing" && (
        <div className="mt-8 max-w-3xl border border-ink-border bg-ink-elevated/80 p-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-bronze-light">
            Distribution & Rights Readiness
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-parchment">
            {activeNovel.title} · Edition Status: {activeNovel.origin}
          </h2>
          <p className="mt-2 text-xs text-parchment-muted">
            VEYL distinguishes original independent manuscripts from licensed editions and verified
            public-domain works so rights remain transparent.
          </p>

          <div className="mt-6 space-y-3 text-xs">
            {[
              "Original authorship or verified distribution license confirmed",
              "Chapter formatting and reading rhythm reviewed",
              "Spoiler boundaries and content notes verified",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 border border-ink-border bg-ink/60 p-3.5 text-parchment"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-bronze-light" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              showToast(`Release checklist verified for "${activeNovel.title}"`)
            }
            className="mt-6 border border-bronze bg-plum/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-parchment hover:border-bronze-light"
          >
            Confirm Release Readiness
          </button>
        </div>
      )}

      {/* 5. CREATE NEW NOVEL */}
      {activeTab === "new-work" && (
        <form
          onSubmit={handleCreateNovel}
          className="mt-8 max-w-2xl space-y-4 border border-ink-border bg-ink-elevated/80 p-6"
        >
          <h2 className="font-serif text-3xl font-semibold text-parchment">Start a New Novel</h2>
          <div>
            <label className="block text-xs text-parchment-muted">Novel Title *</label>
            <input
              required
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g., The Clockwork Orchard"
              className="mt-1 w-full border border-ink-border bg-ink px-3.5 py-2 text-sm text-parchment"
            />
          </div>
          <div>
            <label className="block text-xs text-parchment-muted">Subtitle</label>
            <input
              type="text"
              value={newSubtitle}
              onChange={(e) => setNewSubtitle(e.target.value)}
              placeholder="A brief evocative subtitle"
              className="mt-1 w-full border border-ink-border bg-ink px-3.5 py-2 text-sm text-parchment"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs text-parchment-muted">Genre</label>
              <select
                value={newGenre}
                onChange={(e) => setNewGenre(e.target.value)}
                className="mt-1 w-full border border-ink-border bg-ink px-3 py-2 text-xs text-parchment"
              >
                {GENRES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-parchment-muted">Atmosphere</label>
              <select
                value={newAtmosphere}
                onChange={(e) => setNewAtmosphere(e.target.value as Novel["atmosphere"])}
                className="mt-1 w-full border border-ink-border bg-ink px-3 py-2 text-xs text-parchment"
              >
                {ATMOSPHERES.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs text-parchment-muted">Synopsis</label>
            <textarea
              rows={4}
              value={newSynopsis}
              onChange={(e) => setNewSynopsis(e.target.value)}
              placeholder="What world awaits the reader?"
              className="mt-1 w-full border border-ink-border bg-ink px-3.5 py-2 text-sm text-parchment"
            />
          </div>
          <button
            type="submit"
            className="border border-bronze bg-plum/50 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-parchment hover:border-bronze-light"
          >
            Create Manuscript & Open Editor
          </button>
        </form>
      )}
    </div>
  );
}
