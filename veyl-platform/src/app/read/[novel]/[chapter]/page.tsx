"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  EyeOff,
  Eye,
  FileText,
  SlidersHorizontal,
} from "lucide-react";
import { useVeyl } from "@/context/VeylContext";

type ReaderTheme = "dark" | "sepia" | "light";
type ColumnWidth = "narrow" | "medium" | "wide";

export default function ReadingRoomPage() {
  const params = useParams<{ novel: string; chapter: string }>();
  const router = useRouter();
  const { novels, state, recordReadingProgress, addBookmark, saveChapterNote } = useVeyl();

  const novel = novels.find((n) => n.slug === params?.novel) || novels[0];
  const requestedNum = Number(params?.chapter || "1");
  const chapter =
    novel.chapters.find((c) => c.number === requestedNum) || novel.chapters[0];

  const [theme, setTheme] = useState<ReaderTheme>("dark");
  const [fontSerif, setFontSerif] = useState(true);
  const [fontSizePx, setFontSizePx] = useState(19);
  const [lineHeightVal, setLineHeightVal] = useState(1.85);
  const [columnWidth, setColumnWidth] = useState<ColumnWidth>("medium");
  const [controlsOpen, setControlsOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [fullscreenMinimal, setFullscreenMinimal] = useState(false);

  const noteKey = `${novel.slug}-${chapter.number}`;
  const [draftNote, setDraftNote] = useState(state.notes[noteKey] || "");

  useEffect(() => {
    setDraftNote(state.notes[noteKey] || "");
  }, [noteKey, state.notes]);

  useEffect(() => {
    const pct = Math.round((chapter.number / Math.max(1, novel.totalChapters)) * 100);
    recordReadingProgress(novel.slug, chapter.number, pct);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [novel.slug, chapter.number]);

  const themeClasses: Record<ReaderTheme, string> = {
    dark: "bg-[#111116] text-[#E9E0D4] border-[#2B2B38]",
    sepia: "bg-[#231D17] text-[#EFE5D5] border-[#4A3B2C]",
    light: "bg-[#F4EFE6] text-[#18171C] border-[#D8CEBE]",
  };

  const widthClasses: Record<ColumnWidth, string> = {
    narrow: "max-w-xl",
    medium: "max-w-2xl",
    wide: "max-w-4xl",
  };

  const goToChapter = (num: number) => {
    router.push(`/read/${novel.slug}/${num}`);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${themeClasses[theme]}`}>
      {/* Top Reading Room Bar */}
      <div className="sticky top-0 z-30 border-b border-current/15 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href={`/novel/${novel.slug}`}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs opacity-80 hover:opacity-100"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Dossier</span>
            </Link>
            <div className="truncate">
              <p className="truncate font-serif text-base font-semibold">{novel.title}</p>
              <p className="truncate text-[11px] opacity-70">{chapter.title}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() =>
                addBookmark({
                  novelSlug: novel.slug,
                  novelTitle: novel.title,
                  chapterNumber: chapter.number,
                  chapterTitle: chapter.title,
                  excerpt: chapter.body[0] || chapter.summary,
                })
              }
              title="Bookmark opening passage"
              className="inline-flex items-center gap-1 border border-current/20 px-2.5 py-1.5 text-xs opacity-85 hover:opacity-100"
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Bookmark</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setNotesOpen((prev) => !prev);
                setControlsOpen(false);
              }}
              title="Private reading notes"
              className="inline-flex items-center gap-1 border border-current/20 px-2.5 py-1.5 text-xs opacity-85 hover:opacity-100"
            >
              <FileText className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Notes</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setControlsOpen((prev) => !prev);
                setNotesOpen(false);
              }}
              title="Aa typography & theme controls"
              className="inline-flex items-center gap-1 border border-current/20 px-2.5 py-1.5 text-xs font-medium opacity-90 hover:opacity-100"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Aa</span>
            </button>

            <button
              type="button"
              onClick={() => setFullscreenMinimal((prev) => !prev)}
              title="Toggle distraction-free chrome"
              className="inline-flex items-center gap-1 border border-current/20 px-2.5 py-1.5 text-xs opacity-85 hover:opacity-100"
            >
              {fullscreenMinimal ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Aa Typography & Theme Drawer */}
        {controlsOpen && (
          <div className="border-t border-current/15 bg-ink-elevated/95 px-4 py-4 text-xs text-parchment">
            <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-parchment-dim">
                  Surface Theme
                </p>
                <div className="flex gap-2">
                  {(["dark", "sepia", "light"] as ReaderTheme[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTheme(t)}
                      className={`border px-2.5 py-1 capitalize ${
                        theme === t ? "border-bronze-light bg-plum/50" : "border-ink-border"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-parchment-dim">
                  Typeface
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setFontSerif(true)}
                    className={`border px-2.5 py-1 font-serif ${
                      fontSerif ? "border-bronze-light bg-plum/50" : "border-ink-border"
                    }`}
                  >
                    Serif
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontSerif(false)}
                    className={`border px-2.5 py-1 font-sans ${
                      !fontSerif ? "border-bronze-light bg-plum/50" : "border-ink-border"
                    }`}
                  >
                    Sans
                  </button>
                </div>
              </div>

              <div>
                <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-parchment-dim">
                  Text Size: {fontSizePx}px
                </p>
                <input
                  type="range"
                  min={16}
                  max={25}
                  value={fontSizePx}
                  onChange={(e) => setFontSizePx(Number(e.target.value))}
                  className="w-full accent-bronze-light"
                />
              </div>

              <div>
                <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-parchment-dim">
                  Column Width
                </p>
                <div className="flex gap-2">
                  {(["narrow", "medium", "wide"] as ColumnWidth[]).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setColumnWidth(w)}
                      className={`border px-2.5 py-1 capitalize ${
                        columnWidth === w ? "border-bronze-light bg-plum/50" : "border-ink-border"
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Private Margin Notes Drawer */}
        {notesOpen && (
          <div className="border-t border-current/15 bg-ink-elevated/95 px-4 py-4 text-xs text-parchment">
            <div className="mx-auto max-w-2xl">
              <label className="block text-[10px] uppercase tracking-[0.18em] text-bronze-light">
                Private Reading Note · {chapter.title}
              </label>
              <textarea
                rows={3}
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                placeholder="Write a quiet reflection or character observation..."
                className="mt-2 w-full border border-ink-border bg-ink p-3 text-xs text-parchment focus:border-bronze focus:outline-none"
              />
              <div className="mt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => saveChapterNote(noteKey, draftNote)}
                  className="border border-bronze/60 bg-plum/45 px-3.5 py-1.5 text-xs text-parchment hover:border-bronze-light"
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Centered Reading Column */}
      <article className={`mx-auto px-4 py-12 sm:px-6 ${widthClasses[columnWidth]}`}>
        {!fullscreenMinimal && (
          <div className="mb-10 border-b border-current/15 pb-6 text-center">
            <p className="text-[11px] uppercase tracking-[0.24em] opacity-65">
              {novel.title} · ~{chapter.readMinutes} min read
            </p>
            <h1 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
              {chapter.title}
            </h1>
            <p className="mt-2 text-xs opacity-70">{chapter.summary}</p>
          </div>
        )}

        <div
          className={`space-y-6 ${fontSerif ? "font-serif" : "font-sans"}`}
          style={{
            fontSize: `${fontSizePx}px`,
            lineHeight: lineHeightVal,
          }}
        >
          {chapter.body.map((para, i) => (
            <p key={i} className="first-letter:float-left first-letter:mr-2.5 first-letter:font-serif first-letter:text-4xl first-letter:font-semibold first-letter:leading-none">
              {para}
            </p>
          ))}
        </div>

        {/* Line Spacing Subtle Micro-Control */}
        {!fullscreenMinimal && (
          <div className="mt-12 flex items-center justify-between border-t border-current/15 pt-6 text-xs opacity-75">
            <span>Line cadence: {lineHeightVal.toFixed(2)}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLineHeightVal((v) => Math.max(1.5, Number((v - 0.15).toFixed(2))))}
                className="border border-current/25 px-2.5 py-1"
              >
                Tighter
              </button>
              <button
                type="button"
                onClick={() => setLineHeightVal((v) => Math.min(2.2, Number((v + 0.15).toFixed(2))))}
                className="border border-current/25 px-2.5 py-1"
              >
                Airier
              </button>
            </div>
          </div>
        )}

        {/* Chapter Stepper */}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-current/15 pt-6">
          <button
            type="button"
            disabled={chapter.number <= 1}
            onClick={() => goToChapter(chapter.number - 1)}
            className="inline-flex items-center gap-1.5 border border-current/25 px-4 py-2.5 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Previous Chapter</span>
          </button>

          <span className="text-xs opacity-70">
            Chapter {chapter.number} of {novel.chapters.length}
          </span>

          <button
            type="button"
            disabled={chapter.number >= novel.chapters.length}
            onClick={() => goToChapter(chapter.number + 1)}
            className="inline-flex items-center gap-1.5 border border-current/25 px-4 py-2.5 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-35"
          >
            <span>Next Chapter</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </article>
    </div>
  );
}
