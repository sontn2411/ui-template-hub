"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from "framer-motion";
import { Lock, Mail, User } from "lucide-react";

const PULL_THRESHOLD_PX = 30;

// Deterministic positions/timings avoid SSR vs client hydration mismatch
const FIREFLIES = Array.from({ length: 18 }, (_, i) => {
  const stepX = (offset: number) => `${(i * 37 + offset * 29 + 11) % 94 + 3}%`;
  const stepY = (offset: number) => `${(i * 53 + offset * 31 + 17) % 88 + 6}%`;
  const x0 = stepX(0);
  const y0 = stepY(0);

  return {
    id: i,
    x: [x0, stepX(1), stepX(2), stepX(3), stepX(4), x0],
    y: [y0, stepY(1), stepY(2), stepY(3), stepY(4), y0],
    delay: ((i * 7) % 30) / 10,
    duration: 35 + (i % 7) * 5,
    size: 3 + (i % 4),
  };
});

const LAMP_CSS = `
.lamp-room {
  position: relative;
  width: 100%;
  min-height: 100%;
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  background-color: #050505;
  color: #ffffff;
  transition: background-color 0.8s ease;
  overflow: hidden;
}
.lamp-room.on {
  background-color: #111111;
}
.lamp-glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);
}
.lamp-container {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 10;
  transform: scale(1.1);
  -webkit-tap-highlight-color: transparent;
}
.lamp-head {
  width: 140px;
  height: 50px;
  background: #151515;
  border-radius: 140px 140px 4px 4px;
  box-shadow: inset 0 2px 5px rgba(255, 255, 255, 0.1), 0 10px 20px rgba(0, 0, 0, 0.9);
  position: relative;
  z-index: 6;
  transition: box-shadow 0.4s ease;
  border-bottom: 2px solid #050505;
}
.lamp-room.on .lamp-head {
  box-shadow: inset 0 -3px 10px rgba(255, 220, 150, 0.4), inset 0 2px 5px rgba(255, 255, 255, 0.1);
}
.lamp-glow {
  position: absolute;
  top: 40px;
  width: 90px;
  height: 20px;
  background: #ffffff;
  border-radius: 50%;
  box-shadow: 0 0 40px 20px rgba(255, 230, 150, 0.9), 0 0 80px 40px rgba(255, 200, 100, 0.6);
  opacity: 0;
  transition: opacity 0.4s ease-in-out;
  z-index: 5;
  pointer-events: none;
}
.lamp-room.on .lamp-glow {
  opacity: 1;
}
.lamp-light-beam {
  position: absolute;
  top: 45px;
  width: 500px;
  height: 350px;
  clip-path: polygon(40% 0, 60% 0, 100% 100%, 0 100%);
  background: linear-gradient(to bottom, rgba(255, 230, 140, 0.8) 0%, rgba(255, 200, 80, 0.2) 60%, transparent 100%);
  opacity: 0;
  transition: opacity 0.4s ease-in-out;
  z-index: 3;
  pointer-events: none;
  filter: blur(8px);
}
.lamp-room.on .lamp-light-beam {
  opacity: 1;
}
.lamp-stem {
  width: 6px;
  height: 290px;
  background: linear-gradient(to right, #050505 0%, #2a2a2a 50%, #050505 100%);
  position: relative;
  z-index: 4;
  transition: background 0.4s ease;
}
.lamp-room.on .lamp-stem {
  background: linear-gradient(to right, #050505 0%, #2a2010 50%, #050505 100%);
  box-shadow: 0 0 10px rgba(255, 200, 100, 0.15);
}
.lamp-base {
  width: 100px;
  height: 16px;
  background: #151515;
  border-radius: 30px 30px 4px 4px;
  box-shadow: inset 0 2px 5px rgba(255, 255, 255, 0.1), 0 10px 20px rgba(0, 0, 0, 0.9);
  position: relative;
  z-index: 5;
  transition: box-shadow 0.4s ease;
  border-bottom: 2px solid #050505;
}
.lamp-room.on .lamp-base {
  box-shadow: inset 0 2px 6px rgba(255, 220, 150, 0.3), 0 10px 20px rgba(0, 0, 0, 0.9);
}
.lamp-desk-surface {
  position: absolute;
  bottom: -40px;
  width: 550px;
  height: 100px;
  background: radial-gradient(ellipse at center, rgba(255, 220, 120, 0.25) 0%, rgba(255, 180, 50, 0.05) 50%, transparent 70%);
  border-radius: 50%;
  opacity: 0;
  transition: opacity 0.4s ease-in-out;
  z-index: 1;
  pointer-events: none;
}
.lamp-room.on .lamp-desk-surface {
  opacity: 1;
}
.lamp-string-handle {
  width: 10px;
  height: 20px;
  background: linear-gradient(to bottom, #ebd17a, #aa8529);
  border-radius: 5px;
  box-shadow: inset 0 2px 3px rgba(255, 255, 255, 0.5), 0 3px 5px rgba(0, 0, 0, 0.7);
  touch-action: none;
}
.lamp-input {
  width: 100%;
  padding: 15px 16px 15px 46px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background-color: rgba(0, 0, 0, 0.4);
  color: #ffffff;
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.5);
}
.lamp-input:focus {
  border-color: rgba(255, 214, 0, 0.55);
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.5), 0 0 0 3px rgba(255, 214, 0, 0.15);
}
.lamp-oauth-btn {
  flex: 1;
  padding: 13px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background-color: rgba(255, 255, 255, 0.05);
  color: #ffffff;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
`;

