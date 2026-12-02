export type AtmosphereTag =
  | "Atmospheric"
  | "Mysterious"
  | "Melancholic"
  | "Suspenseful"
  | "Adventurous";

export type EditionOrigin = "VEYL Original" | "Licensed Edition";

export interface Chapter {
  number: number;
  title: string;
  readMinutes: number;
  summary: string;
  body: string[];
}

export interface WorldLocation {
  name: string;
  region: string;
  description: string;
}

export interface WorldTimelineEntry {
  era: string;
  event: string;
}

export interface CharacterEntry {
  id: string;
  name: string;
  role: string;
  portraitInitials: string;
  background: string;
  personality: string;
  relationships: string;
  firstAppearance: string;
  notes: string;
  isPublic: boolean;
}

export interface NovelReview {
  id: string;
  reviewer: string;
  handle: string;
  chapterReached: number;
  rating: number;
  quote: string;
  comment: string;
}

export interface Novel {
  slug: string;
  title: string;
  subtitle: string;
  authorName: string;
  authorUsername: string;
  genre: string;
  subgenre: string;
  atmosphere: AtmosphereTag;
  status: "Completed" | "Ongoing";
  origin: EditionOrigin;
  language: string;
  totalChapters: number;
  estimatedHours: number;
  readsCount: string;
  trendingRank?: string;
  featured?: boolean;
  coverPalette: {
    bgFrom: string;
    bgTo: string;
    accent: string;
    sigil: "prism" | "spire" | "tide" | "astrolabe" | "lantern" | "monolith";
  };
  synopsis: string;
  themes: string[];
  storyDna: {
    pacing: number;
    worldDepth: number;
    emotionalWeight: number;
    mysteryTension: number;
    proseDensity: string;
    perspective: string;
  };
  worldAtlas: {
    worldName: string;
    overview: string;
    locations: WorldLocation[];
    timeline: WorldTimelineEntry[];
  };
  characters: CharacterEntry[];
  chapters: Chapter[];
  reviews: NovelReview[];
}

export interface AuthorProfile {
  username: string;
  name: string;
  roleTitle: string;
  origin: string;
  bio: string;
  favouriteGenres: string[];
  followers: string;
  following: number;
  publishedCount: number;
  featuredQuote: string;
}

export interface ReadingBookmark {
  id: string;
  novelSlug: string;
  novelTitle: string;
  chapterNumber: number;
  chapterTitle: string;
  excerpt: string;
  note?: string;
  savedAt: string;
}

export interface CirclePost {
  id: string;
  type: "Announcement" | "New Chapter" | "Review" | "Club Thread";
  authorName: string;
  handle: string;
  novelSlug: string;
  novelTitle: string;
  chapterRef: number;
  spoilerChapter?: number;
  content: string;
  timestamp: string;
  likes: number;
  comments: { author: string; text: string; chapterSpoiler?: number }[];
}

export interface ReadingClub {
  id: string;
  name: string;
  novelSlug: string;
  novelTitle: string;
  host: string;
  members: number;
  currentPace: string;
  spoilerCapChapter: number;
  description: string;
}

export interface ReaderState {
  signedIn: boolean;
  userName: string;
  userHandle: string;
  userEmail: string;
  favouriteGenres: string[];
  savedSlugs: string[];
  history: Record<string, { chapter: number; progressPct: number; updatedAt: string }>;
  bookmarks: ReadingBookmark[];
  notes: Record<string, string>;
  likedPostIds: string[];
  followedHandles: string[];
  joinedClubIds: string[];
}
