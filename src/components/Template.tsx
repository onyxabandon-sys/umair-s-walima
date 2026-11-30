"use client";

import type { InvitationData } from "../data/types";
import { getTemplate } from "../data/templates";
import {
  Section,
  ScratchCardSection,
  Countdown,
  ProgramTimeline,
  Venue,
  Transportation,
  GiftCard,
  ContactPersons,
  Footer,
  VideoIntro,
  CoupleNamesHero,
} from "./index";
import { RoseGoldEventDetails } from "./RoseGoldEventDetails";
import { useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";

type PreviewMode = "demo" | "worst" | "empty" | "one";

const PREVIEW_MODES: Array<{ id: PreviewMode; label: string }> = [
  { id: "demo", label: "Demo data" },
  { id: "worst", label: "Worst case" },
  { id: "empty", label: "Empty" },
  { id: "one", label: "One" },
];

function isPreviewMode(value: string | null): value is PreviewMode {
  return PREVIEW_MODES.some((mode) => mode.id === value);
}

function getPreviewModeFromUrl(): PreviewMode {
  if (process.env.NODE_ENV !== "development" || typeof window === "undefined") {
    return "demo";
  }
  const queryMode = new URLSearchParams(window.location.search).get("data");
  return isPreviewMode(queryMode) ? queryMode : "demo";
}

function subscribeToPreviewMode(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("popstate", callback);
  window.addEventListener("rose-gold-preview-change", callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("rose-gold-preview-change", callback);
  };
}

function getPreviewData(data: InvitationData, mode: PreviewMode): InvitationData {
  if (mode === "demo" || data.template !== "rose-gold-blush") return data;
  if (mode === "empty") return { ...data, programTimeline: [] };
  if (mode === "one") {
    return { ...data, programTimeline: data.programTimeline.slice(0, 1) };
  }

  const longDescription =
    "We warmly invite our friends and family to join us for a joyful celebration filled with music, blessings, and memorable moments. ".repeat(
      12,
    );
  const longVenueName =
    "Atlantis Banquet Grand Ballroom and Garden Pavilion, Crossing Korangi";
  const longAddress =
    "Crossing Korangi, Karachi, Pakistan, near the main Korangi road and the family entrance to the banquet hall";

  return {
    ...data,
    groom: {
      ...data.groom,
      name: "Christopher Alexander Montgomery III",
      fatherName: "Konstantin Oberhauser-Wettstein",
    },
    bride: {
      ...data.bride,
      name: "نور الهدى عبد الرحمن",
      fatherName: "Aleksandra Wiśniewska-Kowalczyk",
    },
    message: longDescription,
    closingMessage: longDescription,
    venue: { ...data.venue, name: longVenueName, address: longAddress },
    programTimeline: [
      {
        title: "Mehndi and Family Celebration Evening",
        date: "Tuesday, 5 January 2027",
        time: "",
        description: longDescription,
      },
      {
        title: "Baraat and Wedding Procession Celebration",
        date: "Wednesday, 6 January 2027",
        time: "8:30 PM",
        description: longDescription,
      },
      {
        title: "Walima Reception and Dinner Celebration",
        date: "Thursday, 7 January 2027",
        time: "10:00 PM",
        description: longDescription,
        venue: {
          ...data.venue,
          name: longVenueName,
          address: longAddress,
          mapsUrl:
            "https://www.google.com/maps/search/?api=1&query=Atlantis+Banquet+Grand+Ballroom+and+Garden+Pavilion+Crossing+Korangi+Karachi+Pakistan",
        },
      },
    ],
  };
}

function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      className="invitation-favorite"
      type="button"
      aria-label={isFavorite ? "Remove invitation from favorites" : "Add invitation to favorites"}
      aria-pressed={isFavorite}
      onClick={() => setIsFavorite((current) => !current)}
    >
      <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>
    </button>
  );
}

