"use client";

import { motion } from "framer-motion";
import {
  useState,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { SectionIcon } from "./index";
import { WaveDivider } from "./index";

export const VIDEO_INTRO_DEFAULT_DELAY = 6000;
export const VIDEO_INTRO_SEEK_TIME = 0.04;

export type VideoIntroColors = {
  /** Background color shown behind text overlay */
  heroBg?: string;
  /** Text/icon color over the video */
  textColor?: string;
  /** Gradient overlay applied on top of video when content reveals */
  overlayGradient?: string;
};

export interface VideoIntroProps {
  /** Video source URL */
  videoUrl?: string;
  /**
   * Render prop receives `show` (true after revealDelay).
   * Use this to animate your hero content with framer-motion.
   * The VideoIntro already wraps children in a fade-in motion.div,
   * but you can use `show` for staggered animations inside.
   */
  children: (show: boolean) => ReactNode;
  /** Delay (ms) before content fades in after video starts playing. Default: 6000 */
  revealDelay?: number;
  /** Show "SCROLL" indicator after content reveals. Default: true */
  showScrollIndicator?: boolean;
  /** Colors for the overlay/text. Defaults to light text on dark gradient */
  colors?: VideoIntroColors;
  /** Called when user clicks the video to start playing */
  onInvitationOpen?: () => void;
  /** Called when video has loaded enough to display poster */
  onReady?: () => void;
}

/**
 * Reusable video intro component.
 *
 * Behavior:
 * - No autoplay (video shows poster, waits for click)
 * - Poster captured from video frame at 0.04s
 * - Click plays video (muted), poster disappears
 * - Content (children) fades in after `revealDelay` ms
 * - Video does NOT loop (pauses on end)
 * - Second click on video toggles mute
 * - Body scroll is locked while the intro is up
 * - Once played, the intro becomes part of the normal document flow
 */
export function VideoIntro({
  videoUrl,
  children,
  revealDelay = VIDEO_INTRO_DEFAULT_DELAY,
  showScrollIndicator = true,
  colors = {},
  onInvitationOpen,
  onReady,
}: VideoIntroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [poster, setPoster] = useState<string | null>(null);
  const [showPoster, setShowPoster] = useState(false);

  const textColor = colors.textColor ?? "#fbe6ea";
  const heroBg = colors.heroBg ?? "#0B0E16";
  const overlayGradient =
    colors.overlayGradient ??
    "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.55) 100%)";

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !videoUrl) return;
    let cancelled = false;
    let attempts = 0;

    const captureFrame = (): string | null => {
      try {
        const w = v.videoWidth;
        const h = v.videoHeight;
        if (!w || !h || v.readyState < 2) return null;
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return null;
        ctx.drawImage(v, 0, 0, w, h);
        try {
          const sw = Math.min(64, w);
          const sh = Math.min(64, h);
          const d = ctx.getImageData(0, 0, sw, sh).data;
          let sum = 0;
          for (let i = 0; i < d.length; i += 4)
            sum += d[i] + d[i + 1] + d[i + 2];
          const avg = sum / (d.length / 4) / 3;
          if (avg < 6) return null;
        } catch {}
        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        if (dataUrl && dataUrl.length > 1000) return dataUrl;
      } catch {}
      return null;
    };

    const tryCapture = async () => {
      if (cancelled || poster || attempts++ > 3 || hasPlayed) return;
      try {
        if (v.currentTime < VIDEO_INTRO_SEEK_TIME)
          v.currentTime = VIDEO_INTRO_SEEK_TIME;
        await new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(() => r(null))),
        );
        if (cancelled) return;
        const frame = captureFrame();
        if (frame) {
          setPoster(frame);
          setShowPoster(true);
          onReady?.();
          return;
        }
        try {
          v.muted = true;
          v.playsInline = true;
          const pp = v.play();
          if (pp && typeof pp.then === "function") await pp;
          await new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(() => r(null))),
          );
          if (cancelled) return;
          const f2 = captureFrame();
          if (f2) {
            setPoster(f2);
            setShowPoster(true);
            onReady?.();
          }
          try {
            v.pause();
          } catch {}
        } catch {}
      } catch {}
    };

    const handleLoaded = () => tryCapture();
    if (v.readyState >= 2) tryCapture();
    else {
      v.addEventListener("loadeddata", handleLoaded);
      v.addEventListener("canplay", handleLoaded);
      v.addEventListener("canplaythrough", handleLoaded);
    }
    return () => {
      cancelled = true;
      v.removeEventListener("loadeddata", handleLoaded);
      v.removeEventListener("canplay", handleLoaded);
      v.removeEventListener("canplaythrough", handleLoaded);
    };
  }, [videoUrl, poster, hasPlayed, onReady]);

  useEffect(() => {
    if (!hasPlayed) return;
    const id = window.setTimeout(() => setShowContent(true), revealDelay);
    return () => window.clearTimeout(id);
  }, [hasPlayed, revealDelay]);

  useEffect(() => {
    if (hasPlayed) return;
    const prev = {
      bodyOverflow: document.body.style.overflow,
      htmlOverflow: document.documentElement.style.overflow,
      bodyTouch: document.body.style.touchAction,
    };
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.body.style.touchAction = "none";
    const preventTouch = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
    };
    document.addEventListener("touchmove", preventTouch, { passive: false });
    return () => {
      document.body.style.overflow = prev.bodyOverflow;
      document.documentElement.style.overflow = prev.htmlOverflow;
      document.body.style.touchAction = prev.bodyTouch;
      document.removeEventListener("touchmove", preventTouch);
    };
  }, [hasPlayed]);

  const handleVideoClick = async () => {
    const v = videoRef.current;
    if (!v) return;
    if (!hasPlayed) {
      try {
        v.muted = true;
        v.playsInline = true;
        await v.play();
        setHasPlayed(true);
        setShowPoster(false);
        onInvitationOpen?.();
      } catch {}
    } else {
      v.muted = !v.muted;
    }
  };

  const handleVideoEnded = () => {
    const v = videoRef.current;
    if (v) {
      try {
        v.pause();
      } catch {}
    }
  };

  return (
    <section
      className="relative w-full flex items-center justify-center"
      style={{
        backgroundColor: heroBg,
        position: hasPlayed ? "relative" : "fixed",
        inset: hasPlayed ? "auto" : 0,
        height: "100vh",
        zIndex: hasPlayed ? 1 : 50,
      }}
    >
      {videoUrl && (
        <video
          ref={videoRef}
          src={videoUrl}
          className="absolute inset-0 h-full w-full cursor-pointer object-cover"
          playsInline
          muted
          preload="auto"
          controls={false}
          disablePictureInPicture
          controlsList="nodownload noplaybackrate noremoteplayback nofullscreen"
          onContextMenu={(e) => e.preventDefault()}
          onClick={handleVideoClick}
          onEnded={handleVideoEnded}
        />
      )}

      {showPoster && poster && !hasPlayed && (
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover pointer-events-none select-none"
          style={{ zIndex: 1 }}
        />
      )}

      {/* Gradient overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: showContent ? 1 : 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{ background: overlayGradient, zIndex: 2 }}
      />

      {/* Content slot - positioned in center but with space for SCROLL at bottom */}
      <div
        style={{
          position: "absolute",
          zIndex: 10,
          top: 0,
          left: 0,
          right: 0,
          bottom: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px 24px",
          textAlign: "center",
          pointerEvents: "none",
          color: textColor,
        }}
      >
        {children(showContent)}
      </div>

      {/* SCROLL indicator - positioned at bottom of section, outside the content div */}
      {showScrollIndicator && (
        <motion.div
          style={{
            position: "absolute",
            zIndex: 20,
            left: 0,
            right: 0,
            bottom: 60,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
            pointerEvents: "none",
            color: textColor,
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: showContent ? 1 : 0,
            y: [0, 6, 0],
          }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 0.6 },
            y: { duration: 2, repeat: Infinity },
          }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              color: textColor,
              textShadow: "0 2px 8px rgba(0,0,0,0.9)",
              fontSize: "clamp(0.75rem, 2vw, 0.85rem)",
              letterSpacing: "0.4em",
              fontWeight: 700,
            }}
          >
            SCROLL
          </span>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke={textColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </motion.div>
      )}
    </section>
  );
}

