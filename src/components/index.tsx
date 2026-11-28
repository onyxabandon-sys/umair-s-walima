"use client";

// Re-export VideoIntro components
export { VideoIntro, CoupleNamesHero } from "./VideoIntro";
export type { VideoIntroProps, VideoIntroColors } from "./VideoIntro";

import { motion, useReducedMotion } from "framer-motion";
import { useState, useEffect, useRef, type ReactNode, type JSX } from "react";

/* ========== THEME TYPE (alias for Theme) ========== */
import type { Theme } from "../data/templates";

export type TemplateTheme = Theme;

/* ========== SECTION WRAPPER ========== */
export function Section({
  theme,
  background,
  children,
  padding = "56px 24px",
}: {
  theme: TemplateTheme;
  background?: "background" | "cream";
  children: ReactNode;
  padding?: string;
}) {
  const bg = background === "cream" ? theme.surface : theme.base;
  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: bg, padding }}
    >
      <div style={{ maxWidth: 420, margin: "0 auto", textAlign: "center" }}>
        {children}
      </div>
    </section>
  );
}

/* ========== SECTION HEADING ========== */
export function SectionHeading({
  theme,
  icon,
  children,
  size = "default",
}: {
  theme: TemplateTheme;
  icon?: string;
  children: ReactNode;
  size?: "default" | "compact";
}) {
  return (
    <div style={{ textAlign: "center" }}>
      {icon && (
        <div
          style={{
            marginBottom: 16,
            display: "flex",
            justifyContent: "center",
            color: theme.accentLight,
          }}
        >
          <SectionIcon name={icon} color={theme.accentLight} />
        </div>
      )}
      <h2
        style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize:
            size === "compact"
              ? "clamp(1.65rem, 5.6vw, 2.35rem)"
              : "clamp(1.9rem, 6vw, 3rem)",
          fontWeight: 400,
          color: theme.accent,
          lineHeight: 1.2,
          marginBottom: 12,
        }}
      >
        {children}
      </h2>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          color: theme.accent,
        }}
      >
        <div
          style={{
            height: 1,
            width: 60,
            background: "linear-gradient(to right, transparent, currentColor)",
            opacity: 0.4,
          }}
        />
        <span style={{ fontSize: 12 }}>♥</span>
        <div
          style={{
            height: 1,
            width: 60,
            background: "linear-gradient(to left, transparent, currentColor)",
            opacity: 0.4,
          }}
        />
      </div>
    </div>
  );
}

/* ========== WAVE DIVIDER ========== */
export function WaveDivider({
  color,
  width = 60,
  height = 1,
  heartSize = 12,
}: {
  color: string;
  width?: number;
  height?: number;
  heartSize?: number;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        color,
      }}
    >
      <div
        style={{
          height,
          width,
          background: "linear-gradient(to right, transparent, currentColor)",
          opacity: 0.4,
        }}
      />
      <span style={{ fontSize: heartSize }}>♥</span>
      <div
        style={{
          height,
          width,
          background: "linear-gradient(to left, transparent, currentColor)",
          opacity: 0.4,
        }}
      />
    </div>
  );
}

