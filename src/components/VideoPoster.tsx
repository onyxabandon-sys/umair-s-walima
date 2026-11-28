"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Extracts a poster frame from a video and renders it.
 * Useful for showing a video preview in cards without playing the video.
 */
export function VideoPoster({
  videoUrl,
  className = "",
  style,
}: {
  videoUrl: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [poster, setPoster] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let cancelled = false;
    let attempts = 0;

    const captureFrame = (): string | null => {
      try {
        const w = video.videoWidth;
        const h = video.videoHeight;
        if (!w || !h || video.readyState < 2) return null;
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return null;
        ctx.drawImage(video, 0, 0, w, h);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
        if (dataUrl && dataUrl.length > 1000) return dataUrl;
      } catch {}
      return null;
    };

    const tryCapture = async () => {
      if (cancelled || attempts++ > 3) return;
      try {
        if (video.currentTime < 0.04) video.currentTime = 0.04;
        await new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(() => r(null))),
        );
        if (cancelled) return;
        const frame = captureFrame();
        if (frame) {
          setPoster(frame);
          return;
        }
        try {
          video.muted = true;
          video.playsInline = true;
          const pp = video.play();
          if (pp && typeof pp.then === "function") await pp;
          await new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(() => r(null))),
          );
          if (cancelled) return;
          const f2 = captureFrame();
          if (f2) setPoster(f2);
          try {
            video.pause();
          } catch {}
        } catch {}
      } catch {}
    };

    if (video.readyState >= 2) tryCapture();
    else {
      const onLoaded = () => tryCapture();
      video.addEventListener("loadeddata", onLoaded);
      video.addEventListener("canplay", onLoaded);
      return () => {
        cancelled = true;
        video.removeEventListener("loadeddata", onLoaded);
        video.removeEventListener("canplay", onLoaded);
      };
    }
    return () => {
      cancelled = true;
    };
  }, [videoUrl]);

  return (
    <div
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background: "#000",
        ...style,
      }}
      onMouseEnter={() => {
        setHovered(true);
        videoRef.current?.play().catch(() => {});
      }}
      onMouseLeave={() => {
        setHovered(false);
        const v = videoRef.current;
        if (v) {
          v.pause();
          v.currentTime = 0;
        }
      }}
    >
      <video
        ref={videoRef}
        src={videoUrl}
        muted
        loop
        playsInline
        preload="metadata"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.4s ease",
        }}
      />
      {poster && (
        <img
          src={poster}
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: hovered ? 0 : 1,
            transition: "opacity 0.4s ease",
          }}
        />
      )}
      {/* Hidden video element used as canvas source if poster not loaded yet */}
      {!poster && (
        <video
          src={videoUrl}
          muted
          playsInline
          preload="metadata"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            visibility: "hidden",
          }}
        />
      )}
    </div>
  );
}
