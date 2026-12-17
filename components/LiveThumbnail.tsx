"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface LiveThumbnailProps {
  children: ReactNode;
  canvasWidth?: number;
}

export default function LiveThumbnail({
  children,
  canvasWidth = 1120,
}: LiveThumbnailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.25);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const next = el.clientWidth / canvasWidth;
      setScale((prev) => (Math.abs(prev - next) < 0.001 ? prev : next));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [canvasWidth]);

  const canvasHeight = Math.round(canvasWidth * 0.625);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-900/8 bg-slate-100/80 transform-gpu dark:border-white/10 dark:bg-zinc-950"
    >
      <div
        inert
        aria-hidden="true"
        className="pointer-events-none flex origin-top-left flex-col select-none"
        style={{
          width: canvasWidth,
          height: canvasHeight,
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
