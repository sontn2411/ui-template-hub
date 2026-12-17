"use client";

import { Fragment, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface SidebarMenuItem {
  id: string;
  label: string;
  index: number;
  iconKey: string;
  badge?: string;
}

interface SidebarSection {
  title: string;
  hasSearch: boolean;
  items: SidebarMenuItem[];
}

const SIDEBAR_SECTIONS: SidebarSection[] = [
  {
    title: "MENU",
    hasSearch: true,
    items: [
      { id: "home", label: "Home", index: 0, iconKey: "home" },
      { id: "play", label: "Continue watching", index: 1, iconKey: "play" },
      { id: "plus", label: "My List", index: 2, iconKey: "plus", badge: "7" },
      { id: "tv", label: "Series", index: 3, iconKey: "tv" },
      { id: "movies", label: "Movies", index: 4, iconKey: "movies" },
      { id: "games", label: "Games", index: 5, iconKey: "games" },
    ],
  },
  {
    title: "DISCOVERY",
    hasSearch: false,
    items: [
      { id: "discovery", label: "Releases", index: 6, iconKey: "discovery" },
      { id: "favorites", label: "Popular", index: 7, iconKey: "favorites" },
    ],
  },
  {
    title: "GENERAL",
    hasSearch: false,
    items: [
      { id: "settings", label: "Settings", index: 8, iconKey: "settings" },
      { id: "logout", label: "Log out", index: 9, iconKey: "logout" },
    ],
  },
];

function getDockIconScale(hoveredIndex: number | null, itemIndex: number) {
  if (hoveredIndex === null) return 1;
  const distance = Math.abs(hoveredIndex - itemIndex);
  if (distance === 0) return 1.25;
  if (distance === 1) return 1.12;
  if (distance === 2) return 1.04;
  return 1;
}

function SidebarMenuIcon({ iconKey }: { iconKey: string }) {
  const icons: Record<string, ReactNode> = {
    home: (
      <svg viewBox="0 0 24 24" width="20" height="20" className="sb-svg-icon" fill="currentColor" aria-hidden="true">
        <path d="M12 3.2L3.5 11h2.7v9a1 1 0 001 1h9.6a1 1 0 001-1v-9h2.7L12 3.2z M10.8 15.5h2.4c.5 0 .9.4.9.9v4.6h-4.2v-4.6c0-.5.4-.9.9-.9z" />
      </svg>
    ),
    play: (
      <div className="sb-badge-circle">
        <svg viewBox="0 0 24 24" width="9" height="9" fill="#ffffff" aria-hidden="true">
          <polygon points="7,4 20,12 7,20" />
        </svg>
      </div>
    ),
    plus: (
      <div className="sb-badge-circle">
        <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </div>
    ),
    tv: (
      <svg viewBox="0 0 24 24" width="19" height="19" className="sb-svg-icon" fill="currentColor" aria-hidden="true">
        <path d="M7.8 2.2a.9.9 0 011.2-.4l2.5 1.7 2.5-1.7a.9.9 0 011.2.4.9.9 0 01-.4 1.2L12.5 5h4.7A3.8 3.8 0 0121 8.8v8.4A3.8 3.8 0 0117.2 21H6.8A3.8 3.8 0 013 17.2V8.8A3.8 3.8 0 016.8 5h4.7L9 3.4a.9.9 0 01-.4-1.2zM6.8 6.8c-1.1 0-2 .9-2 2v8.4c0 1.1.9 2 2 2h10.4c1.1 0 2-.9 2-2V8.8c0-1.1-.9-2-2-2H6.8z" />
        <rect x="5.5" y="8" width="9.5" height="9" rx="1.5" fill="#ffffff" />
        <circle cx="17.5" cy="10" r="1.1" fill="#ffffff" />
        <circle cx="17.5" cy="13" r="1.1" fill="#ffffff" />
        <rect x="16.5" y="15.2" width="2" height="1.2" rx="0.5" fill="#ffffff" />
      </svg>
    ),
    movies: (
      <svg viewBox="0 0 24 24" width="19" height="19" className="sb-svg-icon" fill="currentColor" aria-hidden="true">
        <path d="M19.5 5.5l-2.4 2.4h-3.6l2.4-2.4h-3.4l-2.4 2.4H6.5l2.4-2.4H5.2c-1.2 0-2.2 1-2.2 2.2v10.6c0 1.2 1 2.2 2.2 2.2h13.6c1.2 0 2.2-1 2.2-2.2V7.7c0-1.2-1-2.2-2.2-2.2h-.7z M19 17.5c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-6.5c0-.6.4-1 1-1h12c.6 0 1 .4 1 1v6.5z" />
      </svg>
    ),
    games: (
      <svg viewBox="0 0 24 16" width="21" height="14" className="sb-svg-icon" fill="currentColor" aria-hidden="true">
        <path d="M18.5 1h-13C2.5 1 .5 3.5.5 6.8c0 3.8 2.3 8.2 5.5 8.2 2 0 3-1.8 3.8-3h4.4c.8 1.2 1.8 3 3.8 3 3.2 0 5.5-4.4 5.5-8.2C23.5 3.5 21.5 1 18.5 1zm-12 7.2H5.2V9.5H4v-1.3H2.8V7h1.2V5.7h1.2V7h1.3v1.2zm11.2.6a1 1 0 110-2 1 1 0 010 2zm2-2.2a1 1 0 110-2 1 1 0 010 2z" />
      </svg>
    ),
    discovery: (
      <svg viewBox="0 0 24 24" width="18" height="18" className="sb-svg-icon" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="8" y="3" width="13" height="13" rx="2.5" />
        <rect x="3" y="8" width="13" height="13" rx="2.5" fill="rgba(255,255,255,0.15)" />
      </svg>
    ),
    favorites: (
      <div className="sb-badge-circle">
        <svg viewBox="0 0 24 24" width="10" height="10" fill="#ffffff" aria-hidden="true">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      </div>
    ),
    settings: (
      <svg viewBox="0 0 24 24" width="17" height="17" className="sb-svg-icon" fill="currentColor" aria-hidden="true">
        <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.49.49 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 00-.48-.41h-3.84c-.24 0-.44.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6a3.6 3.6 0 110-7.2 3.6 3.6 0 010 7.2z" />
      </svg>
    ),
    logout: (
      <svg viewBox="0 0 24 24" width="17" height="17" className="sb-svg-icon" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
        <polyline points="10 17 5 12 10 7" />
        <line x1="5" y1="12" x2="15" y2="12" />
      </svg>
    ),
  };

  return <>{icons[iconKey] ?? null}</>;
}

const SIDEBAR_CSS = `
.sb-stage {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  min-height: 100%;
  flex: 1;
  background-color: #121316;
  padding: 24px 16px;
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.sb-container {
  position: relative;
  width: 74px;
  padding: 16px 0 20px;
  border-radius: 28px;
  box-sizing: border-box;
  user-select: none;
  z-index: 20;
  overflow: visible;
  background: linear-gradient(
    180deg,
    rgba(90, 93, 102, 0.38) 0%,
    rgba(55, 58, 66, 0.35) 25%,
    rgba(32, 34, 40, 0.42) 65%,
    rgba(20, 22, 26, 0.52) 100%
  );
  -webkit-backdrop-filter: blur(24px) saturate(180%) contrast(108%);
  backdrop-filter: blur(24px) saturate(180%) contrast(108%);
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-top: 1px solid rgba(255, 255, 255, 0.42);
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow:
    0 30px 60px -10px rgba(0, 0, 0, 0.6),
    0 12px 28px -6px rgba(0, 0, 0, 0.4),
    inset 0 1px 1px 0 rgba(255, 255, 255, 0.5),
    inset 0 0 14px 0 rgba(255, 255, 255, 0.05),
    inset 0 -1px 1px 0 rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
}
.sb-container::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 40%;
  border-radius: 28px 28px 0 0;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.06) 40%, transparent 100%);
  pointer-events: none;
  z-index: 1;
}
.sb-traffic-lights {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 14px;
  display: flex;
  gap: 5.5px;
  align-items: center;
  padding-left: 21px;
  margin-bottom: 10px;
  box-sizing: border-box;
}
.sb-dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; }
.sb-dot-red { background-color: #ff5f56; box-shadow: 0 0 4px rgba(255, 95, 86, 0.7); }
.sb-dot-yellow { background-color: #ffbd2e; box-shadow: 0 0 4px rgba(255, 189, 46, 0.7); }
.sb-dot-green { background-color: #27c93f; box-shadow: 0 0 4px rgba(39, 201, 63, 0.7); }
.sb-brand-wrapper {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 30px;
  display: flex;
  align-items: center;
  margin-bottom: 6px;
}
.sb-brand-collapsed { width: 100%; height: 100%; display: flex; justify-content: center; align-items: center; }
.sb-brand-logo { font-size: 26px; font-weight: 800; color: #fff; line-height: 1; letter-spacing: -0.5px; text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5); }
.sb-brand-expanded { width: 100%; height: 100%; display: flex; align-items: center; justify-content: space-between; padding: 0 16px 0 20px; box-sizing: border-box; }
.sb-expanded-title { font-size: 18px; font-weight: 700; color: #fff; letter-spacing: -0.3px; }
.sb-bell-btn { position: relative; display: flex; align-items: center; justify-content: center; color: #fff; cursor: pointer; margin-right: 4px; }
.sb-bell-badge {
  position: absolute;
  top: -4px;
  right: -5px;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: #e50914;
  color: #fff;
  font-size: 8.5px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 4px rgba(229, 9, 20, 0.6);
}
.sb-expand-btn {
  position: absolute;
  right: -9px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 7px rgba(0, 0, 0, 0.35);
  padding: 0;
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease;
  z-index: 10;
}
.sb-expand-btn:hover { transform: translateY(-50%) scale(1.15); box-shadow: 0 3px 10px rgba(0, 0, 0, 0.5); }
.sb-expand-btn:active { transform: translateY(-50%) scale(0.95); }
.sb-collapse-pill {
  position: absolute;
  left: calc(100% + 8px);
  top: 50%;
  transform: translateY(-50%);
  background: #ffffff;
  color: #dc2626;
  font-size: 11px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 12px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.3);
  white-space: nowrap;
  pointer-events: none;
  animation: sbFadeIn 0.2s ease forwards;
}
.sb-divider {
  position: relative;
  z-index: 2;
  height: 1px;
  margin: 8px 0;
  background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.15) 20%, rgba(255, 255, 255, 0.75) 50%, rgba(255, 255, 255, 0.15) 80%, transparent 100%);
  box-shadow: 0 0 8px 0.5px rgba(255, 255, 255, 0.35);
}
.sb-profile-section { position: relative; z-index: 2; width: 100%; height: 44px; display: flex; align-items: center; }
.sb-profile-card { width: 100%; height: 100%; display: flex; align-items: center; padding: 0 17px; cursor: pointer; box-sizing: border-box; }
.sb-avatar-wrapper {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid rgba(255, 255, 255, 0.32);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45), inset 0 1px 1px rgba(255, 255, 255, 0.4);
  overflow: hidden;
  flex-shrink: 0;
  background: linear-gradient(135deg, #e50914 0%, #6d28d9 100%);
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  transition: transform 0.2s ease, border-color 0.2s ease;
}
.sb-profile-card:hover .sb-avatar-wrapper { transform: scale(1.05); border-color: rgba(255, 255, 255, 0.65); }
.sb-profile-details { display: flex; flex-direction: column; margin-left: 12px; flex: 1; text-align: left; overflow: hidden; }
.sb-profile-name { font-size: 13.5px; font-weight: 600; color: #fff; line-height: 1.2; }
.sb-profile-switch { display: flex; align-items: center; gap: 4px; font-size: 9.5px; color: rgba(255, 255, 255, 0.6); margin-top: 2px; }
.sb-profile-chevron { color: rgba(255, 255, 255, 0.65); flex-shrink: 0; margin-left: 6px; }
.sb-search-row { width: 100%; height: 28px; display: flex; align-items: center; padding: 0 17px; gap: 10px; margin-bottom: 4px; box-sizing: border-box; }
.sb-menu-lozenge { position: relative; width: 40px; height: 26px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.sb-menu-lozenge::before {
  content: "";
  width: 13px;
  height: 7.5px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.26);
  border: 1px solid rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.3);
  transform: rotate(-25deg);
  position: absolute;
}
.sb-lozenge-dot { position: relative; z-index: 2; width: 3px; height: 3px; border-radius: 50%; background: #fff; box-shadow: 0 0 3px #fff; }
.sb-search-box {
  flex: 1;
  height: 26px;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  display: flex;
  align-items: center;
  padding: 0 10px;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.25);
  overflow: hidden;
}
.sb-search-input { background: transparent; border: none; outline: none; color: #fff; font-size: 10px; font-weight: 500; letter-spacing: 0.8px; width: 100%; padding: 0; }
.sb-search-input::placeholder { color: rgba(255, 255, 255, 0.45); font-size: 9.5px; font-weight: 600; }
.sb-section { position: relative; z-index: 2; width: 100%; display: flex; flex-direction: column; align-items: center; }
.sb-section-title {
  width: 100%;
  height: 16px;
  display: flex;
  align-items: center;
  font-size: 8.5px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.65);
  letter-spacing: 0.9px;
  text-transform: uppercase;
  margin-bottom: 4px;
  padding-left: 20px;
  box-sizing: border-box;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
}
.sb-container.collapsed .sb-section-title { justify-content: center; padding-left: 0; }
.sb-nav-list { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 3px; }
.sb-nav-item {
  position: relative;
  width: 100%;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 0 17px;
  background: transparent;
  border: none;
  outline: none;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.68);
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
  transition: color 0.15s ease, background-color 0.15s ease;
}
.sb-nav-item:hover { color: #fff; }
.sb-nav-icon-slot { width: 40px; height: 38px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.sb-dock-icon-wrapper { display: flex; align-items: center; justify-content: center; will-change: transform; pointer-events: none; }
.sb-nav-label { margin-left: 8px; font-size: 13px; font-weight: 500; color: rgba(255, 255, 255, 0.88); flex: 1; text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; letter-spacing: -0.1px; }
.sb-item-badge {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #e50914;
  color: #fff;
  font-size: 9.5px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: auto;
  box-shadow: 0 2px 6px rgba(229, 9, 20, 0.5);
  flex-shrink: 0;
}
.sb-nav-item.active { background: #e50914; color: #fff; }
.sb-nav-item.active .sb-nav-label { color: #fff; font-weight: 600; }
.sb-nav-item.active:hover { background: #f40a16; }
.sb-badge-circle {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.16);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.15s ease;
}
.sb-nav-item.active .sb-badge-circle { background: rgba(255, 255, 255, 0.22); }
.sb-nav-item:hover .sb-badge-circle { background: rgba(255, 255, 255, 0.28); }
.sb-svg-icon { display: block; }
.sb-container.collapsed .sb-nav-item[data-tooltip]::after {
  content: attr(data-tooltip);
  position: absolute;
  left: calc(100% + 14px);
  top: 50%;
  transform: translateY(-50%) translateX(-4px);
  background: rgba(18, 19, 22, 0.88);
  backdrop-filter: blur(12px);
  color: #fff;
  padding: 4px 9px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.18s ease, transform 0.18s ease;
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.55);
  z-index: 30;
}
.sb-container.collapsed .sb-nav-item[data-tooltip]::before {
  content: "";
  position: absolute;
  left: calc(100% + 8px);
  top: 50%;
  transform: translateY(-50%);
  border-width: 4px 6px 4px 0;
  border-style: solid;
  border-color: transparent rgba(18, 19, 22, 0.88) transparent transparent;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.18s ease;
  z-index: 30;
}
.sb-container.collapsed .sb-nav-item[data-tooltip]:hover::after { opacity: 1; transform: translateY(-50%) translateX(0); }
.sb-container.collapsed .sb-nav-item[data-tooltip]:hover::before { opacity: 1; }
@keyframes sbFadeIn {
  from { opacity: 0; transform: translateY(-50%) scale(0.9); }
  to { opacity: 1; transform: translateY(-50%) scale(1); }
}
`;

export function SidebarDemo({
  defaultExpanded = false,
}: {
  defaultExpanded?: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [activeId, setActiveId] = useState("home");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const dividerAnimate = { width: isExpanded ? 200 : 46 };
  const dividerTransition = { type: "spring" as const, stiffness: 380, damping: 32 };

  return (
    <div className="sb-stage">
      <style>{SIDEBAR_CSS}</style>

      <motion.aside
        className={`sb-container ${isExpanded ? "expanded" : "collapsed"}`}
        initial={false}
        animate={{ width: isExpanded ? 240 : 74 }}
        transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.8 }}
        aria-label="Main Navigation"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        <div className="sb-traffic-lights" aria-hidden="true">
          <span className="sb-dot sb-dot-red" />
          <span className="sb-dot sb-dot-yellow" />
          <span className="sb-dot sb-dot-green" />
        </div>

        <div className="sb-brand-wrapper">
          <AnimatePresence mode="wait">
            {isExpanded ? (
              <motion.div
                key="expanded-brand"
                className="sb-brand-expanded"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.2 }}
              >
                <span className="sb-expanded-title">SideBar UI</span>
                <div className="sb-bell-btn" title="4 notifications">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
                  </svg>
                  <span className="sb-bell-badge">4</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="collapsed-brand"
                className="sb-brand-collapsed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <div className="sb-brand-logo">S</div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            className="sb-expand-btn"
            onClick={() => setIsExpanded((v) => !v)}
            aria-label={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
            aria-expanded={isExpanded}
          >
            <svg viewBox="0 0 24 24" width="9" height="9" fill="none" stroke="#333" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {isExpanded ? (
                <polyline points="15 18 9 12 15 6" />
              ) : (
                <polyline points="9 18 15 12 9 6" />
              )}
            </svg>
            {isExpanded && <span className="sb-collapse-pill">Collapse</span>}
          </button>
        </div>

        <motion.div className="sb-divider" animate={dividerAnimate} transition={dividerTransition} />

        <div className="sb-profile-section">
          <div className="sb-profile-card" title="Dorian">
            <div className="sb-avatar-wrapper">D</div>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  className="sb-profile-details"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="sb-profile-name">Dorian</div>
                  <div className="sb-profile-switch">
                    <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 17h14M15 14l3 3-3 3M20 7H6M9 4L6 7l3 3" />
                    </svg>
                    <span>Switch account</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {isExpanded && (
              <svg className="sb-profile-chevron" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            )}
          </div>
        </div>

        <motion.div className="sb-divider" animate={dividerAnimate} transition={dividerTransition} />

        {SIDEBAR_SECTIONS.map((section, index) => (
          <Fragment key={section.title}>
            <div className="sb-section">
              {section.hasSearch && (
                <div className="sb-search-row">
                  <div className="sb-menu-lozenge">
                    <span className="sb-lozenge-dot" />
                  </div>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        className="sb-search-box"
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "100%" }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <input
                          type="text"
                          placeholder="SEARCH..."
                          className="sb-search-input"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              <span className="sb-section-title">{section.title}</span>
              <nav className="sb-nav-list">
                {section.items.map((item) => {
                  const isActive = activeId === item.id;
                  const scale = getDockIconScale(hoveredIndex, item.index);

                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`sb-nav-item ${isActive ? "active" : ""}`}
                      onClick={() => setActiveId(item.id)}
                      onMouseEnter={() => setHoveredIndex(item.index)}
                      aria-label={item.label}
                      aria-current={isActive ? "page" : undefined}
                      data-tooltip={isExpanded ? undefined : item.label}
                    >
                      <div className="sb-nav-icon-slot">
                        <motion.div
                          className="sb-dock-icon-wrapper"
                          animate={{ scale }}
                          transition={{ type: "spring", stiffness: 420, damping: 24 }}
                        >
                          <SidebarMenuIcon iconKey={item.iconKey} />
                        </motion.div>
                      </div>
                      {isExpanded && (
                        <span className="sb-nav-label">{item.label}</span>
                      )}
                      {isExpanded && item.badge && (
                        <span className="sb-item-badge">{item.badge}</span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
            {index < SIDEBAR_SECTIONS.length - 1 && (
              <motion.div
                className="sb-divider"
                animate={dividerAnimate}
                transition={dividerTransition}
              />
            )}
          </Fragment>
        ))}
      </motion.aside>
    </div>
  );
}

export default SidebarDemo;
