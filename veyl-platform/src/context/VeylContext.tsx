"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { INITIAL_CIRCLE_POSTS, NOVELS } from "@/data/novels";
import { CirclePost, Novel, ReaderState, ReadingBookmark } from "@/types/veyl";

const STORAGE_KEY = "veyl_platform_state_v1";

const DEFAULT_STATE: ReaderState = {
  signedIn: false,
  userName: "Guest Reader",
  userHandle: "@reader",
  userEmail: "",
  favouriteGenres: ["Speculative Fiction", "Gothic & Dark Fantasy"],
  savedSlugs: ["the-cartographer-of-glass", "letters-from-the-salt-caravan"],
  history: {
    "the-cartographer-of-glass": {
      chapter: 1,
      progressPct: 34,
      updatedAt: "Today",
    },
  },
  bookmarks: [
    {
      id: "bm-seed-1",
      novelSlug: "the-cartographer-of-glass",
      novelTitle: "The Cartographer of Glass",
      chapterNumber: 1,
      chapterTitle: "Chapter I — The Seventh Refraction",
      excerpt:
        "The sea withdrew from Oakhaven not with a roar, but with the slow, deliberate sigh of a heavy curtain drawn across stone.",
      note: "Opening rhythm sets the entire mood immediately.",
      savedAt: "Saved earlier",
    },
  ],
  notes: {
    "the-cartographer-of-glass-1": "Notice how the seventh lens reveals what isn't yet built.",
  },
  likedPostIds: [],
  followedHandles: ["@maren-solberg"],
  joinedClubIds: ["club-glass"],
};

interface VeylContextValue {
  state: ReaderState;
  novels: Novel[];
  circlePosts: CirclePost[];
  toastMessage: string | null;
  showToast: (msg: string) => void;
  toggleSavedNovel: (slug: string) => void;
  recordReadingProgress: (slug: string, chapter: number, progressPct: number) => void;
  addBookmark: (bookmark: Omit<ReadingBookmark, "id" | "savedAt">) => void;
  removeBookmark: (id: string) => void;
  saveChapterNote: (key: string, note: string) => void;
  toggleLikePost: (postId: string) => void;
  addCircleComment: (postId: string, text: string, spoilerChapter?: number) => void;
  createCirclePost: (post: Omit<CirclePost, "id" | "timestamp" | "likes" | "comments">) => void;
  toggleFollowHandle: (handle: string) => void;
  toggleJoinClub: (clubId: string) => void;
  signInUser: (payload: { name: string; email: string; favouriteGenres?: string[] }) => void;
  signOutUser: () => void;
  updateChapterBody: (slug: string, chapterNumber: number, newTitle: string, paragraphs: string[]) => void;
  addNewChapter: (slug: string, title: string) => void;
  addCharacterToNovel: (
    slug: string,
    char: {
      name: string;
      role: string;
      background: string;
      personality: string;
      relationships: string;
      firstAppearance: string;
      notes: string;
      isPublic: boolean;
    }
  ) => void;
  addLocationToWorld: (slug: string, name: string, region: string, description: string) => void;
  addTimelineEntryToWorld: (slug: string, era: string, event: string) => void;
  createNewNovelWork: (payload: {
    title: string;
    subtitle: string;
    genre: string;
    atmosphere: Novel["atmosphere"];
    synopsis: string;
  }) => Novel;
}

const VeylContext = createContext<VeylContextValue | null>(null);

