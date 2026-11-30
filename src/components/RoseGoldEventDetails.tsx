"use client";

import { useId, useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { InvitationProgramEvent, InvitationVenue } from "../data/types";
import type { Theme } from "../data/templates";

function getEventMood(title: string) {
  const normalizedTitle = title.toLowerCase();
  if (normalizedTitle.includes("mehndi")) return "mehndi";
  if (normalizedTitle.includes("baraat")) return "baraat";
  if (normalizedTitle.includes("walima")) return "walima";
  return "celebration";
}

function SparkleMark() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2.5 14.4 9.6 21.5 12l-7.1 2.4-2.4 7.1-2.4-7.1L2.5 12l7.1-2.4L12 2.5Z"
        fill="currentColor"
      />
      <circle cx="19.5" cy="4.5" r="1.25" fill="currentColor" />
      <circle cx="4.5" cy="19.5" r="1.25" fill="currentColor" />
    </svg>
  );
}

function VenueMap({
  eventTitle,
  venue,
}: {
  eventTitle: string;
  venue: InvitationVenue;
}) {
  const [copyMessage, setCopyMessage] = useState("");
  const venueQuery = `${venue.name}, ${venue.address}`;
  const directionsUrl =
    venue.mapsUrl ??
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(venueQuery)}`;
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(venueQuery)}&output=embed`;

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(venue.address);
      setCopyMessage("Address copied.");
    } catch {
      setCopyMessage("Could not copy. Please select the address and copy it.");
    }
  };

  return (
    <div className="rose-gold-venue">
      <p className="rose-gold-event__label">{eventTitle} venue</p>
      <div className="rose-gold-map">
        <iframe
          src={embedUrl}
          title={`Google Map showing ${venue.name}, ${venue.address}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="rose-gold-map-actions">
        <a
          className="rose-gold-map__link"
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Get directions to ${venue.name} in Google Maps`}
        >
          <span>Get directions</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </a>
        <button
          className="rose-gold-map__copy"
          type="button"
          onClick={copyAddress}
        >
          Copy address
        </button>
        <span className="rose-gold-map__feedback" role="status" aria-live="polite">
          {copyMessage}
        </span>
      </div>
      <h4>{venue.name}</h4>
      <p className="rose-gold-event__address">{venue.address}</p>
    </div>
  );
}

function ParallaxEventCard({
  event,
  index,
  showSequenceLabel,
}: {
  event: InvitationProgramEvent;
  index: number;
  showSequenceLabel: boolean;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [18, 0, -18]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.985, 1, 0.985]);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{ y: shouldReduceMotion ? 0 : y, scale: shouldReduceMotion ? 1 : scale }}
      className={`rose-gold-event rose-gold-event--${getEventMood(event.title)}`}
    >
      <div className="rose-gold-event__ambient" aria-hidden="true" />
      <div className="rose-gold-event__content">
        {showSequenceLabel && (
          <p className="rose-gold-event__eyebrow">Celebration {index + 1}</p>
        )}
        <h3>{event.title}</h3>
        {event.date && <p className="rose-gold-event__date">{event.date}</p>}
        {event.time && <p className="rose-gold-event__time">{event.time}</p>}
        {event.description && (
          <p className="rose-gold-event__description">{event.description}</p>
        )}
        {event.venue && (
          <VenueMap eventTitle={event.title} venue={event.venue} />
        )}
      </div>
    </motion.article>
  );
}

export function RoseGoldEventDetails({
  theme,
  events,
  royal = false,
}: {
  theme: Theme;
  events: InvitationProgramEvent[];
  royal?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const panelId = useId();

  return (
    <div className={`rose-gold-events${royal ? " royal-elegance-events" : ""}`}>
      <h2
        className="rose-gold-events__heading"
        style={{ color: theme.accent }}
      >
        {royal
          ? events.length === 1
            ? "Walima celebration"
            : "A celebration in three acts"
          : "Wedding celebrations"}
      </h2>
      <p className="rose-gold-events__intro" style={{ color: theme.muted }}>
        {royal
          ? events.length === 1
            ? "Join us for an evening of dinner and celebration."
            : "Three gatherings, woven into one unforgettable story."
          : "Three joyful gatherings, each with its own special moment."}
      </p>

      <LayoutGroup id="rose-gold-celebrations">
        <motion.button
          type="button"
          className={`rose-gold-events__trigger${isOpen ? " is-open" : ""}`}
          style={{
            borderColor: theme.accentLight,
            color: theme.accent,
            backgroundColor: theme.surface,
          }}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
        >
          {!isOpen && (
            <motion.span
              layoutId="rose-gold-moving-seal"
              className="rose-gold-events__seal"
              aria-hidden="true"
              transition={{
                type: "spring",
                stiffness: 360,
                damping: 25,
              }}
            >
              <SparkleMark />
            </motion.span>
          )}
          <span className="rose-gold-events__trigger-label">
            {isOpen ? "Your celebration awaits" : "Open your invitation"}
          </span>
          <span className="rose-gold-events__trigger-hint">
            {isOpen ? "Every moment, gathered here" : "A little surprise is waiting inside"}
          </span>
          <span className="rose-gold-events__trigger-action" aria-hidden="true">
            {isOpen ? "−" : "+"}
          </span>
        </motion.button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={panelId}
              className="rose-gold-events__panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                height: {
                  duration: shouldReduceMotion ? 0 : 0.72,
                  ease: [0.22, 1, 0.36, 1],
                },
                opacity: { duration: shouldReduceMotion ? 0 : 0.28 },
              }}
            >
              <motion.div
                className="rose-gold-events__seal-center"
                layoutId="rose-gold-moving-seal"
                aria-hidden="true"
                transition={{ type: "spring", stiffness: 360, damping: 25 }}
              >
                <SparkleMark />
              </motion.div>
              {events.length === 0 ? (
                <p className="rose-gold-events__empty" role="status">
                  Event details will appear here soon.
                </p>
              ) : (
                <div className="rose-gold-event-list">
                  {events.map((event, index) => (
                    <ParallaxEventCard
                      key={`${event.title}-${event.date ?? index}`}
                      event={event}
                      index={index}
                      showSequenceLabel={events.length > 1}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </LayoutGroup>
    </div>
  );
}
