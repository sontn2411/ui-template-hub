"use client";

import { useState } from "react";

const NAV_LINKS = [
  { label: "Components", href: "#components" },
  { label: "Templates", href: "#templates" },
  { label: "Docs", href: "#docs" },
  { label: "Pricing", href: "#pricing" },
];

export default function NavbarDemo() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-900/8 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a
          href="#"
          className="flex items-center gap-2 font-semibold tracking-tight text-slate-950 dark:text-zinc-50"
        >
          <span className="flex size-7 items-center justify-center rounded-lg bg-violet-600 text-xs font-bold text-white">
            U
          </span>
          <span>UI Hub</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="#signin"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-900/5 dark:text-zinc-300 dark:hover:bg-white/10"
          >
            Sign in
          </a>
          <a
            href="#start"
            className="rounded-lg bg-slate-950 px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Get started
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="inline-flex size-9 items-center justify-center rounded-lg border border-slate-900/10 text-slate-700 hover:bg-slate-900/5 md:hidden dark:border-white/10 dark:text-zinc-200 dark:hover:bg-white/10"
        >
          <svg
            className="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-900/8 bg-white/95 px-4 py-3 md:hidden dark:border-white/10 dark:bg-zinc-950/95">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-900/5 dark:text-zinc-300 dark:hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2 border-t border-slate-900/8 pt-3 dark:border-white/10">
            <a
              href="#signin"
              className="rounded-lg border border-slate-900/10 px-3 py-2 text-center text-sm font-medium text-slate-700 dark:border-white/10 dark:text-zinc-300"
            >
              Sign in
            </a>
            <a
              href="#start"
              className="rounded-lg bg-slate-950 px-3 py-2 text-center text-sm font-medium text-white dark:bg-zinc-50 dark:text-zinc-950"
            >
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
