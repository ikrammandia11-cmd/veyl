import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-ink-border bg-ink-elevated/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-serif text-2xl font-semibold tracking-[0.26em] text-parchment">
              VEYL
            </p>
            <p className="mt-2 font-serif italic text-base text-bronze-light">
              Every story hides a world.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-parchment-muted">
              A digital reading room, worldbuilding atlas, studio for writers, and spoiler-aware
              literary circle. Open reading with no paywall friction.
            </p>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-parchment-dim">
              Explore & Read
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-parchment-muted">
              <li>
                <Link href="/discover" className="hover:text-parchment">
                  Discover Catalogue
                </Link>
              </li>
              <li>
                <Link href="/read/the-cartographer-of-glass/1" className="hover:text-parchment">
                  Private Reading Room
                </Link>
              </li>
              <li>
                <Link href="/novel/the-cartographer-of-glass" className="hover:text-parchment">
                  Sample World Atlas & Story DNA
                </Link>
              </li>
              <li>
                <Link href="/my/library" className="hover:text-parchment">
                  My VEYL Library
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-parchment-dim">
              Create & Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-parchment-muted">
              <li>
                <Link href="/studio" className="hover:text-parchment">
                  Author Studio Dashboard
                </Link>
              </li>
              <li>
                <Link href="/circle" className="hover:text-parchment">
                  VEYL Circle & Reading Clubs
                </Link>
              </li>
              <li>
                <Link href="/author/maren-solberg" className="hover:text-parchment">
                  Featured Author Profile
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-parchment">
                  Member Sign In / Register
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-parchment-dim">
              Editorial & Rights
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-parchment-muted">
              VEYL hosts original manuscripts, verified licensed editions, and curated public-domain
              works under transparent distribution terms.
            </p>
            <p className="mt-3 text-[11px] text-parchment-dim">
              © {new Date().getFullYear()} VEYL Literary Platform. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
