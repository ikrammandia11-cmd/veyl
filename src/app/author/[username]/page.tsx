"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, UserCheck, UserPlus } from "lucide-react";
import { AUTHORS } from "@/data/novels";
import { useVeyl } from "@/context/VeylContext";
import { NovelCard } from "@/components/NovelCard";

export default function AuthorProfilePage() {
  const params = useParams<{ username: string }>();
  const { novels, state, toggleFollowHandle } = useVeyl();

  const author =
    AUTHORS.find((a) => a.username === params?.username) || AUTHORS[0];
  const handle = `@${author.username}`;
  const isFollowing = state.followedHandles.includes(handle);
  const works = novels.filter((n) => n.authorUsername === author.username);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/discover"
        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-parchment-muted hover:text-parchment"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Discover</span>
      </Link>

      <div className="mt-6 border border-ink-border bg-ink-elevated/80 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-bronze-light">
              {author.roleTitle} · {author.origin}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
              {author.name}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-parchment-muted">
              {author.bio}
            </p>
            <p className="mt-4 font-serif italic text-lg text-parchment">
              “{author.featuredQuote}”
            </p>
          </div>

          <button
            type="button"
            onClick={() => toggleFollowHandle(handle)}
            className="inline-flex items-center gap-2 border border-bronze/60 bg-plum/40 px-4 py-2.5 text-xs font-medium text-parchment transition hover:border-bronze-light"
          >
            {isFollowing ? <UserCheck className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
            <span>{isFollowing ? "Following Author" : "Follow Author"}</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-ink-border pt-6 text-center sm:max-w-md sm:text-left">
          <div>
            <p className="font-serif text-2xl font-semibold text-parchment">{author.followers}</p>
            <p className="text-[11px] uppercase tracking-[0.14em] text-parchment-dim">Followers</p>
          </div>
          <div>
            <p className="font-serif text-2xl font-semibold text-parchment">
              {works.length || author.publishedCount}
            </p>
            <p className="text-[11px] uppercase tracking-[0.14em] text-parchment-dim">Works</p>
          </div>
          <div>
            <p className="font-serif text-2xl font-semibold text-parchment">{author.following}</p>
            <p className="text-[11px] uppercase tracking-[0.14em] text-parchment-dim">Following</p>
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="font-serif text-3xl font-semibold text-parchment">
          Published & Serial Works
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(works.length > 0 ? works : novels.slice(0, 2)).map((novel) => (
            <NovelCard key={novel.slug} novel={novel} />
          ))}
        </div>
      </section>
    </div>
  );
}
