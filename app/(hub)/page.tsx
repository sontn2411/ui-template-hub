import { readFile } from "node:fs/promises";
import path from "node:path";
import ShowcaseModalGrid, {
  type ShowcaseCodeEntry,
} from "@/components/ShowcaseModalGrid";
import { TEMPLATE_SHOWCASE_ITEMS } from "@/registry/templates";
import { UI_SHOWCASE_ITEMS } from "@/registry/ui";

async function getAllShowcaseCode(): Promise<Record<string, ShowcaseCodeEntry>> {
  "use cache";
  const uiEntries = await Promise.all(
    UI_SHOWCASE_ITEMS.map(async (item) => {
      const dir = path.join(process.cwd(), "showcase", "ui", item.slug);
      const [reactCode, htmlCode] = await Promise.all([
        readFile(path.join(dir, "demo.tsx"), "utf8"),
        readFile(path.join(dir, "index.html"), "utf8"),
      ]);
      return [`ui:${item.slug}`, { reactCode, htmlCode }] as const;
    })
  );

  const templateEntries = await Promise.all(
    TEMPLATE_SHOWCASE_ITEMS.map(async (item) => {
      const dir = path.join(
        process.cwd(),
        "showcase",
        "templates",
        item.slug,
        item.variant
      );
      const [reactCode, htmlCode] = await Promise.all([
        readFile(path.join(dir, "demo.tsx"), "utf8"),
        readFile(path.join(dir, "index.html"), "utf8"),
      ]);
      return [`tpl:${item.slug}:${item.variant}`, { reactCode, htmlCode }] as const;
    })
  );

  return Object.fromEntries([...uiEntries, ...templateEntries]);
}

export default async function Home() {
  const codeMap = await getAllShowcaseCode();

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

      <ShowcaseModalGrid codeMap={codeMap} />
    </main>
  );
}