export function VeylProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ReaderState>(DEFAULT_STATE);
  const [novels, setNovels] = useState<Novel[]>(NOVELS);
  const [circlePosts, setCirclePosts] = useState<CirclePost[]>(INITIAL_CIRCLE_POSTS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.state) setState((prev) => ({ ...prev, ...parsed.state }));
        if (parsed.novels && Array.isArray(parsed.novels) && parsed.novels.length > 0) {
          setNovels(parsed.novels);
        }
        if (parsed.circlePosts && Array.isArray(parsed.circlePosts) && parsed.circlePosts.length > 0) {
          setCirclePosts(parsed.circlePosts);
        }
      }
    } catch {
      // Ignore malformed storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ state, novels, circlePosts })
      );
    } catch {
      // Ignore storage quota limits
    }
  }, [state, novels, circlePosts, hydrated]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2800);
  };

  const toggleSavedNovel = (slug: string) => {
    setState((prev) => {
      const exists = prev.savedSlugs.includes(slug);
      const savedSlugs = exists
        ? prev.savedSlugs.filter((s) => s !== slug)
        : [slug, ...prev.savedSlugs];
      showToast(exists ? "Removed from My VEYL Library" : "Saved to My VEYL Library");
      return { ...prev, savedSlugs };
    });
  };

  const recordReadingProgress = (slug: string, chapter: number, progressPct: number) => {
    setState((prev) => ({
      ...prev,
      history: {
        ...prev.history,
        [slug]: {
          chapter,
          progressPct: Math.max(5, Math.min(100, progressPct)),
          updatedAt: "Just now",
        },
      },
    }));
  };

  const addBookmark = (bookmark: Omit<ReadingBookmark, "id" | "savedAt">) => {
    const newBm: ReadingBookmark = {
      ...bookmark,
      id: `bm-${Date.now()}`,
      savedAt: "Just now",
    };
    setState((prev) => ({
      ...prev,
      bookmarks: [newBm, ...prev.bookmarks],
    }));
    showToast("Passage bookmarked to your reading archive");
  };

  const removeBookmark = (id: string) => {
    setState((prev) => ({
      ...prev,
      bookmarks: prev.bookmarks.filter((b) => b.id !== id),
    }));
    showToast("Bookmark removed");
  };

  const saveChapterNote = (key: string, note: string) => {
    setState((prev) => ({
      ...prev,
      notes: { ...prev.notes, [key]: note },
    }));
    showToast("Private reading note saved");
  };

  const toggleLikePost = (postId: string) => {
    setState((prev) => {
      const liked = prev.likedPostIds.includes(postId);
      const likedPostIds = liked
        ? prev.likedPostIds.filter((id) => id !== postId)
        : [...prev.likedPostIds, postId];
      setCirclePosts((posts) =>
        posts.map((p) =>
          p.id === postId ? { ...p, likes: p.likes + (liked ? -1 : 1) } : p
        )
      );
      return { ...prev, likedPostIds };
    });
  };

  const addCircleComment = (postId: string, text: string, spoilerChapter = 1) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setCirclePosts((posts) =>
      posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  author: state.signedIn ? state.userName : "Guest Reader",
                  text: trimmed,
                  chapterSpoiler: spoilerChapter,
                },
              ],
            }
          : p
      )
    );
    showToast("Reply posted to VEYL Circle");
  };

  const createCirclePost = (
    post: Omit<CirclePost, "id" | "timestamp" | "likes" | "comments">
  ) => {
    const entry: CirclePost = {
      ...post,
      id: `post-${Date.now()}`,
      timestamp: "Just now",
      likes: 1,
      comments: [],
    };
    setCirclePosts((prev) => [entry, ...prev]);
    showToast("Published to VEYL Circle");
  };

  const toggleFollowHandle = (handle: string) => {
    setState((prev) => {
      const following = prev.followedHandles.includes(handle);
      const followedHandles = following
        ? prev.followedHandles.filter((h) => h !== handle)
        : [...prev.followedHandles, handle];
      showToast(following ? `Unfollowed ${handle}` : `Following ${handle}`);
      return { ...prev, followedHandles };
    });
  };

  const toggleJoinClub = (clubId: string) => {
    setState((prev) => {
      const joined = prev.joinedClubIds.includes(clubId);
      const joinedClubIds = joined
        ? prev.joinedClubIds.filter((id) => id !== clubId)
        : [...prev.joinedClubIds, clubId];
      showToast(joined ? "Left reading club" : "Joined reading club");
      return { ...prev, joinedClubIds };
    });
  };

  const signInUser = ({
    name,
    email,
    favouriteGenres,
  }: {
    name: string;
    email: string;
    favouriteGenres?: string[];
  }) => {
    const cleanName = name.trim() || "Clara Vane Reader";
    const handle = `@${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "member"}`;
    setState((prev) => ({
      ...prev,
      signedIn: true,
      userName: cleanName,
      userHandle: handle,
      userEmail: email.trim() || "reader@veyl.example",
      favouriteGenres: favouriteGenres && favouriteGenres.length > 0 ? favouriteGenres : prev.favouriteGenres,
    }));
    showToast(`Welcome to VEYL, ${cleanName}`);
  };

  const signOutUser = () => {
    setState((prev) => ({
      ...prev,
      signedIn: false,
      userName: "Guest Reader",
      userHandle: "@reader",
    }));
    showToast("Signed out — public reading remains open");
  };

  const updateChapterBody = (
    slug: string,
    chapterNumber: number,
    newTitle: string,
    paragraphs: string[]
  ) => {
    setNovels((prev) =>
      prev.map((novel) => {
        if (novel.slug !== slug) return novel;
        return {
          ...novel,
          chapters: novel.chapters.map((ch) =>
            ch.number === chapterNumber
              ? {
                  ...ch,
                  title: newTitle,
                  body: paragraphs.length > 0 ? paragraphs : [""],
                  readMinutes: Math.max(
                    3,
                    Math.ceil(paragraphs.join(" ").split(/\s+/).filter(Boolean).length / 190)
                  ),
                }
              : ch
          ),
        };
      })
    );
  };

  const addNewChapter = (slug: string, title: string) => {
    setNovels((prev) =>
      prev.map((novel) => {
        if (novel.slug !== slug) return novel;
        const nextNum = novel.chapters.length + 1;
        return {
          ...novel,
          totalChapters: nextNum,
          chapters: [
            ...novel.chapters,
            {
              number: nextNum,
              title: title.trim() || `Chapter ${nextNum} — Unfinished Draft`,
              readMinutes: 10,
              summary: "New manuscript chapter drafted in VEYL Studio.",
              body: [
                "The lanterns along the gallery were still unlit when the first draft began to take shape.",
              ],
            },
          ],
        };
      })
    );
    showToast("New chapter added to manuscript");
  };

  const addCharacterToNovel = (
    slug: string,
    char: {
      name: string;
      role: string;
      background: string;
      personality: string;
      relationships: string;
      firstAppearance: string;
      notes: string;
      isPublic: boolean;
    }
  ) => {
    const initials = char.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "CH";

    setNovels((prev) =>
      prev.map((novel) =>
        novel.slug === slug
          ? {
              ...novel,
              characters: [
                ...novel.characters,
                {
                  id: `char-${Date.now()}`,
                  portraitInitials: initials,
                  ...char,
                },
              ],
            }
          : novel
      )
    );
    showToast(`Added ${char.name} to Character Builder`);
  };

  const addLocationToWorld = (
    slug: string,
    name: string,
    region: string,
    description: string
  ) => {
    setNovels((prev) =>
      prev.map((novel) =>
        novel.slug === slug
          ? {
              ...novel,
              worldAtlas: {
                ...novel.worldAtlas,
                locations: [...novel.worldAtlas.locations, { name, region, description }],
              },
            }
          : novel
      )
    );
    showToast(`Added "${name}" to World Atlas`);
  };

  const addTimelineEntryToWorld = (slug: string, era: string, event: string) => {
    setNovels((prev) =>
      prev.map((novel) =>
        novel.slug === slug
          ? {
              ...novel,
              worldAtlas: {
                ...novel.worldAtlas,
                timeline: [...novel.worldAtlas.timeline, { era, event }],
              },
            }
          : novel
      )
    );
    showToast("Added timeline entry to World Atlas");
  };

  const createNewNovelWork = ({
    title,
    subtitle,
    genre,
    atmosphere,
    synopsis,
  }: {
    title: string;
    subtitle: string;
    genre: string;
    atmosphere: Novel["atmosphere"];
    synopsis: string;
  }) => {
    const slugBase = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const slug = `${slugBase || "untitled-world"}-${Date.now().toString().slice(-4)}`;
    const authorName = state.signedIn ? state.userName : "Maren Solberg";
    const authorUsername = state.signedIn
      ? state.userHandle.replace(/^@/, "")
      : "maren-solberg";

    const newNovel: Novel = {
      slug,
      title: title.trim() || "The Quiet Meridian",
      subtitle: subtitle.trim() || "An Original VEYL Manuscript",
      authorName,
      authorUsername,
      genre,
      subgenre: "Original Serial",
      atmosphere,
      status: "Ongoing",
      origin: "VEYL Original",
      language: "English",
      totalChapters: 1,
      estimatedHours: 4.0,
      readsCount: "120",
      coverPalette: {
        bgFrom: "#161520",
        bgTo: "#2B2233",
        accent: "#B2936B",
        sigil: "prism",
      },
      synopsis:
        synopsis.trim() ||
        "A new manuscript drafted in VEYL Studio, waiting for its first readers to step across the threshold.",
      themes: ["Discovery", "Memory", "Atmosphere"],
      storyDna: {
        pacing: 72,
        worldDepth: 85,
        emotionalWeight: 80,
        mysteryTension: 78,
        proseDensity: "Editorial & Atmospheric",
        perspective: "Third Person",
      },
      worldAtlas: {
        worldName: `${title.trim() || "New World"} Atlas`,
        overview: "Foundational setting notes created in Author Studio.",
        locations: [
          {
            name: "The First Threshold",
            region: "Outer Ward",
            description: "Where the opening chapter begins.",
          },
        ],
        timeline: [{ era: "Opening", event: "Manuscript initiated in VEYL Studio." }],
      },
      characters: [
        {
          id: `char-${Date.now()}`,
          name: "Lead Protagonist",
          role: "Central POV",
          portraitInitials: "LP",
          background: "Drafted in Studio Character Builder.",
          personality: "Curious and observant.",
          relationships: "To be expanded as chapters unfold.",
          firstAppearance: "Chapter 1",
          notes: "Initial character sketch.",
          isPublic: true,
        },
      ],
      chapters: [
        {
          number: 1,
          title: "Chapter I — Opening Pages",
          readMinutes: 10,
          summary: "First chapter written in VEYL Studio.",
          body: [
            "Every world starts with a single quiet detail: the sound of rain on slate, a key turning in a cold lock, or a horizon line just before dawn.",
          ],
        },
      ],
      reviews: [],
    };

    setNovels((prev) => [newNovel, ...prev]);
    showToast(`Created "${newNovel.title}" in Studio`);
    return newNovel;
  };

  return (
    <VeylContext.Provider
      value={{
        state,
        novels,
        circlePosts,
        toastMessage,
        showToast,
        toggleSavedNovel,
        recordReadingProgress,
        addBookmark,
        removeBookmark,
        saveChapterNote,
        toggleLikePost,
        addCircleComment,
        createCirclePost,
        toggleFollowHandle,
        toggleJoinClub,
        signInUser,
        signOutUser,
        updateChapterBody,
        addNewChapter,
        addCharacterToNovel,
        addLocationToWorld,
        addTimelineEntryToWorld,
        createNewNovelWork,
      }}
    >
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 border border-bronze/60 bg-ink-elevated/95 px-4 py-3 text-xs tracking-wide text-parchment shadow-2xl backdrop-blur-md"
        >
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-bronze-light" />
          {toastMessage}
        </div>
      )}
    </VeylContext.Provider>
  );
}

export function useVeyl() {
  const ctx = useContext(VeylContext);
  if (!ctx) throw new Error("useVeyl must be used within VeylProvider");
  return ctx;
}