/* ============================================================ */
/* ========== REUSABLE HERO CONTENT COMPONENTS ============== */
/* ============================================================ */

/**
 * Pre-built hero content with couple names + father names + welcome line.
 * Matches the Zareqia royal-prestige demo exactly:
 *   Heart icon → welcome line → divider → groom name → father → edu → profession → & → bride name → father → edu → profession
 *
 * Use inside VideoIntro's render prop children.
 *
 * @example
 * <VideoIntro videoUrl={data.video}>
 *   {(show) => <CoupleNamesHero show={show} ... />}
 * </VideoIntro>
 */
export function CoupleNamesHero({
  show,
  groomName,
  groomFatherName,
  brideName,
  brideFatherName,
  welcomeLine = "We are honored to welcome you to the Wedding ceremony of..",
  textColor = "#fbe6ea",
  scriptFont = "'Dancing Script', cursive",
  bodyFont = "'Cormorant Garamond', serif",
  roseGoldHierarchy = false,
  royalElegance = false,
}: {
  show: boolean;
  groomName: string;
  groomFatherName?: string;
  brideName: string;
  brideFatherName?: string;
  welcomeLine?: string;
  textColor?: string;
  scriptFont?: string;
  bodyFont?: string;
  roseGoldHierarchy?: boolean;
  royalElegance?: boolean;
}) {
  const textShadow = "0 2px 12px rgba(0,0,0,0.8)";
  const brideNameIsRelationshipLabel =
    roseGoldHierarchy && brideName.trim().toLowerCase() === "daughter of";

  console.log("textColor", textColor);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 2,
        width: "100%",
      }}
    >
      {/* Heart icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.8 }}
        transition={{ delay: 0.2, duration: 1 }}
        style={{ color: textColor, marginBottom: 4 }}
      >
        <SectionIcon name="heart" color={textColor} size={20} />
      </motion.div>

      {/* Welcome line */}
      {welcomeLine && (
        <motion.p
          style={{
            fontFamily: bodyFont,
            color: textColor,
            textShadow,
            fontSize: royalElegance
              ? "clamp(1.02rem, 3vw, 1.3rem)"
              : roseGoldHierarchy
              ? "clamp(0.78rem, 2.2vw, 0.94rem)"
              : "clamp(0.95rem, 2.4vw, 1.1rem)",
            fontStyle: "italic",
            lineHeight: roseGoldHierarchy ? 1.45 : 1.3,
            maxWidth: royalElegance ? "88%" : roseGoldHierarchy ? "82%" : "70%",
            marginBottom: roseGoldHierarchy ? 2 : 6,
            fontWeight: 400,
            textAlign: "center",
          }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: show ? 1 : 0, y: show ? 0 : 14 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          {welcomeLine}
        </motion.p>
      )}

      {/* Divider with heart */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: show ? 1 : 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        style={{ marginBottom: 8 }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, color: textColor }}>
          <div style={{ height: 1, width: 50, background: "linear-gradient(to right, transparent, currentColor)", opacity: 0.5 }} />
          <span style={{ fontSize: 10 }}>♥</span>
          <div style={{ height: 1, width: 50, background: "linear-gradient(to left, transparent, currentColor)", opacity: 0.5 }} />
        </div>
      </motion.div>

      {/* Groom name */}
      <motion.h1
        style={{
          fontFamily: scriptFont,
          color: textColor,
          textShadow: "0 2px 14px rgba(0,0,0,0.8)",
          fontSize: royalElegance
            ? "clamp(2.6rem, 10vw, 4.2rem)"
            : roseGoldHierarchy
            ? "clamp(1.7rem, 6.8vw, 2.5rem)"
            : "clamp(3.5rem, 14vw, 7rem)",
          lineHeight: roseGoldHierarchy ? 1.12 : 1,
          fontWeight: 400,
          maxWidth: "92%",
          overflowWrap: "anywhere",
          textAlign: "center",
        }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: show ? 1 : 0, y: show ? 0 : 24 }}
        transition={{ delay: 0.6, duration: 1.1 }}
      >
        {groomName}
      </motion.h1>

      {/* Groom father name */}
      {groomFatherName && (
        <motion.p
          style={{
            fontFamily: bodyFont,
            color: textColor,
            textShadow,
            fontSize: "clamp(0.9rem, 2.4vw, 1.1rem)",
            fontStyle: "italic",
            marginTop: 6,
            fontWeight: 400,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: show ? 0.95 : 0 }}
          transition={{ delay: 0.75, duration: 1 }}
        >
          Son of {groomFatherName}
        </motion.p>
      )}


      {/* Ampersand */}
      <motion.p
        style={{
          fontFamily: scriptFont,
          color: textColor,
          textShadow: "0 2px 10px rgba(0,0,0,0.7)",
          fontSize: royalElegance
            ? "clamp(1.5rem, 5vw, 2rem)"
            : roseGoldHierarchy
            ? "clamp(1.2rem, 4vw, 1.7rem)"
            : "clamp(2rem, 5.5vw, 2.8rem)",
          margin: roseGoldHierarchy ? "6px 0" : "12px 0",
          fontWeight: 400,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: show ? 1 : 0 }}
        transition={{ delay: 0.95, duration: 1 }}
      >
        &
      </motion.p>

      {/* Bride name */}
      <motion.h1
        style={{
          fontFamily: scriptFont,
          color: textColor,
          textShadow: "0 2px 14px rgba(0,0,0,0.8)",
          fontSize: brideNameIsRelationshipLabel
            ? "clamp(0.78rem, 2.4vw, 0.98rem)"
            : "clamp(3.5rem, 14vw, 7rem)",
          lineHeight: brideNameIsRelationshipLabel ? 1.4 : 1,
          fontWeight: 400,
          maxWidth: "92%",
          overflowWrap: "anywhere",
          textAlign: "center",
          letterSpacing: brideNameIsRelationshipLabel ? "0.2em" : undefined,
          textTransform: brideNameIsRelationshipLabel ? "uppercase" : undefined,
        }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: show ? 1 : 0, y: show ? 0 : 24 }}
        transition={{ delay: 1.05, duration: 1.1 }}
      >
        {brideName}
      </motion.h1>

      {/* Bride father name */}
      {brideFatherName && (
        <motion.p
          style={{
            fontFamily: roseGoldHierarchy ? scriptFont : bodyFont,
            color: textColor,
            textShadow,
            fontSize: royalElegance
              ? "clamp(2.8rem, 10vw, 4.6rem)"
              : roseGoldHierarchy
              ? "clamp(2.35rem, 9vw, 3.7rem)"
              : "clamp(0.9rem, 2.4vw, 1.1rem)",
            fontStyle: roseGoldHierarchy ? "normal" : "italic",
            lineHeight: royalElegance ? 1.12 : roseGoldHierarchy ? 1.08 : 1.3,
            marginTop: roseGoldHierarchy ? 0 : 6,
            fontWeight: 400,
            maxWidth: "94%",
            overflowWrap: "anywhere",
            textAlign: "center",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: show ? 0.95 : 0 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          {brideFatherName}
        </motion.p>
      )}

    </div>
  );
}