export function LampLoginDemo({ defaultOn = false }: { defaultOn?: boolean }) {
  const [isOn, setIsOn] = useState(defaultOn);
  const [submitted, setSubmitted] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const stringPath = useTransform(
    [x, y],
    ([latestX, latestY]: number[]) => `M 0 0 L ${latestX} ${80 + latestY}`
  );

  function handleDragEnd(_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (info.offset.y > PULL_THRESHOLD_PX) {
      setIsOn((prev) => !prev);
    }
  }

  function handleHandleKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsOn((prev) => !prev);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className={`lamp-room ${isOn ? "on" : ""}`}>
      <style>{LAMP_CSS}</style>

      {/* Ambient glow */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: isOn ? 1 : 0,
          scale: isOn ? 1.5 : 0.5,
        }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{
          position: "absolute",
          top: "-30%",
          left: "0%",
          width: "1000px",
          height: "1000px",
          background:
            "radial-gradient(circle, rgba(255, 220, 100, 0.15) 0%, rgba(255, 214, 0, 0.05) 30%, rgba(0, 0, 0, 0) 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Firefly particles */}
      {isOn && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 15,
            overflow: "hidden",
          }}
        >
          {FIREFLIES.map((particle) => (
            <motion.div
              key={particle.id}
              initial={{ x: particle.x[0], y: particle.y[0], opacity: 0 }}
              animate={{
                opacity: [0.4, 1, 0.7, 1, 0.5, 1],
                x: particle.x,
                y: particle.y,
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: "easeInOut",
                opacity: {
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: particle.size,
                height: particle.size,
                backgroundColor: "#FFEA00",
                borderRadius: "50%",
                boxShadow:
                  "0 0 10px 3px rgba(255, 234, 0, 0.9), 0 0 20px rgba(255, 179, 0, 0.6)",
              }}
            />
          ))}
        </div>
      )}

      {/* Lamp column */}
      <div
        style={{
          flex: "1 1 320px",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "420px",
          zIndex: 5,
        }}
      >
        <div className="lamp-container">
          <div className="lamp-glow" />
          <div className="lamp-head" />
          <div className="lamp-light-beam" />
          <div className="lamp-stem" />
          <div className="lamp-base" />
          <div className="lamp-desk-surface" />

          <svg
            style={{
              position: "absolute",
              top: 45,
              left: "50%",
              marginLeft: 55,
              width: 2,
              height: 2,
              overflow: "visible",
              zIndex: 5,
              pointerEvents: "none",
            }}
            aria-hidden="true"
          >
            <motion.path
              d={stringPath}
              stroke="#333"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
          </svg>

          <motion.button
            type="button"
            aria-label={isOn ? "Pull cord to turn off lamp" : "Pull cord to turn on lamp"}
            aria-pressed={isOn}
            onKeyDown={handleHandleKeyDown}
            className="lamp-string-handle"
            style={{
              position: "absolute",
              top: 125,
              left: "50%",
              marginLeft: 49,
              border: "none",
              x,
              y,
              cursor: "grab",
              zIndex: 6,
            }}
            drag
            dragConstraints={{ top: 0, bottom: 0, left: 0, right: 0 }}
            dragElastic={{ top: 0, bottom: 0.6, left: 0.3, right: 0.3 }}
            dragTransition={{ bounceStiffness: 300, bounceDamping: 4 }}
            onDragEnd={handleDragEnd}
            whileTap={{ cursor: "grabbing" }}
          />
        </div>
      </div>

      {/* Login form column */}
      <div
        style={{
          flex: "1 1 380px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
          padding: "24px",
        }}
      >
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 50, filter: "blur(10px)" }}
          animate={
            isOn
              ? { opacity: 1, x: 0, filter: "blur(0px)", pointerEvents: "auto" }
              : { opacity: 0, x: 50, filter: "blur(10px)", pointerEvents: "none" }
          }
          transition={{
            duration: 0.6,
            delay: isOn ? 0.2 : 0,
            type: "spring",
            stiffness: 100,
          }}
          className="lamp-glass"
          style={{
            padding: "44px",
            borderRadius: "24px",
            width: "100%",
            maxWidth: "440px",
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "1px",
              background:
                "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 100%)",
            }}
          />

          <div style={{ textAlign: "center", marginBottom: "4px" }}>
            <h1
              style={{
                fontSize: "34px",
                fontWeight: 700,
                marginBottom: "8px",
                color: "#fff",
                letterSpacing: "-0.5px",
              }}
            >
              Welcome Back
            </h1>
            <p style={{ color: "#aaa", fontSize: "15px" }}>
              Enter your details to access your account
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ position: "relative" }}>
              <User
                size={18}
                color="#888"
                aria-hidden="true"
                style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)" }}
              />
              <input type="text" placeholder="Username" className="lamp-input" />
            </div>

            <div style={{ position: "relative" }}>
              <Mail
                size={18}
                color="#888"
                aria-hidden="true"
                style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)" }}
              />
              <input type="email" required placeholder="Email Address" className="lamp-input" />
            </div>

            <div style={{ position: "relative" }}>
              <Lock
                size={18}
                color="#888"
                aria-hidden="true"
                style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)" }}
              />
              <input type="password" required placeholder="Password" className="lamp-input" />
            </div>
          </div>

          <motion.button
            type="submit"
            whileHover={{
              scale: 1.02,
              backgroundColor: "#ffdc64",
              color: "#000",
              boxShadow: "0 0 20px rgba(255,220,100,0.4)",
            }}
            whileTap={{ scale: 0.98 }}
            style={{
              padding: "15px",
              borderRadius: "16px",
              border: "none",
              backgroundColor: "#ffd600",
              color: "#000",
              fontSize: "16px",
              fontWeight: 600,
              cursor: "pointer",
              marginTop: "8px",
            }}
          >
            {submitted ? "Signed In (Demo)" : "Sign In"}
          </motion.button>

          <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "4px 0" }}>
            <div style={{ flex: 1, height: "1px", backgroundColor: "rgba(255,255,255,0.1)" }} />
            <span style={{ color: "#888", fontSize: "12px", fontWeight: 500 }}>
              OR CONTINUE WITH
            </span>
            <div style={{ flex: 1, height: "1px", backgroundColor: "rgba(255,255,255,0.1)" }} />
          </div>

          <div style={{ display: "flex", gap: "14px" }}>
            <motion.button
              type="button"
              whileHover={{ scale: 1.04, backgroundColor: "rgba(255,255,255,0.15)" }}
              whileTap={{ scale: 0.96 }}
              className="lamp-oauth-btn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.66 15.63 16.88 16.8 15.71 17.58V20.35H19.28C21.36 18.43 22.56 15.6 22.56 12.25Z" fill="#4285F4" />
                <path d="M12 23C14.97 23 17.46 22.02 19.28 20.35L15.71 17.58C14.73 18.24 13.47 18.64 12 18.64C9.16 18.64 6.75 16.73 5.88 14.15H2.21V17C4.01 20.57 7.72 23 12 23Z" fill="#34A853" />
                <path d="M5.88 14.15C5.66 13.49 5.53 12.77 5.53 12C5.53 11.23 5.66 10.51 5.88 9.85V7H2.21C1.47 8.47 1.05 10.17 1.05 12C1.05 13.83 1.47 15.53 2.21 17L5.88 14.15Z" fill="#FBBC05" />
                <path d="M12 5.36C13.62 5.36 15.07 5.92 16.22 7.01L19.36 3.87C17.45 2.09 14.97 1 12 1C7.72 1 4.01 3.43 2.21 7L5.88 9.85C6.75 7.27 9.16 5.36 12 5.36Z" fill="#EA4335" />
              </svg>
              Google
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04, backgroundColor: "rgba(255,255,255,0.15)" }}
              whileTap={{ scale: 0.96 }}
              className="lamp-oauth-btn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.477 2 12C2 16.418 4.865 20.166 8.839 21.49C9.339 21.582 9.52 21.273 9.52 21.008C9.52 20.77 9.511 20.148 9.506 19.308C6.727 19.911 6.14 17.965 6.14 17.965C5.686 16.812 5.032 16.505 5.032 16.505C4.126 15.886 5.101 15.899 5.101 15.899C6.104 15.969 6.631 16.929 6.631 16.929C7.522 18.456 8.966 18.016 9.539 17.761C9.629 17.11 9.891 16.671 10.181 16.422C7.964 16.169 5.632 15.312 5.632 11.478C5.632 10.386 6.022 9.492 6.657 8.791C6.555 8.539 6.216 7.525 6.755 6.146C6.755 6.146 7.59 5.879 9.502 7.172C10.294 6.952 11.15 6.843 12 6.839C12.85 6.843 13.706 6.952 14.499 7.172C16.41 5.879 17.244 6.146 17.244 6.146C17.784 7.525 17.445 8.539 17.343 8.791C17.98 9.492 18.367 10.386 18.367 11.478C18.367 15.324 16.031 16.165 13.808 16.411C14.17 16.723 14.492 17.337 14.492 18.283C14.492 19.64 14.48 20.732 14.48 21.008C14.48 21.276 14.66 21.588 15.168 21.488C19.138 20.163 22 16.416 22 12C22 6.477 17.523 2 12 2Z"
                  fill="white"
                />
              </svg>
              GitHub
            </motion.button>
          </div>
        </motion.form>
      </div>

      {/* Pull hint */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: isOn ? 0 : 1, y: isOn ? -20 : 0 }}
        style={{
          position: "absolute",
          top: "12%",
          left: "18%",
          transform: "translateX(-50%)",
          color: "#777",
          fontSize: "16px",
          fontWeight: 500,
          pointerEvents: "none",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span>Pull the string to turn on the login form</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{
            width: "2px",
            height: "36px",
            background: "linear-gradient(to bottom, #777, transparent)",
          }}
        />
      </motion.div>
    </div>
  );
}

export default LampLoginDemo;
