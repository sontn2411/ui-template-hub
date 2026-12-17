"use client";

import { Fragment, useId, useState, type CSSProperties } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useAnimation,
  type Easing,
} from "framer-motion";
import { Bell, CirclePlus, Heart, House, User } from "lucide-react";

const THEME_COLORS = [
  { name: "Periwinkle", color: "#a8c0ea" },
  { name: "Sage Mint", color: "#a2dad0" },
  { name: "Lavender", color: "#c5bce8" },
  { name: "Sky Blue", color: "#96d3ea" },
  { name: "Warm Sand", color: "#e8d5b5" },
];

const NAV1_TABS = [
  { id: 0, label: "Home", icon: House },
  { id: 1, label: "Favorites", icon: Heart },
  { id: 2, label: "Add", icon: CirclePlus },
  { id: 3, label: "Profile", icon: User },
  { id: 4, label: "Notifications", icon: Bell },
];

const NAV3_TABS = [
  { id: "home", name: "Home", Icon: House, color: "#fcd5f8" },
  { id: "heart", name: "Likes", Icon: Heart, color: "#ffd6e8" },
  { id: "plus", name: "Add", Icon: CirclePlus, color: "#e8d6ff" },
  { id: "user", name: "Profile", Icon: User, color: "#d6f0ff" },
  { id: "bell", name: "Alerts", Icon: Bell, color: "#fef0b8" },
];

const WAVE_TRANSITION = {
  duration: 0.95,
  times: [0, 0.15, 0.28, 0.65, 0.85, 1],
  ease: ["circOut", "easeIn", "easeOut", "easeOut", "easeInOut"] as Easing[],
};

const BUBBLE_TRANSITION = {
  duration: 0.95,
  times: [0, 0.28, 0.65, 0.85, 1],
  ease: ["circOut", "easeIn", "easeOut", "easeInOut"] as Easing[],
};

const COLOR_TRANSITION = { duration: 0.65, ease: "easeInOut" as const };