/* ========== ICON COMPONENT ========== */
export function SectionIcon({
  name,
  color,
  size = 26,
}: {
  name: string;
  color?: string;
  size?: number;
}) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color || "currentColor",
    strokeWidth: 1.5,
  };
  const icons: Record<string, JSX.Element> = {
    clock: (
      <svg {...props}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    mappin: (
      <svg {...props}>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    car: (
      <svg {...props}>
        <path d="M14 16H9m10 0h3v-3.15a1 1 0 00-.84-1L19 11.5l-2.7-3.6a1 1 0 00-.8-.4H5.24a2 2 0 00-1.8 1.1l-.8 1.63A6 6 0 002 12.42V16h2M19 16a2 2 0 11-4 0M5 16a2 2 0 11-4 0" />
      </svg>
    ),
    gift: (
      <svg {...props}>
        <path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z" />
      </svg>
    ),
    envelope: (
      <svg {...props}>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 7l10 6 10-6" />
      </svg>
    ),
    calendar: (
      <svg {...props}>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
    heart: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    ),
  };
  return icons[name] || null;
}

/* ========== SCRATCH CARD ========== */

export function ScratchCard({
  theme,
  weddingDate,
  revealText = "Our forever begins",
  inviteText = "You're Invited!",
  scratchLabel = "Scratch to Reveal",
}: {
  theme: TemplateTheme;
  weddingDate: Date;
  revealText?: string;
  inviteText?: string;
  scratchLabel?: string;
}) {
  const [scratched, setScratched] = useState(false);
  const [blast, setBlast] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const sparksRef = useRef<
    Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      rot: number;
      vr: number;
    }>
  >([]);

  const lastPointRef = useRef<{
    x: number;
    y: number;
  } | null>(null);

  /*
   * Heart path.
   * The same path is used by the canvas clipping
   * so the scratch area follows the actual heart.
   */
  const HEART_PATH = `
    M100 180
    C100 180 22 132 22 78
    C22 46 44 26 70 26
    C84 26 96 36 100 48
    C104 36 116 26 130 26
    C156 26 178 46 178 78
    C178 132 100 180 100 180
    Z
  `;

  /*
   * Convert hex color to RGB components for canvas rgba() strings.
   */
  function hexToRgb(hex: string): { r: number; g: number; b: number } {
    const cleaned = hex.replace("#", "");
    const r = parseInt(cleaned.substring(0, 2), 16);
    const g = parseInt(cleaned.substring(2, 4), 16);
    const b = parseInt(cleaned.substring(4, 6), 16);
    return { r, g, b };
  }

  /*
   * Stable sparkle positions.
   * These won't change every time React renders.
   */
  const sparkleRef = useRef(
    Array.from({ length: 110 }, () => ({
      cx: 20 + Math.random() * 160,
      cy: 20 + Math.random() * 155,
      r: Math.random() * 1.5 + 0.3,
      opacity: Math.random() * 0.65 + 0.2,
    })),
  );

  /*
   * Draw the dark scratch foil.
   */
  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const heart = new Path2D(HEART_PATH);

    /*
     * Everything below is clipped to the heart.
     */
    ctx.save();

    ctx.scale(rect.width / 200, rect.height / 200);

    ctx.clip(heart);

    /*
     * THEME-BASED GRADIENT FOIL
     * Colors come from theme.scratch config
     */
    const scratch = theme.scratch!;
    const gradStart = scratch.gradStart;
    const gradMid = scratch.gradMid;
    const gradEnd = scratch.gradEnd;
    const sparkleColor = scratch.sparkle || "#e099a9";

    const gradient = ctx.createLinearGradient(25, 15, 175, 185);

    gradient.addColorStop(0, gradStart);
    gradient.addColorStop(0.5, gradMid);
    gradient.addColorStop(1, gradEnd);

    ctx.fillStyle = gradient;

    ctx.fillRect(0, 0, 200, 200);

    /*
     * Very subtle dark metallic texture.
     *
     * No white highlights.
     */
    const metallic = ctx.createLinearGradient(0, 0, 200, 200);

    metallic.addColorStop(0, "rgba(255,255,255,0.035)");

    metallic.addColorStop(0.25, "rgba(255,255,255,0)");

    metallic.addColorStop(0.5, "rgba(255,255,255,0.025)");

    metallic.addColorStop(0.72, "rgba(0,0,0,0.08)");

    metallic.addColorStop(1, "rgba(0,0,0,0.18)");

    ctx.fillStyle = metallic;

    ctx.fillRect(0, 0, 200, 200);

    /*
     * Fine foil texture (theme-based color).
     */
    const texRgb = theme.scratch!.textureRgb!;
    for (let i = 0; i < 1800; i++) {
      const x = Math.random() * 200;
      const y = Math.random() * 200;

      const alpha = Math.random() * 0.09 + 0.015;

      ctx.fillStyle = `rgba(
        ${texRgb.r},
        ${texRgb.g},
        ${texRgb.b},
        ${alpha}
      )`;

      ctx.fillRect(x, y, Math.random() * 1.1 + 0.2, Math.random() * 1.1 + 0.2);
    }

    /*
     * Theme-based sparkles overlaid on the foil.
     */
    const sparkleRgb = hexToRgb(sparkleColor);
    for (let i = 0; i < 90; i++) {
      const x = Math.random() * 200;
      const y = Math.random() * 200;
      const r = Math.random() * 1.1 + 0.25;

      ctx.fillStyle = `rgba(
        ${sparkleRgb.r},
        ${sparkleRgb.g},
        ${sparkleRgb.b},
        ${Math.random() * 0.18 + 0.04}
      )`;

      ctx.beginPath();

      ctx.arc(x, y, r, 0, Math.PI * 2);

      ctx.fill();
    }

    ctx.restore();

    /*
     * Elegant border around the dark heart.
     */
    ctx.save();

    ctx.scale(rect.width / 200, rect.height / 200);

    ctx.strokeStyle = theme.scratch!.border!;

    ctx.lineWidth = 1.4;

    ctx.stroke(heart);

    ctx.restore();
  }, [theme]);

  /*
   * Scratch the heart.
   */
  const scratch = (x: number, y: number) => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();

    /*
     * Convert screen coordinates to
     * the 200x200 heart coordinate system.
     */
    const scaleX = 200 / rect.width;

    const scaleY = 200 / rect.height;

    const sx = x * scaleX;
    const sy = y * scaleY;

    ctx.save();

    ctx.scale(rect.width / 200, rect.height / 200);

    /*
     * Erase the scratch coating.
     */
    ctx.globalCompositeOperation = "destination-out";

    /*
     * Soft scratch brush.
     */
    const gradient = ctx.createRadialGradient(sx, sy, 2, sx, sy, 14);

    gradient.addColorStop(0, "rgba(0,0,0,1)");

    gradient.addColorStop(0.55, "rgba(0,0,0,0.9)");

    gradient.addColorStop(0.8, "rgba(0,0,0,0.55)");

    gradient.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = gradient;

    ctx.beginPath();

    ctx.arc(sx, sy, 15, 0, Math.PI * 2);

    ctx.fill();

    /*
     * Stronger center of the scratch.
     */
    ctx.fillStyle = "rgba(0,0,0,0.7)";

    ctx.beginPath();

    ctx.arc(sx, sy, 8, 0, Math.PI * 2);

    ctx.fill();

    ctx.restore();
  };

  /*
   * Get mouse/touch position.
   */
  const getPos = (
    e: React.MouseEvent | React.TouchEvent,
    canvas: HTMLCanvasElement,
  ) => {
    const rect = canvas.getBoundingClientRect();

    if ("touches" in e) {
      const touch = e.touches[0];

      return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      };
    }

    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  /*
   * Check how much of the heart
   * has been scratched.
   */
  const checkProgress = () => {
    const canvas = canvasRef.current;

    if (!canvas || scratched) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    try {
      const rect = canvas.getBoundingClientRect();

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

      let transparent = 0;
      let totalHeartPixels = 0;

      /*
       * Only check pixels inside the heart.
       */
      for (let py = 0; py < canvas.height; py += 4) {
        for (let px = 0; px < canvas.width; px += 4) {
          const x = (px / dpr / rect.width) * 200;

          const y = (py / dpr / rect.height) * 200;

          /*
           * Approximate heart containment.
           */
          const normalizedX = (x - 100) / 80;

          const normalizedY = (y - 100) / 80;

          const heartEquation =
            Math.pow(
              normalizedX * normalizedX + normalizedY * normalizedY - 1,
              3,
            ) -
            normalizedX * normalizedX * Math.pow(normalizedY, 3);

          if (heartEquation <= 0) {
            totalHeartPixels++;

            const index = (py * canvas.width + px) * 4 + 3;

            if (imageData.data[index] < 40) {
              transparent++;
            }
          }
        }
      }

      /*
       * Reveal after 52% has been scratched.
       */
      if (totalHeartPixels > 0 && transparent / totalHeartPixels > 0.52) {
        setScratched(true);
        setBlast(true);

        const cx = rect.width / 2;

        const cy = rect.height / 2;

        const colors = [
          theme.scratch!.gradStart,
          theme.scratch!.gradMid,
          theme.scratch!.gradEnd,
          theme.accentLight,
          theme.scratch!.sparkle || "#fff",
          theme.accent,
        ];

        sparksRef.current = Array.from(
          {
            length: 75,
          },
          () => {
            const angle = Math.random() * Math.PI * 2;

            const speed = Math.random() * 7 + 2;

            return {
              x: cx,
              y: cy,

              vx: Math.cos(angle) * speed,

              vy: Math.sin(angle) * speed - 3,

              size: Math.random() * 4 + 2,

              color: colors[Math.floor(Math.random() * colors.length)],

              rot: Math.random() * 360,

              vr: (Math.random() - 0.5) * 20,
            };
          },
        );

        setTimeout(() => {
          setBlast(false);
        }, 1800);
      }
    } catch {
      // Canvas security/browser limitations.
    }
  };

  /*
   * Start scratching.
   */
  const handleStart = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();

    setIsDrawing(true);

    const canvas = canvasRef.current;

    if (!canvas) return;

    const point = getPos(e, canvas);

    lastPointRef.current = point;

    scratch(point.x, point.y);
  };

  /*
   * Continue scratching.
   */
  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || scratched) {
      return;
    }

    e.preventDefault();

    const canvas = canvasRef.current;

    if (!canvas) return;

    const point = getPos(e, canvas);

    const last = lastPointRef.current;

    /*
     * Draw between the previous and
     * current point so fast finger
     * movements don't leave gaps.
     */
    if (last) {
      const distance = Math.hypot(point.x - last.x, point.y - last.y);

      const steps = Math.max(1, Math.ceil(distance / 8));

      for (let i = 1; i <= steps; i++) {
        const x = last.x + ((point.x - last.x) * i) / steps;

        const y = last.y + ((point.y - last.y) * i) / steps;

        scratch(x, y);
      }
    } else {
      scratch(point.x, point.y);
    }

    lastPointRef.current = point;

    checkProgress();
  };

  const handleEnd = () => {
    setIsDrawing(false);

    lastPointRef.current = null;

    checkProgress();
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 340,
        margin: "0 auto",
        userSelect: "none",
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 12,
        }}
      >
        {!scratched ? (
          <>
            <p
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: "clamp(1.5rem, 5vw, 2rem)",
                color: theme.accent,
                margin: 0,
              }}
            >
              {scratchLabel}
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                marginTop: 5,
              }}
            >
              <div
                style={{
                  width: 45,
                  height: 1,
                  background: `linear-gradient(
                      to right,
                      transparent,
                      ${theme.accentLight}
                    )`,
                }}
              />

              <span
                style={{
                  color: theme.accent,
                  fontSize: 11,
                }}
              >
                ♥
              </span>

              <div
                style={{
                  width: 45,
                  height: 1,
                  background: `linear-gradient(
                      to left,
                      transparent,
                      ${theme.accentLight}
                    )`,
                }}
              />
            </div>
          </>
        ) : (
          <div
            style={{
              animation: "scFadeIn 0.7s ease forwards",
            }}
          >
            <p
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: "clamp(1.5rem, 4.5vw, 2.2rem)",
                color: theme.accent,
                margin: 0,
              }}
            >
              {revealText}
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                marginTop: 5,
              }}
            >
              <div
                style={{
                  height: 1,
                  width: 50,
                  background: `linear-gradient(
                      to right,
                      transparent,
                      ${theme.accentLight}
                    )`,
                }}
              />

              <span
                style={{
                  color: theme.accent,
                  fontSize: 10,
                }}
              >
                ♥
              </span>

              <div
                style={{
                  height: 1,
                  width: 50,
                  background: `linear-gradient(
                      to left,
                      transparent,
                      ${theme.accentLight}
                    )`,
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Heart */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "1 / 1",
          isolation: "isolate",
        }}
      >
        {/* Revealed heart */}
        <svg
          viewBox="0 0 200 200"
          width="100%"
          height="100%"
          style={{
            position: "absolute",
            inset: 0,
            overflow: "visible",
          }}
        >
          <defs>
            <radialGradient id="revealedHeart" cx="50%" cy="40%">
              <stop
                offset="0%"
                stopColor={theme.scratch!.patternFill!}
              />
              <stop
                offset="55%"
                stopColor={theme.accentLight}
              />
              <stop
                offset="100%"
                stopColor={theme.accentLight}
              />
            </radialGradient>
          </defs>

          <path
            d={HEART_PATH}
            fill="url(#revealedHeart)"
            stroke={scratched ? theme.scratch!.outline! : "transparent"}
            strokeWidth="2"
          />

          {scratched &&
            sparkleRef.current.map((s, i) => (
              <circle
                key={i}
                cx={s.cx}
                cy={s.cy}
                r={s.r}
                fill={theme.scratch!.sparkle || "#fff"}
                opacity={s.opacity}
              />
            ))}
        </svg>

        {/* Revealed content */}
        {scratched && (
          <div
            style={{
              position: "absolute",
              inset: "12% 12% 8%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              animation: "scHeartReveal 0.8s cubic-bezier(.2,.8,.2,1) forwards",
            }}
          >
            <p
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: "clamp(1.15rem, 3.5vw, 1.45rem)",
                color: theme.accent,
                margin: 0,
              }}
            >
              {inviteText}
            </p>

            <div
              style={{
                width: 35,
                height: 1,
                background: theme.accentLight,
                margin: "9px 0",
                opacity: 0.6,
              }}
            />

            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1rem, 3vw, 1.2rem)",
                fontWeight: 700,
                color: theme.accent,
                margin: 0,
                lineHeight: 1.3,
              }}
            >
              {weddingDate.toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>

            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(0.78rem, 2.3vw, 0.95rem)",
                color: theme.accent,
                margin: "5px 0 0",
              }}
            >
              {weddingDate.toLocaleDateString("en-US", {
                weekday: "long",
              })}
            </p>

            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(0.75rem, 2vw, 0.88rem)",
                color: theme.accentLight,
                letterSpacing: "0.08em",
                margin: "3px 0 0",
              }}
            >
              {weddingDate.toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
              })}
            </p>
          </div>
        )}

        {/* Scratch layer */}
        {!scratched && (
          <>
            <canvas
              ref={canvasRef}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                cursor: isDrawing ? "grabbing" : "grab",
                touchAction: "none",
                zIndex: 5,
              }}
              onMouseDown={handleStart}
              onMouseMove={handleMove}
              onMouseUp={handleEnd}
              onMouseLeave={handleEnd}
              onTouchStart={handleStart}
              onTouchMove={handleMove}
              onTouchEnd={handleEnd}
              onTouchCancel={handleEnd}
            />

            {/* Scratch hint */}
            {!isDrawing && (
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "52%",
                  transform: "translate(-50%, -50%)",
                  pointerEvents: "none",
                  zIndex: 6,
                  textAlign: "center",
                  animation: "scHint 1.8s ease-in-out infinite",
                }}
              >
                <div
                  style={{
                    fontSize: 30,
                    filter: "drop-shadow(0 2px 3px rgba(0,0,0,.35))",
                  }}
                >
                  ☝
                </div>

                <div
                  style={{
                    marginTop: 3,
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 10,
                    letterSpacing: "0.08em",
                    color: "rgba(255,220,228,.9)",
                    textShadow: "0 1px 4px rgba(0,0,0,.5)",
                  }}
                >
                  SCRATCH
                </div>
              </div>
            )}
          </>
        )}

        {/* Celebration */}
        {blast && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              overflow: "visible",
              zIndex: 10,
            }}
          >
            {sparksRef.current.map((s, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: s.x,
                  top: s.y,
                  width: s.size,
                  height: s.size * 0.6,
                  background: s.color,
                  borderRadius: 2,
                  transform: `rotate(${s.rot}deg)`,
                  animation:
                    "scBlast 1.6s cubic-bezier(.25,.46,.45,.94) forwards",
                  ["--tx" as any]: `${s.vx * 12}px`,
                  ["--ty" as any]: `${s.vy * 12}px`,
                  ["--tr" as any]: `${s.vr * 8}deg`,
                }}
              />
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes scBlast {
          0% {
            transform:
              translate(0, 0)
              rotate(0deg)
              scale(1);
            opacity: 1;
          }

          70% {
            opacity: 1;
          }

          100% {
            transform:
              translate(var(--tx), var(--ty))
              rotate(var(--tr))
              scale(0.4);
            opacity: 0;
          }
        }

        @keyframes scFadeIn {
          from {
            opacity: 0;
            transform:
              translateY(10px);
          }

          to {
            opacity: 1;
            transform:
              translateY(0);
          }
        }

        @keyframes scHeartReveal {
          0% {
            opacity: 0;
            transform:
              scale(0.85);
          }

          60% {
            opacity: 1;
            transform:
              scale(1.04);
          }

          100% {
            opacity: 1;
            transform:
              scale(1);
          }
        }

        @keyframes scHint {
          0%, 100% {
            transform:
              translate(-50%, -50%)
              rotate(-4deg);
          }

          50% {
            transform:
              translate(-50%, -46%)
              rotate(4deg);
          }
        }
      `}</style>
    </div>
  );
}

/* ========== COUNTDOWN ========== */
export function Countdown({
  theme,
  weddingDate,
  label = "Counting Down to Forever",
  variant = "default",
}: {
  theme: TemplateTheme;
  weddingDate: Date;
  label?: string;
  variant?: "default" | "minimal";
}) {
  const [time, setTime] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  const shouldReduceMotion = useReducedMotion();
  useEffect(() => {
    const tick = () => {
      const diff = weddingDate.getTime() - Date.now();
      if (diff <= 0) {
        setTime({ days: 0, hours: 0, mins: 0, secs: 0 });
        return;
      }
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [weddingDate]);

  const items = [
    { value: time.days, label: "Days" },
    { value: time.hours, label: "Hours" },
    { value: time.mins, label: "Minutes" },
    { value: time.secs, label: "Seconds" },
  ];

  return (
    <div
      className={variant === "minimal" ? "rose-gold-countdown" : undefined}
      style={{ textAlign: "center" }}
    >
      <SectionHeading
        theme={theme}
        size={variant === "minimal" ? "compact" : "default"}
      >
        {label}
      </SectionHeading>
      <div
        className={variant === "minimal" ? "rose-gold-countdown__units" : undefined}
        role={variant === "minimal" ? "timer" : undefined}
        aria-live={variant === "minimal" ? "off" : undefined}
        style={variant === "minimal" ? undefined : {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          flexWrap: "wrap",
          marginTop: 32,
        }}
      >
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            className={variant === "minimal" ? "rose-gold-countdown__unit" : undefined}
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: shouldReduceMotion ? 0 : i * 0.1, duration: shouldReduceMotion ? 0 : 0.5 }}
            style={variant === "minimal" ? undefined : {
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div
              className={variant === "minimal" ? "rose-gold-countdown__value" : undefined}
              style={variant === "minimal" ? undefined : {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 16,
                background: "#fff",
                border: `1px solid ${theme.accentLight}`,
                width: "clamp(60px, 16vw, 72px)",
                height: "clamp(60px, 16vw, 72px)",
                boxShadow: `0 2px 10px ${theme.accent}14`,
              }}
            >
              <span
                style={variant === "minimal" ? undefined : {
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(1.5rem, 4.5vw, 1.8rem)",
                  fontWeight: 700,
                  color: theme.accent,
                  lineHeight: 1,
                }}
              >
                {String(item.value).padStart(2, "0")}
              </span>
            </div>
            <span
              className={variant === "minimal" ? "rose-gold-countdown__label" : undefined}
              style={variant === "minimal" ? undefined : {
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(0.6rem, 1.6vw, 0.7rem)",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: theme.accentLight,
                fontWeight: 500,
              }}
            >
              {item.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ========== PROGRAM ITEM / TIMELINE ========== */
export interface ProgramEvent {
  title: string;
  date?: string;
  time: string;
  description?: string;
}

export function ProgramItem({
  theme,
  event,
  isLast,
}: {
  theme: TemplateTheme;
  event: ProgramEvent;
  isLast?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      style={{ padding: "20px 0" }}
    >
      <div style={{ display: "flex", gap: 16 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: 8,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: theme.accent,
            }}
          />
          {!isLast && (
            <div
              style={{
                width: 1,
                flex: 1,
                marginTop: 6,
                backgroundColor: theme.accentLight,
                opacity: 0.4,
                minHeight: 40,
              }}
            />
          )}
        </div>
        <div
          style={{ flex: 1, paddingBottom: 16, minWidth: 0, textAlign: "left" }}
        >
          <h3
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.1rem, 3vw, 1.3rem)",
              fontWeight: 700,
              color: theme.accent,
              marginBottom: 6,
              lineHeight: 1.3,
            }}
          >
            {event.title}
          </h3>
          <p
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(0.85rem, 2.2vw, 0.95rem)",
              color: theme.accent,
              fontWeight: 600,
              marginBottom: 6,
            }}
          >
            {event.date && `${event.date}, `}
            {event.time}
          </p>
          {event.description && (
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(0.95rem, 2.4vw, 1rem)",
                color: theme.accentLight,
                fontStyle: "italic",
                lineHeight: 1.5,
              }}
            >
              {event.description}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function ProgramTimeline({
  theme,
  events,
  label = "Program Timeline",
  icon = "clock",
}: {
  theme: TemplateTheme;
  events: ProgramEvent[];
  label?: string;
  icon?: string;
}) {
  return (
    <div style={{ textAlign: "center" }}>
      <SectionHeading theme={theme} icon={icon}>
        {label}
      </SectionHeading>
      <div style={{ marginTop: 32 }}>
        {events.map((event, i) => (
          <ProgramItem
            key={i}
            theme={theme}
            event={event}
            isLast={i === events.length - 1}
          />
        ))}
      </div>
    </div>
  );
}

/* ========== VENUE ========== */
export function Venue({
  theme,
  venue,
  label = "Venue",
  icon = "mappin",
  buttonLabel = "View on Google Maps",
}: {
  theme: TemplateTheme;
  venue: {
    name: string;
    address: string;
    mapsUrl?: string;
  };
  label?: string;
  icon?: string;
  buttonLabel?: string;
}) {
  return (
    <div style={{ textAlign: "center" }}>
      <SectionHeading theme={theme} icon={icon}>
        {label}
      </SectionHeading>
      <div style={{ marginTop: 32 }}>
        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.1rem, 3vw, 1.3rem)",
            fontWeight: 700,
            color: theme.accent,
            marginBottom: 8,
            lineHeight: 1.3,
          }}
        >
          {venue.name}
        </p>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1rem",
            color: theme.accentLight,
            marginBottom: 32,
            lineHeight: 1.6,
          }}
        >
          {venue.address}
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            opacity: 0.4,
            marginBottom: 32,
          }}
        >
          <svg
            width="180"
            height="70"
            viewBox="0 0 200 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 70 L10 50 L30 50 L30 35 Q30 25 40 25 Q50 25 50 35 L50 50 L70 50 L70 30 Q70 15 90 15 Q100 5 110 15 Q130 15 130 30 L130 50 L150 50 L150 35 Q150 25 160 25 Q170 25 170 35 L170 50 L190 50 L190 70 Z"
              stroke={theme.accent}
              strokeWidth="1.2"
              fill="none"
            />
          </svg>
        </div>
        {venue.mapsUrl && (
          <a
            href={venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              borderRadius: 6,
              color: "#fff",
              fontWeight: 600,
              background: theme.accent,
              fontFamily: "'Playfair Display', serif",
              letterSpacing: "0.06em",
              boxShadow: `0 4px 15px ${theme.accent}33`,
              padding: "14px 36px",
              fontSize: "0.85rem",
              textDecoration: "none",
            }}
          >
            {buttonLabel}
          </a>
        )}
      </div>
    </div>
  );
}

/* ========== TRANSPORTATION ========== */
export function Transportation({
  theme,
  text,
  label = "Transportation",
  icon = "car",
}: {
  theme: TemplateTheme;
  text: string;
  label?: string;
  icon?: string;
}) {
  return (
    <div style={{ textAlign: "center" }}>
      <SectionHeading theme={theme} icon={icon}>
        {label}
      </SectionHeading>
      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.05rem",
          color: theme.accentLight,
          lineHeight: 1.7,
          marginTop: 32,
        }}
      >
        {text}
      </p>
    </div>
  );
}

/* ========== GIFT CARD ========== */
export function GiftCard({
  theme,
  message,
  label = "Gifts",
  icon = "gift",
}: {
  theme: TemplateTheme;
  message: string;
  label?: string;
  icon?: string;
}) {
  return (
    <div style={{ textAlign: "center" }}>
      <SectionHeading theme={theme} icon={icon}>
        {label}
      </SectionHeading>
      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.05rem",
          color: theme.accentLight,
          lineHeight: 1.7,
          marginTop: 32,
        }}
      >
        {message}
      </p>
    </div>
  );
}

/* ========== CONTACT PERSONS (Welcoming Team) ========== */
export interface ContactPerson {
  name: string;
  relation: string;
  phone: string;
}

export function ContactPersons({
  theme,
  contacts,
  label = "Our Welcoming Team",
  subtitle = "Feel free to reach out for any help or assistance",
  icon = "phone",
}: {
  theme: TemplateTheme;
  contacts: ContactPerson[];
  label?: string;
  subtitle?: string;
  icon?: string;
}) {
  const formatPhone = (phone: string) => phone.replace(/\D/g, "");

  return (
    <div style={{ textAlign: "center" }}>
      <SectionHeading theme={theme} icon={icon}>
        {label}
      </SectionHeading>
      {subtitle && (
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1rem",
            color: theme.accentLight,
            fontStyle: "italic",
            marginTop: 12,
            marginBottom: 24,
          }}
        >
          {subtitle}
        </p>
      )}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          marginTop: 20,
        }}
      >
        {contacts.map((person, i) => (
          <motion.a
            key={i}
            href={`tel:${formatPhone(person.phone)}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              padding: "14px 18px",
              borderRadius: 12,
              background: "#fff",
              border: `1px solid ${theme.accentLight}`,
              boxShadow: `0 2px 10px ${theme.accent}10`,
              textDecoration: "none",
              color: theme.text,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                minWidth: 0,
                flex: 1,
              }}
            >
              <span
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: theme.accent,
                  lineHeight: 1.3,
                  wordBreak: "break-word",
                }}
              >
                {person.name}
              </span>
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "0.85rem",
                  color: theme.muted,
                  fontStyle: "italic",
                  marginTop: 2,
                }}
              >
                {person.relation}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                flexShrink: 0,
                color: theme.accent,
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              <span
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  letterSpacing: "0.05em",
                }}
              >
                {person.phone}
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
}

