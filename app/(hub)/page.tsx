import Link from "next/link";
import { TEMPLATE_SHOWCASE_ITEMS } from "@/registry/templates";
import { UI_SHOWCASE_ITEMS } from "@/registry/ui";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center px-6 pt-6 pb-8 font-sans sm:pt-8">
      <section className="relative flex w-full max-w-3xl flex-col items-center text-center">
        {/* Top diamond </> badge with horizontal fading lines */}
        <div className="mb-4 flex items-center justify-center gap-4">
          <div className="flex flex-col items-end gap-1.5" aria-hidden="true">
            <span className="h-px w-14 bg-gradient-to-l from-violet-400/50 to-transparent sm:w-24" />
            <span className="h-px w-8 bg-gradient-to-l from-violet-400/30 to-transparent sm:w-14" />
          </div>
          <div className="flex size-10 rotate-45 items-center justify-center rounded-xl border border-violet-400/60 bg-white/50 shadow-xs backdrop-blur-[2px] dark:border-violet-400/40 dark:bg-violet-950/30">
            <svg
              className="size-5 -rotate-45 text-violet-500 dark:text-violet-300"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m8 9-3 3 3 3" />
              <path d="m16 9 3 3-3 3" />
              <path d="m13.5 7-3 10" />
            </svg>
          </div>

          <div className="flex flex-col items-start gap-1.5" aria-hidden="true">
            <span className="h-px w-14 bg-gradient-to-r from-violet-400/50 to-transparent sm:w-24" />
            <span className="h-px w-8 bg-gradient-to-r from-violet-400/30 to-transparent sm:w-14" />
          </div>
        </div>

        {/* Decorative 4-point star outline on the top right */}
        <svg
          className="pointer-events-none absolute top-4 right-2 hidden size-7 text-violet-500/75 sm:block md:right-6 dark:text-violet-400/75"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2.5 14.3 9.7 21.5 12l-7.2 2.3L12 21.5l-2.3-7.2L2.5 12l7.2-2.3Z" />
        </svg>

        <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl md:text-[3.5rem] md:leading-tight dark:text-zinc-50">
          UI Template{" "}
          <span className="bg-gradient-to-br from-violet-500 via-violet-600 to-indigo-600 bg-clip-text text-transparent dark:from-violet-400 dark:via-purple-400 dark:to-indigo-400">
            Hub
          </span>
        </h1>

        <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base dark:text-zinc-400">
          Collection of my handcrafted UI templates. Browse, preview and copy
          the code.
        </p>

        {/* Bottom fading divider with small star */}
        <div
          className="mt-4 flex items-center justify-center gap-3"
          aria-hidden="true"
        >
          <span className="h-px w-20 bg-gradient-to-l from-violet-400/45 to-transparent sm:w-28" />
          <svg
            className="size-3 text-violet-500 dark:text-violet-400"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2 14.6 9.4 22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6Z" />
          </svg>
          <span className="h-px w-20 bg-gradient-to-r from-violet-400/45 to-transparent sm:w-28" />
        </div>
      </section>

      <section
        aria-label="Showcase list"
        className="mt-10 grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {UI_SHOWCASE_ITEMS.map((item) => (
          <Link
            key={item.slug}
            href={`/components/${item.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-900/10 bg-white/65 p-4 backdrop-blur-md transition-colors hover:border-violet-500/40 hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-white/10 dark:bg-zinc-950/55 dark:hover:border-violet-400/40 dark:hover:bg-zinc-900/75"
          >
            <div>
              <div className="flex h-28 items-start justify-center rounded-xl border border-slate-900/8 bg-slate-50/70 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="flex w-full items-center justify-between rounded-lg border border-slate-900/8 bg-white/90 px-2.5 py-1.5 dark:border-white/10 dark:bg-zinc-900/90">
                  <span className="size-3.5 rounded bg-violet-600" />
                  <div className="flex gap-2">
                    <span className="h-1.5 w-6 rounded-full bg-slate-300 dark:bg-zinc-700" />
                    <span className="h-1.5 w-6 rounded-full bg-slate-300 dark:bg-zinc-700" />
                    <span className="h-1.5 w-6 rounded-full bg-slate-300 dark:bg-zinc-700" />
                  </div>
                  <span className="h-3.5 w-8 rounded bg-slate-900 dark:bg-zinc-100" />
                </div>
              </div>

              <h2 className="mt-3.5 text-sm font-semibold text-slate-950 group-hover:text-violet-600 dark:text-zinc-50 dark:group-hover:text-violet-400">
                {item.title}
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400">
                {item.description}
              </p>
            </div>

            <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-zinc-400">
              <span className="rounded-md border border-slate-900/8 bg-white/70 px-2 py-0.5 dark:border-white/10 dark:bg-white/5">
                React
              </span>
              <span className="rounded-md border border-slate-900/8 bg-white/70 px-2 py-0.5 dark:border-white/10 dark:bg-white/5">
                HTML
              </span>
            </div>
          </Link>
        ))}

        {TEMPLATE_SHOWCASE_ITEMS.map((item) => (
          <Link
            key={`${item.slug}-${item.variant}`}
            href={`/templates/${item.slug}/${item.variant}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-900/10 bg-white/65 p-4 backdrop-blur-md transition-colors hover:border-violet-500/40 hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-white/10 dark:bg-zinc-950/55 dark:hover:border-violet-400/40 dark:hover:bg-zinc-900/75"
          >
            <div>
              <div className="flex h-28 items-center justify-center overflow-hidden rounded-xl border border-slate-900/8 bg-slate-50/70 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                {item.variant === "split" ? (
                  <div className="grid h-full w-full grid-cols-2 overflow-hidden rounded-lg border border-slate-900/8 dark:border-white/10">
                    <div className="bg-zinc-900 p-2">
                      <span className="block size-2.5 rounded bg-violet-500" />
                    </div>
                    <div className="flex flex-col justify-center gap-1.5 bg-white px-2.5 dark:bg-zinc-950">
                      <span className="h-2 w-full rounded bg-slate-200 dark:bg-zinc-800" />
                      <span className="h-2 w-full rounded bg-slate-200 dark:bg-zinc-800" />
                      <span className="h-2.5 w-full rounded bg-violet-600" />
                    </div>
                  </div>
                ) : (
                  <div className="flex w-28 flex-col gap-1.5 rounded-lg border border-slate-900/8 bg-white p-2.5 dark:border-white/10 dark:bg-zinc-900">
                    <span className="mx-auto size-3 rounded bg-violet-600" />
                    <span className="h-2 w-full rounded bg-slate-200 dark:bg-zinc-800" />
                    <span className="h-2 w-full rounded bg-slate-200 dark:bg-zinc-800" />
                    <span className="h-2.5 w-full rounded bg-slate-900 dark:bg-zinc-100" />
                  </div>
                )}
              </div>

              <h2 className="mt-3.5 text-sm font-semibold text-slate-950 group-hover:text-violet-600 dark:text-zinc-50 dark:group-hover:text-violet-400">
                Login · {item.title}
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400">
                {item.description}
              </p>
            </div>

            <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-zinc-400">
              <span className="rounded-md border border-violet-500/20 bg-violet-500/8 px-2 py-0.5 text-violet-700 dark:text-violet-300">
                Template
              </span>
              <span className="rounded-md border border-slate-900/8 bg-white/70 px-2 py-0.5 dark:border-white/10 dark:bg-white/5">
                React
              </span>
              <span className="rounded-md border border-slate-900/8 bg-white/70 px-2 py-0.5 dark:border-white/10 dark:bg-white/5">
                HTML
              </span>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
