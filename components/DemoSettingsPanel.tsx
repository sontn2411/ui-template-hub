"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, Code2, Copy, X } from "lucide-react";

type CodeTab = "react" | "html";

interface DemoSettingsPanelProps {
  title: string;
  reactCode: string;
  htmlCode: string;
  onBack?: () => void;
}

const TOKEN_REGEX =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(<\/?[A-Za-z][A-Za-z0-9.:-]*)|\b(import|export|from|default|function|const|let|var|return|if|else|for|while|type|interface|extends|async|await|true|false|null|undefined|new)\b|\b(\d+(?:\.\d+)?)\b/g;

function highlightCode(code: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;

  for (const match of code.matchAll(TOKEN_REGEX)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      nodes.push(code.slice(lastIndex, index));
    }

    const [text, comment, str, tag, keyword, num] = match;
    let className = "";
    if (comment) className = "italic text-slate-400 dark:text-zinc-500";
    else if (str) className = "text-emerald-600 dark:text-emerald-400";
    else if (tag) className = "text-sky-600 dark:text-sky-400";
    else if (keyword) className = "text-violet-600 dark:text-violet-400";
    else if (num) className = "text-amber-600 dark:text-amber-300";

    nodes.push(
      <span key={key++} className={className}>
        {text}
      </span>
    );
    lastIndex = index + text.length;
  }

  if (lastIndex < code.length) {
    nodes.push(code.slice(lastIndex));
  }

  return nodes;
}

export default function DemoSettingsPanel({
  title,
  reactCode,
  htmlCode,
  onBack,
}: DemoSettingsPanelProps) {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [tab, setTab] = useState<CodeTab>("react");
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeCode = useMemo(
    () => (tab === "html" ? htmlCode : reactCode).replace(/\r\n/g, "\n"),
    [tab, htmlCode, reactCode]
  );
  const lineCount = useMemo(() => activeCode.split("\n").length, [activeCode]);
  const highlighted = useMemo(
    () => (hasOpened ? highlightCode(activeCode) : null),
    [hasOpened, activeCode]
  );
  const fileName = tab === "html" ? "index.html" : "demo.tsx";

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open]);

  async function handleCopy() {
    await navigator.clipboard.writeText(activeCode);
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 1500);
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            key="code-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-slate-950/25 backdrop-blur-[1px] dark:bg-black/45"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={false}
        animate={{ x: open ? 0 : "-100%" }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-y-0 left-0 z-[60] flex w-[min(calc(100vw-5rem),56rem)]"
      >
        <div className="absolute top-1/2 left-full flex -translate-y-1/2 flex-col items-stretch gap-1.5">
          <button
            type="button"
            onClick={() => {
              setHasOpened(true);
              setOpen((v) => !v);
            }}
            aria-expanded={open}
            aria-label={open ? "Close source code" : "View source code"}
            className="inline-flex items-center gap-2 rounded-l-none rounded-r-lg border border-l-0 border-slate-900/12 bg-white/90 px-3 py-2.5 text-xs font-medium text-slate-900 shadow-lg backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-white/15 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:bg-zinc-900"
          >
            {open ? (
              <X
                className="size-4 text-violet-600 dark:text-violet-400"
                aria-hidden="true"
              />
            ) : (
              <Code2
                className="size-4 text-violet-600 dark:text-violet-400"
                aria-hidden="true"
              />
            )}
            <span>{open ? "Close" : "Code"}</span>
          </button>

          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to showcase list"
              className="inline-flex items-center gap-2 rounded-l-none rounded-r-lg border border-l-0 border-slate-900/12 bg-white/90 px-3 py-2.5 text-xs font-medium text-slate-900 shadow-lg backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-white/15 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:bg-zinc-900"
            >
              <ArrowLeft
                className="size-4 text-slate-500 dark:text-zinc-400"
                aria-hidden="true"
              />
              <span>Back</span>
            </button>
          ) : (
            <Link
              href="/"
              aria-label="Back to showcase list"
              className="inline-flex items-center gap-2 rounded-l-none rounded-r-lg border border-l-0 border-slate-900/12 bg-white/90 px-3 py-2.5 text-xs font-medium text-slate-900 shadow-lg backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-white/15 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:bg-zinc-900"
            >
              <ArrowLeft
                className="size-4 text-slate-500 dark:text-zinc-400"
                aria-hidden="true"
              />
              <span>Back</span>
            </Link>
          )}
        </div>

        <aside
          role="dialog"
          aria-label={`${title} source code`}
          aria-hidden={!open}
          inert={!open}
          className="flex h-full w-full flex-col overflow-hidden border-r border-slate-900/12 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-white/15 dark:bg-[#0d0f14]/98"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/8 px-4 py-3 dark:border-white/10">
            <div className="flex items-center gap-2.5">
              {onBack ? (
                <button
                  type="button"
                  onClick={onBack}
                  className="rounded-lg border border-slate-900/10 px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-900/5 hover:text-slate-950 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-zinc-50"
                >
                  Hub
                </button>
              ) : (
                <Link
                  href="/"
                  className="rounded-lg border border-slate-900/10 px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-900/5 hover:text-slate-950 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-zinc-50"
                >
                  Hub
                </Link>
              )}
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-900/10 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                {copied ? (
                  <Check className="size-3.5 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="size-3.5" aria-hidden="true" />
                )}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-b border-slate-900/8 bg-slate-50/80 px-4 py-1.5 font-mono text-[11px] text-slate-500 dark:border-white/8 dark:bg-white/[0.02] dark:text-zinc-400">
            <span>{fileName}</span>
            <span className="tabular-nums">{lineCount} lines</span>
          </div>

          <div className="flex-1 overflow-auto bg-slate-50 dark:bg-[#0d0f14]">
            <div className="flex min-w-max">
              <div
                aria-hidden="true"
                className="sticky left-0 select-none border-r border-slate-900/8 bg-slate-50 px-3 py-4 text-right font-mono text-xs leading-6 tabular-nums text-slate-400 dark:border-white/8 dark:bg-[#0d0f14] dark:text-zinc-600"
              >
                {Array.from({ length: lineCount }, (_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>

              <pre className="py-4 pr-6 pl-4 font-mono text-xs leading-6 text-slate-800 dark:text-zinc-200">
                <code>{highlighted}</code>
              </pre>
            </div>
          </div>
        </aside>
      </motion.div>
    </>
  );
}