export default function Template({ data }: { data: InvitationData }) {
  const tmpl = getTemplate(data.template)!;
  const { theme, revealDelay } = tmpl;
  const { heroText, heroBg, welcomeGradient } = theme;
  const isRoseGoldBlush = data.template === "rose-gold-blush";
  const isRoyalElegance = data.template === "royal-elegance";
  const isDevPreview = process.env.NODE_ENV === "development" && isRoseGoldBlush;

  const [hasPlayed, setHasPlayed] = useState(false);
  const previewMode = useSyncExternalStore<PreviewMode>(
    subscribeToPreviewMode,
    getPreviewModeFromUrl,
    () => "demo",
  );
  const shouldReduceMotion = useReducedMotion();
  const visibleData = getPreviewData(data, previewMode);
  const weddingDate = new Date(`${visibleData.date}T${visibleData.time}`);

  const changePreviewMode = (mode: PreviewMode) => {
    if (!isDevPreview) return;
    const url = new URL(window.location.href);
    if (mode === "demo") url.searchParams.delete("data");
    else url.searchParams.set("data", mode);
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event("rose-gold-preview-change"));
  };

  const welcomeSection = (
    <section
      className="relative overflow-hidden"
      style={{ background: welcomeGradient, padding: "64px 24px" }}
    >
      <div style={{ maxWidth: 420, margin: "0 auto", textAlign: "center" }}>
        <div style={{ marginBottom: 32 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              color: theme.accentLight,
            }}
          >
            <div
              style={{
                height: 1,
                width: 80,
                background:
                  "linear-gradient(to right, transparent, currentColor)",
                opacity: 0.4,
              }}
            />
            <span style={{ fontSize: 14 }}>♥</span>
            <div
              style={{
                height: 1,
                width: 80,
                background:
                  "linear-gradient(to left, transparent, currentColor)",
                opacity: 0.4,
              }}
            />
          </div>
        </div>
        <p
          style={{
            fontFamily: "'Dancing Script', cursive",
            color: isRoyalElegance ? "#8B1E24" : heroText,
            textShadow: isRoyalElegance ? "none" : "0 2px 14px rgba(0,0,0,0.6)",
            fontSize: "clamp(1.3rem, 3.8vw, 1.9rem)",
            fontWeight: 400,
            lineHeight: 1.6,
            margin: "0 0 32px 0",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
        >
          {visibleData.message}
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            color: theme.accentLight,
          }}
        >
          <div
            style={{
              height: 1,
              width: 80,
              background:
                "linear-gradient(to right, transparent, currentColor)",
              opacity: 0.4,
            }}
          />
          <span style={{ fontSize: 14 }}>♥</span>
          <div
            style={{
              height: 1,
              width: 80,
              background: "linear-gradient(to left, transparent, currentColor)",
              opacity: 0.4,
            }}
          />
        </div>
      </div>
    </section>
  );
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: hasPlayed ? theme.base : heroBg,
        color: theme.text,
        fontFamily: "'Cormorant Garamond', serif",
      }}
    >
      <div className="generic-invitation">
        <FavoriteButton />
        {/* Video Intro */}
        <VideoIntro
          videoUrl={tmpl.video}
          colors={{
            heroBg,
            textColor: heroText,
            overlayGradient: theme.overlayGradient,
          }}
          revealDelay={revealDelay}
          onInvitationOpen={() => setHasPlayed(true)}
        >
          {(show) => (
            <CoupleNamesHero
              show={show}
              groomName={visibleData.groom.name}
              groomFatherName={visibleData.groom.fatherName}
              brideName={visibleData.bride.name}
              brideFatherName={visibleData.bride.fatherName}
              welcomeLine={isRoseGoldBlush || isRoyalElegance ? visibleData.tagline : undefined}
              textColor={heroText}
              roseGoldHierarchy={isRoseGoldBlush || isRoyalElegance}
              royalElegance={isRoyalElegance}
            />
          )}
        </VideoIntro>

        {/* Content sections — only after video plays */}
        {hasPlayed && (
          <div className="relative" style={{ zIndex: 10 }}>
            {/* Welcome message */}
            {welcomeSection}

            {isRoseGoldBlush || isRoyalElegance ? (
              <Section theme={theme} background="cream" padding="52px 20px">
                <RoseGoldEventDetails
                  theme={theme}
                  events={visibleData.programTimeline.map((event) =>
                    isRoyalElegance && event.title.toLowerCase().includes("walima") && !event.venue
                      ? { ...event, venue: visibleData.venue }
                      : event,
                  )}
                  royal={isRoyalElegance}
                />
              </Section>
            ) : (
              <Section theme={theme}>
                <ScratchCardSection theme={theme} weddingDate={weddingDate} />
              </Section>
            )}

            {/* Countdown */}
            <Section theme={theme}>
              <Countdown
                theme={theme}
                weddingDate={weddingDate}
                label={isRoseGoldBlush || isRoyalElegance ? "Until Walima" : undefined}
                variant={isRoseGoldBlush || isRoyalElegance ? "minimal" : "default"}
              />
            </Section>

            {/* Program Timeline */}
            {!isRoseGoldBlush && !isRoyalElegance && visibleData.programTimeline.length > 0 && (
              <Section theme={theme} background="cream">
                <ProgramTimeline theme={theme} events={visibleData.programTimeline} />
              </Section>
            )}

            {/* Venue */}
            {!isRoseGoldBlush && !isRoyalElegance && (
              <Section theme={theme}>
                <Venue theme={theme} venue={visibleData.venue} />
              </Section>
            )}

            {/* Transportation */}
            {visibleData.transportation && (
              <Section theme={theme} background="cream">
                <Transportation theme={theme} text={visibleData.transportation} />
              </Section>
            )}

            {/* Gifts */}
            {visibleData.giftMessage && (
              <Section theme={theme}>
                <GiftCard theme={theme} message={visibleData.giftMessage} />
              </Section>
            )}

            {/* Contacts */}
            {visibleData.contacts && visibleData.contacts.length > 0 && (
              <Section theme={theme} background="cream">
                <ContactPersons theme={theme} contacts={visibleData.contacts} />
              </Section>
            )}

            {/* Footer */}
            {isRoseGoldBlush || isRoyalElegance ? (
              <motion.div
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 16,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.72,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Footer
                  theme={theme}
                  groom={visibleData.groom.name}
                  bride={visibleData.bride.name}
                  message={visibleData.closingMessage}
                />
              </motion.div>
            ) : (
              <Footer
                theme={theme}
                groom={visibleData.groom.name}
                bride={visibleData.bride.name}
                message={visibleData.closingMessage}
              />
            )}
          </div>
        )}
      </div>
      {isDevPreview && (
        <div className="rose-gold-preview-toggle" role="group" aria-label="Dev data preview">
          {PREVIEW_MODES.map((mode) => (
            <button
              key={mode.id}
              type="button"
              aria-pressed={previewMode === mode.id}
              onClick={() => changePreviewMode(mode.id)}
            >
              {mode.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