/* ========== FOOTER ========== */
export function Footer({
  theme,
  groom,
  bride,
  message = "We can't wait to celebrate with you!",
}: {
  theme: TemplateTheme;
  groom: string;
  bride: string;
  message?: string;
}) {
  return (
    <footer
      style={{
        position: "relative",
        textAlign: "center",
        overflow: "hidden",
        backgroundColor: theme.base,
        padding: "64px 24px",
      }}
    >
      <p
        style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: "clamp(1.6rem, 5vw, 2.5rem)",
          color: theme.accent,
          lineHeight: 1.3,
          fontWeight: 400,
          marginBottom: 12,
        }}
      >
        {message}
      </p>
      {/* <p
        style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: "clamp(1.1rem, 3vw, 1.5rem)",
          color: theme.accent,
          marginBottom: 32,
        }}
      >
        {groom} & {bride}
      </p> */}
      <svg
        viewBox="0 0 300 30"
        style={{ width: 240, margin: "0 auto", display: "block" }}
        fill="none"
      >
        <path
          d="M0 15 Q50 5 100 15 Q150 25 200 15 Q250 5 300 15"
          stroke={theme.accentLight}
          strokeWidth="1"
          fill="none"
          opacity="0.6"
        />
        <circle cx="150" cy="15" r="2" fill={theme.accent} opacity="0.6" />
        <circle
          cx="50"
          cy="10"
          r="1.5"
          fill={theme.accentLight}
          opacity="0.5"
        />
        <circle
          cx="250"
          cy="20"
          r="1.5"
          fill={theme.accentLight}
          opacity="0.5"
        />
      </svg>
    </footer>
  );
}

/* ========== SCRATCH CARD SECTION ========== */
export function ScratchCardSection({
  theme,
  weddingDate,
  label = "Scratch to Reveal",
}: {
  theme: TemplateTheme;
  weddingDate: Date;
  label?: string;
}) {
  return (
    <div style={{ textAlign: "center" }}>
      <ScratchCard theme={theme} weddingDate={weddingDate} />
    </div>
  );
}
