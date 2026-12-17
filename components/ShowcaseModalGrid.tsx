"use client";

import { useEffect, useMemo, useState } from "react";
import DemoSettingsPanel from "@/components/DemoSettingsPanel";
import LiveThumbnail from "@/components/LiveThumbnail";
import { TEMPLATE_SHOWCASE_ITEMS } from "@/registry/templates";
import { UI_SHOWCASE_ITEMS } from "@/registry/ui";

export interface ShowcaseCodeEntry {
  reactCode: string;
  htmlCode: string;
}

interface ShowcaseModalGridProps {
  codeMap: Record<string, ShowcaseCodeEntry>;
}

export default function ShowcaseModalGrid({ codeMap }: ShowcaseModalGridProps) {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const cards = useMemo(
    () => [
      ...UI_SHOWCASE_ITEMS.map((item) => ({
        key: `ui:${item.slug}`,
        title: item.title,
        description: item.description,
        badge: null as string | null,
        canvasWidth: item.canvasWidth ?? 780,
        Preview: item.Component,
        Component: item.Component,
      })),
      ...TEMPLATE_SHOWCASE_ITEMS.map((item) => ({
        key: `tpl:${item.slug}:${item.variant}`,
        title: `Login · ${item.title}`,
        description: item.description,
        badge: "Template" as string | null,
        canvasWidth: 1120,
        Preview: item.Thumbnail ?? item.Component,
        Component: item.Component,
      })),
    ],
    []
  );

  const activeCard = useMemo(
    () => cards.find((c) => c.key === activeKey) ?? null,
    [cards, activeKey]
  );

  useEffect(() => {
    if (!activeCard) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveKey(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeCard]);

  const activeCode = activeCard ? codeMap[activeCard.key] : null;

  return (
    <>
      <section
        aria-label="Showcase list"
        className="mt-10 grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {cards.map((card) => (
          <article
            key={card.key}
            className="group relative flex flex-col justify-between rounded-2xl border border-slate-900/10 bg-white/65 p-4 backdrop-blur-md transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-violet-500 hover:border-violet-500/40 hover:bg-white/85 dark:border-white/10 dark:bg-zinc-950/55 dark:hover:border-violet-400/40 dark:hover:bg-zinc-900/75"
          >
            <div>
              <LiveThumbnail canvasWidth={card.canvasWidth}>
                <card.Preview />
              </LiveThumbnail>

              <h2 className="mt-3.5 text-sm font-semibold text-slate-950 group-hover:text-violet-600 dark:text-zinc-50 dark:group-hover:text-violet-400">
                <button
                  type="button"
                  onClick={() => setActiveKey(card.key)}
                  className="text-left focus:outline-none"
                >
                  <span className="absolute inset-0" aria-hidden="true" />
                  {card.title}
                </button>
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400">
                {card.description}
              </p>
            </div>

            <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-zinc-400">
              {card.badge && (
                <span className="rounded-md border border-violet-500/20 bg-violet-500/8 px-2 py-0.5 text-violet-700 dark:text-violet-300">
                  {card.badge}
                </span>
              )}
              <span className="rounded-md border border-slate-900/8 bg-white/70 px-2 py-0.5 dark:border-white/10 dark:bg-white/5">
                React
              </span>
              <span className="rounded-md border border-slate-900/8 bg-white/70 px-2 py-0.5 dark:border-white/10 dark:bg-white/5">
                HTML
              </span>
            </div>
          </article>
        ))}
      </section>

      {activeCard && activeCode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCard.title} demo`}
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-background font-sans text-foreground"
        >
          <activeCard.Component />
          <DemoSettingsPanel
            title={activeCard.title}
            reactCode={activeCode.reactCode}
            htmlCode={activeCode.htmlCode}
            onBack={() => setActiveKey(null)}
          />
        </div>
      )}
    </>
  );
}