const NAV_V2_CSS = `
.navbars-v2-stage {
  --nav-bg: #1c1c1e;
  --icon-color: #8c8c8e;
  --active-color: #ff2a2a;
  position: relative;
  width: 100%;
  min-height: 100%;
  flex: 1;
  background-color: var(--bg-color, #a8c0ea);
  padding: 88px 16px 48px;
  box-sizing: border-box;
  transition: background-color 0.4s ease;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
.nv2-theme-picker {
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 8px;
  max-width: calc(100% - 32px);
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  padding: 6px 12px;
  border-radius: 30px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.6);
  z-index: 30;
}
.nv2-theme-label {
  font-size: 13px;
  font-weight: 600;
  color: #2b303d;
  margin-right: 4px;
}
.nv2-theme-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 20px;
  border: 1.5px solid transparent;
  background: rgba(255, 255, 255, 0.6);
  font-size: 12px;
  font-weight: 500;
  color: #2e3440;
  cursor: pointer;
  transition: all 0.2s ease;
}
.nv2-theme-btn:hover {
  background: #ffffff;
  transform: translateY(-1px);
}
.nv2-theme-btn.active {
  background: #ffffff;
  border-color: #2b303d;
  font-weight: 700;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
.nv2-theme-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.15);
}
.nv2-stack {
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 36px;
}

/* 1. Spotlight NavBar */
.nv2-spotlight-bar {
  background-color: var(--nav-bg);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  border-radius: 32px;
  height: 75px;
  width: 100%;
  max-width: 460px;
  box-shadow: 0 16px 36px rgba(20, 24, 40, 0.22);
  position: relative;
  overflow: hidden;
}
.nv2-spotlight-item {
  position: relative;
  width: 70px;
  height: 100%;
  background: transparent;
  border: none;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.nv2-spotlight-icon {
  color: var(--icon-color);
  transition: all 0.3s ease;
  z-index: 2;
}
.nv2-spotlight-icon.active {
  color: var(--active-color);
  filter: drop-shadow(0 0 12px rgba(255, 42, 42, 0.7));
  transform: scale(1.1);
}
.nv2-active-indicator {
  position: absolute;
  top: 0;
  left: 50%;
  margin-left: -18px;
  width: 36px;
  height: 5px;
  background-color: var(--active-color);
  border-bottom-left-radius: 6px;
  border-bottom-right-radius: 6px;
  box-shadow: 0 2px 10px rgba(255, 42, 42, 0.9);
  z-index: 3;
}
.nv2-spotlight-beam {
  position: absolute;
  top: 0;
  left: 50%;
  margin-left: -45px;
  width: 90px;
  height: 45px;
  background: linear-gradient(to bottom, rgba(255, 42, 42, 0.25) 0%, rgba(255, 42, 42, 0) 100%);
  clip-path: polygon(30% 0, 70% 0, 100% 100%, 0% 100%);
  z-index: 1;
  pointer-events: none;
}

/* 2. Curved Notch NavBar */
.nv2-curved-wrap {
  width: 100%;
  max-width: 480px;
  position: relative;
  display: flex;
  flex-direction: column;
  padding-top: 24px;
}
.nv2-curved-bar {
  background-color: #ffffff;
  position: relative;
  width: 100%;
  height: 78px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-bottom: 6px;
  box-sizing: border-box;
  border-radius: 36px;
  box-shadow: 0 16px 36px rgba(20, 24, 40, 0.14);
}
.nv2-curved-slider {
  position: absolute;
  top: 0;
  width: 20%;
  height: 100%;
  pointer-events: none;
  z-index: 10;
  display: flex;
  justify-content: center;
}
.nv2-notch-svg {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 92px;
  height: 34px;
  pointer-events: none;
}
.nv2-notch-fill {
  fill: var(--bg-color, #a8c0ea);
  transition: fill 0.3s ease;
}
.nv2-curved-bubble {
  position: absolute;
  top: -18px;
  left: 50%;
  transform: translateX(-50%);
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f73874 0%, #cb1d66 50%, #8c104e 100%);
  box-shadow:
    0 10px 22px rgba(203, 29, 102, 0.45),
    0 3px 8px rgba(0, 0, 0, 0.25),
    inset 0 1px 2px rgba(255, 255, 255, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
}
.nv2-curved-tabs {
  display: flex;
  width: 100%;
  height: 56px;
  align-items: center;
  position: relative;
  z-index: 5;
}
.nv2-curved-btn {
  flex: 1;
  height: 100%;
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  -webkit-tap-highlight-color: transparent;
}
.nv2-curved-icon {
  color: #1a1a1c;
  transition: opacity 0.2s ease, transform 0.25s ease;
}
.nv2-curved-btn:hover .nv2-curved-icon {
  transform: scale(1.12);
  color: #cb1d66;
}
.nv2-curved-btn.active .nv2-curved-icon {
  opacity: 0;
  transform: scale(0.6);
  pointer-events: none;
}
.nv2-home-indicator {
  width: 120px;
  height: 4.5px;
  background-color: #d6d7dc;
  border-radius: 10px;
  margin: 0 auto;
}

/* 3. Gooey Liquid Dock NavBar */
.nv2-gooey-wrap {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 76px 12px 16px;
  box-sizing: border-box;
  --dock-bg: #ffffff;
  --icon-inactive: #3b4252;
  --icon-active: #0f141e;
  --shadow-color: rgba(45, 49, 66, 0.14);
}
.nv2-gooey-dock-wrapper {
  position: relative;
  width: 100%;
  max-width: 460px;
  height: 80px;
  filter: drop-shadow(0 20px 40px var(--shadow-color));
}
.nv2-gooey-layer {
  position: absolute;
  top: -150px;
  left: 0;
  width: 100%;
  height: calc(100% + 150px);
  pointer-events: none;
}
.nv2-dock-base {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 80px;
  background-color: var(--dock-bg);
  border-radius: 32px;
}
.nv2-wave-base {
  position: absolute;
  bottom: 20px;
  width: 60px;
  height: 40px;
  background-color: var(--dock-bg);
  border-radius: 30px;
}
.nv2-liquid-bubble {
  position: absolute;
  bottom: 10px;
  width: 60px;
  height: 60px;
  background-color: var(--dock-bg);
  border-radius: 50%;
  will-change: transform;
}
.nv2-gooey-icons {
  position: absolute;
  inset: 0;
  z-index: 10;
}
.nv2-gooey-btn {
  position: absolute;
  top: 10px;
  width: 60px;
  height: 60px;
  background: transparent;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}
.nv2-gooey-icon-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  will-change: transform;
}
.nv2-gooey-label {
  font-size: 10px;
  font-weight: 600;
  margin-top: 4px;
  letter-spacing: 0.2px;
}
.nv2-gooey-dot {
  position: absolute;
  bottom: -12px;
  width: 5px;
  height: 5px;
  background-color: var(--icon-active);
  border-radius: 50%;
}
`;

