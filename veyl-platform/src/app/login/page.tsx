"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useVeyl } from "@/context/VeylContext";
import { GENRES } from "@/data/novels";

export default function LoginPage() {
  const router = useRouter();
  const { state, signInUser, signOutUser } = useVeyl();
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [name, setName] = useState(state.signedIn ? state.userName : "");
  const [email, setEmail] = useState(state.userEmail || "");
  const [selectedGenres, setSelectedGenres] = useState<string[]>(state.favouriteGenres);

  const toggleGenre = (g: string) => {
    setSelectedGenres((prev) =>
      prev.includes(g) ? prev.filter((item) => item !== g) : [...prev, g]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signInUser({
      name: name || (mode === "register" ? "New Member" : "Clara Vane Reader"),
      email: email || "member@veyl.example",
      favouriteGenres: selectedGenres,
    });
    router.push("/my/library");
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-14 sm:px-6">
      <div className="border border-ink-border bg-ink-elevated/85 p-7 sm:p-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-bronze-light">
          VEYL Member Access
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-parchment">
          {state.signedIn ? "Your VEYL Membership" : "Welcome to VEYL"}
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-parchment-muted">
          Guest readers can read freely without an account. Creating a profile saves your
          library, reading circles, and Studio workspace across sessions.
        </p>

        {state.signedIn && (
          <div className="mt-6 border border-bronze/45 bg-ink/70 p-4 text-xs">
            <p className="text-parchment">
              Active member: <strong>{state.userName}</strong> ({state.userHandle})
            </p>
            <p className="mt-1 text-parchment-muted">Email: {state.userEmail}</p>
            <button
              type="button"
              onClick={signOutUser}
              className="mt-3 border border-ink-border px-3 py-1.5 text-parchment-muted hover:text-parchment"
            >
              Sign Out
            </button>
          </div>
        )}

        <div className="mt-6 flex gap-2 border-b border-ink-border pb-4 text-xs">
          <button
            type="button"
            onClick={() => setMode("signin")}
            className={`border px-4 py-1.5 ${
              mode === "signin"
                ? "border-bronze-light bg-plum/45 text-parchment"
                : "border-ink-border text-parchment-muted"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`border px-4 py-1.5 ${
              mode === "register"
                ? "border-bronze-light bg-plum/45 text-parchment"
                : "border-ink-border text-parchment-muted"
            }`}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs">
          <div>
            <label className="block text-parchment-muted">Display Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name or pen name"
              className="mt-1 w-full border border-ink-border bg-ink px-3.5 py-2.5 text-sm text-parchment focus:border-bronze focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-parchment-muted">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="mt-1 w-full border border-ink-border bg-ink px-3.5 py-2.5 text-sm text-parchment focus:border-bronze focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-parchment-muted">Favourite Genres (Optional)</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {GENRES.map((g) => {
                const active = selectedGenres.includes(g);
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => toggleGenre(g)}
                    className={`border px-2.5 py-1 text-[11px] ${
                      active
                        ? "border-bronze-light bg-plum/45 text-parchment"
                        : "border-ink-border bg-ink text-parchment-dim"
                    }`}
                  >
                    {g}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 w-full border border-bronze bg-plum/55 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-parchment hover:border-bronze-light"
          >
            {mode === "register" ? "Create VEYL Account" : "Enter VEYL"}
          </button>
        </form>
      </div>
    </div>
  );
}
