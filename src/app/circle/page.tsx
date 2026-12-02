"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, MessageCircle, ShieldAlert, Users } from "lucide-react";
import { useVeyl } from "@/context/VeylContext";
import { READING_CLUBS } from "@/data/novels";

export default function VeylCirclePage() {
  const {
    circlePosts,
    state,
    toggleLikePost,
    addCircleComment,
    createCirclePost,
    toggleJoinClub,
    toggleFollowHandle,
  } = useVeyl();

  const [maxSpoilerChapter, setMaxSpoilerChapter] = useState<number>(2);
  const [revealSpoilers, setRevealSpoilers] = useState<boolean>(false);
  const [newPostText, setNewPostText] = useState("");
  const [newPostSpoiler, setNewPostSpoiler] = useState(1);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const handlePublishPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;
    createCirclePost({
      type: "Club Thread",
      authorName: state.signedIn ? state.userName : "Guest Reader",
      handle: state.userHandle,
      novelSlug: "the-cartographer-of-glass",
      novelTitle: "The Cartographer of Glass",
      chapterRef: newPostSpoiler,
      spoilerChapter: newPostSpoiler,
      content: newPostText.trim(),
    });
    setNewPostText("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-ink-border pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-bronze-light">
            Literary Community & Reading Clubs
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            VEYL Circle
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-parchment-muted">
            Thoughtful conversations rooted in specific chapters, crafted worlds, and reading clubs—with
            spoiler boundaries to protect readers at earlier chapters.
          </p>
        </div>

        {/* Spoiler Boundary Bar */}
        <div className="flex flex-wrap items-center gap-3 border border-bronze/45 bg-ink-elevated p-3.5 text-xs">
          <ShieldAlert className="h-4 w-4 text-bronze-light" />
          <label className="text-parchment-muted">My Chapter Cap:</label>
          <select
            value={maxSpoilerChapter}
            onChange={(e) => setMaxSpoilerChapter(Number(e.target.value))}
            className="border border-ink-border bg-ink px-2 py-1 text-parchment"
          >
            <option value={1}>Up to Ch. 1</option>
            <option value={2}>Up to Ch. 2</option>
            <option value={3}>Up to Ch. 3+</option>
          </select>
          <button
            type="button"
            onClick={() => setRevealSpoilers((prev) => !prev)}
            className={`border px-2.5 py-1 ${
              revealSpoilers
                ? "border-bronze-light bg-plum/50 text-parchment"
                : "border-ink-border text-parchment-muted"
            }`}
          >
            {revealSpoilers ? "Showing All Spoilers" : "Shield Later Chapters"}
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Feed Column */}
        <div className="space-y-6 lg:col-span-7">
          <form
            onSubmit={handlePublishPost}
            className="border border-ink-border bg-ink-elevated/80 p-5"
          >
            <label className="block text-[11px] uppercase tracking-[0.18em] text-bronze-light">
              Start a Literary Note or Chapter Question
            </label>
            <textarea
              rows={3}
              value={newPostText}
              onChange={(e) => setNewPostText(e.target.value)}
              placeholder="Share a reflection on a scene, character, or worldbuilding detail..."
              className="mt-2 w-full border border-ink-border bg-ink p-3 text-xs text-parchment focus:border-bronze focus:outline-none"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-parchment-muted">
                <span>Spoiler tag:</span>
                <select
                  value={newPostSpoiler}
                  onChange={(e) => setNewPostSpoiler(Number(e.target.value))}
                  className="border border-ink-border bg-ink px-2 py-1 text-parchment"
                >
                  <option value={1}>Chapter 1</option>
                  <option value={2}>Chapter 2</option>
                  <option value={3}>Chapter 3</option>
                </select>
              </div>
              <button
                type="submit"
                className="border border-bronze bg-plum/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-parchment hover:border-bronze-light"
              >
                Post to Circle
              </button>
            </div>
          </form>

          {circlePosts.map((post) => {
            const isSpoiler =
              !revealSpoilers && (post.spoilerChapter || 1) > maxSpoilerChapter;
            const liked = state.likedPostIds.includes(post.id);
            const following = state.followedHandles.includes(post.handle);

            return (
              <article
                key={post.id}
                className="border border-ink-border bg-ink-elevated/75 p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-bronze-light">
                      {post.type} · Ch. {post.spoilerChapter || 1}
                    </span>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="font-serif text-lg font-semibold text-parchment">
                        {post.authorName}
                      </span>
                      <span className="text-xs text-parchment-dim">{post.handle}</span>
                      <button
                        type="button"
                        onClick={() => toggleFollowHandle(post.handle)}
                        className="ml-1 border border-ink-border px-2 py-0.5 text-[10px] text-parchment-muted hover:border-bronze/50 hover:text-parchment"
                      >
                        {following ? "Following" : "Follow"}
                      </button>
                    </div>
                  </div>
                  <span className="text-xs text-parchment-dim">{post.timestamp}</span>
                </div>

                <Link
                  href={`/novel/${post.novelSlug}`}
                  className="mt-2 inline-block text-xs text-bronze-light hover:underline"
                >
                  Novel: {post.novelTitle} →
                </Link>

                {isSpoiler ? (
                  <div className="mt-4 border border-bronze/40 bg-ink/80 p-4 text-xs text-parchment-muted">
                    <p className="font-medium text-parchment">
                      Spoiler Shielded (Tagged Chapter {post.spoilerChapter})
                    </p>
                    <p className="mt-1">
                      This entry references details past your Chapter {maxSpoilerChapter} boundary.
                    </p>
                    <button
                      type="button"
                      onClick={() => setRevealSpoilers(true)}
                      className="mt-2 underline text-bronze-light"
                    >
                      Reveal spoilers for this session
                    </button>
                  </div>
                ) : (
                  <p className="mt-4 text-sm leading-relaxed text-parchment">{post.content}</p>
                )}

                <div className="mt-5 flex items-center gap-5 border-t border-ink-border pt-4 text-xs text-parchment-muted">
                  <button
                    type="button"
                    onClick={() => toggleLikePost(post.id)}
                    className="inline-flex items-center gap-1.5 hover:text-parchment"
                  >
                    <Heart
                      className={`h-3.5 w-3.5 ${liked ? "fill-bronze-light text-bronze-light" : ""}`}
                    />
                    <span>{post.likes}</span>
                  </button>
                  <span className="inline-flex items-center gap-1.5">
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{post.comments.length} replies</span>
                  </span>
                </div>

                {/* Replies */}
                <div className="mt-4 space-y-2.5 border-t border-ink-border/70 pt-3">
                  {post.comments.map((c, idx) => (
                    <div key={idx} className="bg-ink/60 p-3 text-xs">
                      <span className="font-medium text-parchment">{c.author}:</span>{" "}
                      <span className="text-parchment-muted">{c.text}</span>
                    </div>
                  ))}
                  <div className="flex gap-2 pt-1">
                    <input
                      type="text"
                      value={replyDrafts[post.id] || ""}
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                      }
                      placeholder="Add a reply..."
                      className="flex-1 border border-ink-border bg-ink px-3 py-1.5 text-xs text-parchment focus:border-bronze focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        addCircleComment(post.id, replyDrafts[post.id] || "", post.spoilerChapter);
                        setReplyDrafts((prev) => ({ ...prev, [post.id]: "" }));
                      }}
                      className="border border-ink-border bg-ink-elevated px-3 py-1.5 text-xs text-parchment hover:border-bronze/60"
                    >
                      Reply
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Reading Clubs Sidebar */}
        <aside className="space-y-5 lg:col-span-5">
          <div className="border border-ink-border bg-ink-elevated/80 p-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-bronze-light">
              <Users className="h-4 w-4" />
              <span>Active Reading Clubs</span>
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-parchment">
              Shared Reading Salons
            </h2>

            <div className="mt-5 space-y-4">
              {READING_CLUBS.map((club) => {
                const joined = state.joinedClubIds.includes(club.id);
                return (
                  <div key={club.id} className="border border-ink-border bg-ink/60 p-4">
                    <div className="flex items-center justify-between text-[11px] text-bronze-light">
                      <span>{club.currentPace}</span>
                      <span>{club.members} members</span>
                    </div>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-parchment">
                      {club.name}
                    </h3>
                    <p className="text-xs text-parchment-dim">{club.host}</p>
                    <p className="mt-2 text-xs leading-relaxed text-parchment-muted">
                      {club.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleJoinClub(club.id)}
                      className={`mt-4 border px-3.5 py-1.5 text-xs font-medium transition ${
                        joined
                          ? "border-bronze-light bg-plum/50 text-parchment"
                          : "border-ink-border bg-ink-elevated text-parchment-muted hover:text-parchment"
                      }`}
                    >
                      {joined ? "Joined Club ✓" : "Join Reading Club"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