function SpotlightNavBar() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <LayoutGroup>
      <nav className="nv2-spotlight-bar" aria-label="Spotlight Navigation Bar">
        {NAV1_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              aria-label={tab.label}
              aria-pressed={isActive}
              className="nv2-spotlight-item"
              onClick={() => setActiveTab(tab.id)}
            >
              {isActive && (
                <>
                  <motion.div
                    layoutId="nv2-active-indicator"
                    className="nv2-active-indicator"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                  <motion.div
                    layoutId="nv2-spotlight-beam"
                    className="nv2-spotlight-beam"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                </>
              )}
              <Icon
                className={`nv2-spotlight-icon ${isActive ? "active" : ""}`}
                size={26}
                strokeWidth={2}
              />
            </button>
          );
        })}
      </nav>
    </LayoutGroup>
  );
}

function CurvedNavBar() {
  const [activeTab, setActiveTab] = useState(0);
  const ActiveIcon = NAV1_TABS[activeTab].icon;

  return (
    <div className="nv2-curved-wrap">
      <nav className="nv2-curved-bar" aria-label="Curved Navigation Bar">
        <motion.div
          className="nv2-curved-slider"
          animate={{ left: `${activeTab * 20}%` }}
          transition={{ type: "spring", stiffness: 360, damping: 22, mass: 0.8 }}
        >
          <svg
            className="nv2-notch-svg"
            viewBox="0 0 92 34"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="nv2-notch-fill"
              d="M 0 0 C 22 0, 24 34, 46 34 C 68 34, 70 0, 92 0 Z"
            />
            <path
              d="M 0 0 C 22 0, 24 34, 46 34 C 68 34, 70 0, 92 0"
              fill="none"
              stroke="rgba(0, 0, 0, 0.05)"
              strokeWidth="1.2"
            />
          </svg>

          <div className="nv2-curved-bubble">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={activeTab}
                initial={{ scale: 0.4, y: 6, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.4, y: -4, opacity: 0, transition: { duration: 0.08 } }}
                transition={{ type: "spring", stiffness: 420, damping: 18, delay: 0.08 }}
                style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <ActiveIcon size={24} color="#ffffff" strokeWidth={2.4} />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="nv2-curved-tabs">
          {NAV1_TABS.map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                className={`nv2-curved-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
                aria-label={tab.label}
                aria-pressed={isActive}
              >
                <TabIcon className="nv2-curved-icon" size={24} strokeWidth={2} />
              </button>
            );
          })}
        </div>

        <div className="nv2-home-indicator" />
      </nav>
    </div>
  );
}

function GooeyDockNavBar() {
  const filterId = useId();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [clickCounts, setClickCounts] = useState<number[]>([0, 0, 0, 0, 0]);
  const dockControls = useAnimation();

  const dockColor = activeIndex === null ? "#ffffff" : NAV3_TABS[activeIndex].color;

  function handleSelectTab(index: number) {
    setActiveIndex(index);
    setClickCounts((prev) => prev.map((c, i) => (i === index ? c + 1 : c)));
    dockControls.start({
      maxWidth: ["460px", "390px", "480px", "450px", "460px"],
      transition: {
        duration: 0.95,
        times: [0, 0.28, 0.65, 0.85, 1],
        ease: ["circOut", "easeIn", "easeOut", "easeInOut"],
      },
    });
  }

  return (
    <div className="nv2-gooey-wrap">
      <motion.div className="nv2-gooey-dock-wrapper" animate={dockControls}>
        <svg style={{ width: 0, height: 0, position: "absolute" }} aria-hidden="true">
          <filter id={filterId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -12"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </svg>

        <div className="nv2-gooey-layer" style={{ filter: `url('#${filterId}')` }}>
          <motion.div
            className="nv2-dock-base"
            initial={false}
            animate={{ backgroundColor: dockColor }}
            transition={COLOR_TRANSITION}
          />

          {NAV3_TABS.map((tab, index) => {
            const isActive = activeIndex === index;
            const leftStyle = { left: `calc(${10 + index * 20}% - 30px)` };

            return (
              <Fragment key={`bubble-group-${tab.id}`}>
                <motion.div
                  key={`wave-${tab.id}-${clickCounts[index]}`}
                  className="nv2-wave-base"
                  initial={false}
                  animate={
                    isActive
                      ? {
                          y: [0, -55, 0, 30, -5, 0],
                          scaleY: [1, 2.5, 1, 0.6, 1.1, 1],
                          scaleX: [1, 0.55, 1, 1.3, 0.9, 1],
                          backgroundColor: dockColor,
                        }
                      : { y: 0, scaleY: 1, scaleX: 1, backgroundColor: dockColor }
                  }
                  transition={{
                    y: WAVE_TRANSITION,
                    scaleY: WAVE_TRANSITION,
                    scaleX: WAVE_TRANSITION,
                    backgroundColor: COLOR_TRANSITION,
                  }}
                  style={leftStyle}
                />
                <motion.div
                  key={`bubble-${tab.id}-${clickCounts[index]}`}
                  className="nv2-liquid-bubble"
                  initial={false}
                  animate={
                    isActive
                      ? { y: [0, -135, 15, -15, 0], backgroundColor: dockColor }
                      : { y: 0, backgroundColor: dockColor }
                  }
                  transition={{
                    ...BUBBLE_TRANSITION,
                    backgroundColor: COLOR_TRANSITION,
                  }}
                  style={leftStyle}
                />
              </Fragment>
            );
          })}
        </div>

        <nav className="nv2-gooey-icons" aria-label="Gooey Dock Navigation Bar">
          {NAV3_TABS.map((tab, index) => {
            const Icon = tab.Icon;
            const isActive = activeIndex === index;

            return (
              <button
                key={tab.id}
                type="button"
                className="nv2-gooey-btn"
                onClick={() => handleSelectTab(index)}
                aria-label={tab.name}
                aria-pressed={isActive}
                style={{ left: `calc(${10 + index * 20}% - 30px)` }}
              >
                <motion.div
                  key={`icon-${tab.id}-${clickCounts[index]}`}
                  initial={false}
                  animate={
                    isActive
                      ? {
                          y: [0, -135, 15, -15, 0],
                          scale: [1, 1.15, 0.8, 1.1, 1],
                          color: [
                            "var(--icon-inactive)",
                            "var(--icon-active)",
                            "var(--icon-active)",
                            "var(--icon-active)",
                            "var(--icon-active)",
                          ],
                        }
                      : { y: 0, scale: 1, color: "var(--icon-inactive)" }
                  }
                  transition={BUBBLE_TRANSITION}
                  className="nv2-gooey-icon-inner"
                >
                  <Icon
                    size={22}
                    strokeWidth={isActive ? 2.5 : 2}
                    color={isActive ? "var(--icon-active)" : "var(--icon-inactive)"}
                  />
                </motion.div>
                <motion.span
                  className="nv2-gooey-label"
                  animate={{ color: isActive ? "var(--icon-active)" : "var(--icon-inactive)" }}
                  transition={{ duration: 0.3 }}
                >
                  {tab.name}
                </motion.span>
                <motion.div
                  initial={false}
                  animate={{ scale: isActive ? 1 : 0, opacity: isActive ? 1 : 0 }}
                  transition={{ delay: 0.1 }}
                  className="nv2-gooey-dot"
                />
              </button>
            );
          })}
        </nav>
      </motion.div>
    </div>
  );
}

export default function NavigationBarsV2Demo() {
  const [bgColor, setBgColor] = useState(THEME_COLORS[0].color);

  return (
    <div
      className="navbars-v2-stage"
      style={{ "--bg-color": bgColor } as CSSProperties}
    >
      <style>{NAV_V2_CSS}</style>

      <div className="nv2-theme-picker">
        <span className="nv2-theme-label">BG Color:</span>
        {THEME_COLORS.map((theme) => (
          <button
            key={theme.name}
            type="button"
            className={`nv2-theme-btn ${bgColor === theme.color ? "active" : ""}`}
            onClick={() => setBgColor(theme.color)}
          >
            <span className="nv2-theme-dot" style={{ backgroundColor: theme.color }} />
            {theme.name}
          </button>
        ))}
      </div>

      <div className="nv2-stack">
        <SpotlightNavBar />
        <CurvedNavBar />
        <GooeyDockNavBar />
      </div>
    </div>
  );
}
