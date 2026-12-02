"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookMarked, Feather, Menu, Search, Sparkles, User, X } from "lucide-react";
import { useVeyl } from "@/context/VeylContext";

export function Navbar() {
  const pathname = usePathname();
  const { state } = useVeyl();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/discover", label: "Discover", icon: Search },
    { href: "/discover?view=genres", label: "Genres", icon: Sparkles },
    { href: "/circle", label: "Circle", icon: BookMarked },
    { href: "/studio", label: "Studio", icon: Feather },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-ink-border/90 bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <span className="font-serif text-2xl font-semibold tracking-[0.28em] text-parchment transition-colors group-hover:text-bronze-light">
            VEYL
          </span>
          <span className="hidden h-4 w-[1px] bg-bronze/40 sm:inline-block" />
          <span className="hidden text-[10px] uppercase tracking-[0.22em] text-parchment-dim md:inline-block">
            Literary Archive
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href.split("?")[0];
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] transition-colors ${
                  active ? "text-bronze-light" : "text-parchment-muted hover:text-parchment"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/my/library"
            className="border border-ink-border px-3 py-1.5 text-xs tracking-wide text-parchment-muted transition hover:border-bronze/60 hover:text-parchment"
          >
            Library ({state.savedSlugs.length})
          </Link>
          <Link
            href={state.signedIn ? "/my/library" : "/login"}
            className="inline-flex items-center gap-1.5 border border-bronze/60 bg-plum/35 px-3.5 py-1.5 text-xs font-medium tracking-wide text-parchment transition hover:border-bronze-light hover:bg-plum/55"
          >
            <User className="h-3.5 w-3.5" />
            <span>{state.signedIn ? state.userName.split(" ")[0] : "Sign In"}</span>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center border border-ink-border text-parchment md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-ink-border bg-ink-elevated px-4 py-5 md:hidden">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-ink-border/60 pb-2.5 text-xs uppercase tracking-[0.18em] text-parchment"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-3 pt-2">
              <Link
                href="/my/library"
                onClick={() => setMobileOpen(false)}
                className="flex-1 border border-ink-border px-3 py-2 text-center text-xs text-parchment"
              >
                My Library ({state.savedSlugs.length})
              </Link>
              <Link
                href={state.signedIn ? "/my/library" : "/login"}
                onClick={() => setMobileOpen(false)}
                className="flex-1 border border-bronze/60 bg-plum/40 px-3 py-2 text-center text-xs text-parchment"
              >
                {state.signedIn ? state.userName : "Sign In"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
