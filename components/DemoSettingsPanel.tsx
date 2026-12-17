"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type CodeTab = "react" | "html";

export interface DemoVariantOption {
  label: string;
  href: string;
  active: boolean;
}

interface DemoSettingsPanelProps {
  title: string;
  reactCode: string;
  htmlCode: string;
  variants?: DemoVariantOption[];
}

export default function DemoSettingsPanel({
  title,
  reactCode,
  htmlCode,
  variants,
}: DemoSettingsPanelProps) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<CodeTab>("react");
  const [copied, setCopied] = useState(false);

  const activeCode = tab === "html" ? htmlCode : reactCode;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  async function handleCopy() {
    await navigator.clipboard.writeText(activeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Open code and settings"
        className="fixed bottom-4 left-4 z-[60] inline-flex items-center gap-2 rounded-full border border-slate-900/12 bg-white/85 px-3.5 py-2 text-xs font-medium text-slate-900 shadow-lg backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-white/15 dark:bg-zinc-900/85 dark:text-zinc-100 dark:hover:bg-zinc-900"
      >
        <svg
          className="size-4 text-violet-600 dark:text-violet-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        <span>Setting</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] bg-slate-950/25 backdrop-blur-[1px] dark:bg-black/45"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {open && (
        <aside
          role="dialog"
          aria-label={`${title} source code`}
          className="fixed inset-y-4 left-4 z-[60] flex w-[min(92vw,42rem)] flex-col overflow-hidden rounded-2xl border border-slate-900/12 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-white/15 dark:bg-zinc-950/95"
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-900/8 px-4 py-3 dark:border-white/10">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="rounded-lg border border-slate-900/10 px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-900/5 hover:text-slate-950 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-zinc-50"
              >
                Hub
              </Link>
              <span className="text-sm font-semibold text-slate-950 dark:text-zinc-50">
                {title}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div
                role="tablist"
                aria-label="Code format"
                className="inline-flex rounded-lg border border-slate-900/8 bg-slate-100/80 p-0.5 dark:border-white/10 dark:bg-zinc-900"
              >
                {(
                  [
                    { id: "react", label: "React" },
                    { id: "html", label: "HTML" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={tab === item.id}
                    onClick={() => setTab(item.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      tab === item.id
                        ? "bg-white text-slate-950 shadow-2xs dark:bg-zinc-800 dark:text-zinc-50"
                        : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="rounded-lg border border-slate-900/10 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                {copied ? "Copied" : "Copy"}
              </button>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close code panel"
                className="inline-flex size-7 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-900/5 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100"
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
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {variants && variants.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-900/8 px-4 py-2 dark:border-white/10">
              {variants.map((variant) => (
                <Link
                  key={variant.href}
                  href={variant.href}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    variant.active
                      ? "bg-violet-600 text-white"
                      : "border border-slate-900/10 text-slate-600 hover:bg-slate-900/5 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/10"
                  }`}
                >
                  {variant.label}
                </Link>
              ))}
            </div>
          )}

          <pre className="flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed text-slate-800 dark:text-zinc-200">
            <code>{activeCode}</code>
          </pre>
        </aside>
      )}
    </>
  );
}
