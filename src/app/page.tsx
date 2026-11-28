"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { getAllSlugs, getUserBySlug } from "../data/users";
import { getTemplate } from "../data/templates";
import { VideoPoster } from "../components/VideoPoster";
import { WaveDivider } from "../components/index";

/* ========== STATIC WEDDING DATA ========== */
const WEDDING = {
  groomName: "Tabish",
  groomFull: "Tabish Dehlvi",
  // brideName: "Laiba",
  brideFull: "Daughter of Mohammed Akram",
  date: "2026-11-28",
  dateFormatted: "November 28, 2026",
  time: "7:30 PM",
  venue: "Mubeen Banquet, Karachi",
  tagline: "Request the honour of your presence",
};

export default function Home() {
  const slugs = getAllSlugs();

  const cards = slugs.map((slug) => {
    const user = getUserBySlug(slug);
    if (!user) return null;
    const tmpl = getTemplate(user.template);
    if (!tmpl) return null;
    return { user, tmpl, slug };
  }).filter(Boolean) as Array<{
    user: NonNullable<ReturnType<typeof getUserBySlug>>;
    tmpl: NonNullable<ReturnType<typeof getTemplate>>;
    slug: string;
  }>;

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, #FBE9EC 0%, #F8DDE2 50%, #FBE9EC 100%)",
        fontFamily: "'Cormorant Garamond', serif",
        color: "#3D0E1A",
      }}
    >
      {/* ========== HERO ========== */}
      <section
        className="relative overflow-hidden"
        style={{ padding: "64px 24px 48px", textAlign: "center" }}
      >
        {/* Decorative top ornaments */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: 16,
            left: 16,
            right: 16,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#8B1A3A",
            opacity: 0.4,
          }}
        >
          <span style={{ fontSize: 20 }}>✦</span>
          <span style={{ fontSize: 14, letterSpacing: "0.3em" }}>~ ✦ ~</span>
          <span style={{ fontSize: 20 }}>✦</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: 520, margin: "0 auto" }}
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(0.8rem, 2vw, 0.95rem)",
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: "#A66B7A",
              marginBottom: 16,
              fontWeight: 500,
            }}
          >
            {WEDDING.tagline}
          </p>

          <p
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: "clamp(1.6rem, 5vw, 2.2rem)",
              color: "#C4607A",
              marginBottom: 8,
              fontWeight: 400,
            }}
          >
            Together with their families
          </p>

          <h1
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: "clamp(3rem, 10vw, 5rem)",
              color: "#8B1A3A",
              fontWeight: 400,
              lineHeight: 1.1,
              marginBottom: 4,
            }}
          >
            {WEDDING.groomFull}
          </h1>

          <p
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: "clamp(2rem, 6vw, 3rem)",
              color: "#C4607A",
              fontWeight: 400,
              margin: "8px 0",
            }}
          >
            &amp;
          </p>

          <h1
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: "clamp(3rem, 10vw, 5rem)",
              color: "#8B1A3A",
              fontWeight: 400,
              lineHeight: 1.1,
              marginBottom: 24,
            }}
          >
            {WEDDING.brideFull}
          </h1>

          <WaveDivider color="#8B1A3A" width={80} heartSize={14} />

          <div
            style={{
              marginTop: 24,
              marginBottom: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
            }}
          >
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1rem, 2.5vw, 1.15rem)",
                fontWeight: 600,
                color: "#5C0E26",
                letterSpacing: "0.05em",
              }}
            >
              {WEDDING.dateFormatted}
            </p>
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(0.9rem, 2.2vw, 1rem)",
                color: "#A66B7A",
                letterSpacing: "0.1em",
              }}
            >
              at {WEDDING.time}
            </p>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(0.9rem, 2.2vw, 1rem)",
                color: "#A66B7A",
                fontStyle: "italic",
                marginTop: 4,
              }}
            >
              {WEDDING.venue}
            </p>
          </div>
        </motion.div>
      </section>

      {/* ========== INVITATIONS SECTION ========== */}
      <section style={{ padding: "24px 24px 64px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <h2
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: "clamp(1.8rem, 4.5vw, 2.5rem)",
                color: "#8B1A3A",
                fontWeight: 400,
                marginBottom: 8,
              }}
            >
              Choose Your Invitation
            </h2>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(0.95rem, 2vw, 1.05rem)",
                color: "#A66B7A",
                fontStyle: "italic",
              }}
            >
              {cards.length} beautifully designed templates — pick the one that speaks to you
            </p>
          </div>

          {/* Cards grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: 24,
            }}
          >
            {cards.map(({ user, tmpl, slug }, i) => (
              <motion.div
                key={slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <InvitationCard
                  slug={slug}
                  templateName={tmpl.name}
                  theme={tmpl.theme}
                  templateDescription={tmpl.description}
                  videoUrl={tmpl.video}
                  groomName={user.groom.name}
                  // brideName={user.bride.name}
                  weddingDate={WEDDING.dateFormatted}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer
        style={{
          padding: "32px 24px",
          textAlign: "center",
          background: "#8B1A3A",
          color: "#FBE9EC",
        }}
      >
        <p
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "clamp(1.3rem, 3.5vw, 1.6rem)",
            marginBottom: 4,
          }}
        >
          {/* With love, {WEDDING.groomName} &amp; {WEDDING.brideName} */}
          With love and blessings
        </p>
        <p
          style={{
            fontSize: "0.85rem",
            color: "#F8DDE2",
            letterSpacing: "0.15em",
            opacity: 0.8,
          }}
        >
          {WEDDING.dateFormatted}
        </p>
      </footer>
    </div>
  );
}

/* ========== INVITATION CARD ========== */
function InvitationCard({
  slug,
  templateName,
  templateDescription,
  videoUrl,
  groomName,
  // brideName,
  weddingDate,
  theme,
}: {
  slug: string;
  templateName: string;
  templateDescription: string;
  videoUrl: string;
  groomName: string;
  // brideName: string;
  weddingDate: string;
  theme: NonNullable<ReturnType<typeof getTemplate>>["theme"];
}) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      style={{
        borderRadius: 16,
        overflow: "hidden",
        background: "#fff",
        border: `1px solid ${theme.accentLight}`,
        boxShadow: `0 4px 20px ${theme.accent}10`,
      }}
    >
      {/* Video preview */}
      <Link
        href={`/invitation/${slug}`}
        style={{ textDecoration: "none", color: "inherit", display: "block" }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "9 / 16",
            background: "#0B0E16",
          }}
        >
          <VideoPoster videoUrl={videoUrl} />
          {/* Gradient overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.85) 100%)",
              pointerEvents: "none",
            }}
          />
          {/* Template badge */}
          <div
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              padding: "5px 12px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.25)",
              color: "#fff",
              fontSize: "0.7rem",
              fontFamily: "'Playfair Display', serif",
              letterSpacing: "0.15em",
              fontWeight: 600,
            }}
          >
            {templateName.toUpperCase()}
          </div>
          {/* Couple overlay */}
          <div
            style={{
              position: "absolute",
              bottom: 12,
              left: 12,
              right: 12,
              textAlign: "center",
              color: "#fff",
            }}
          >
            <p
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: "1.5rem",
                lineHeight: 1.2,
                textShadow: "0 2px 8px rgba(0,0,0,0.7)",
              }}
            >
              {/* {groomName} &amp; {brideName} */}
              {groomName}
            </p>
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "0.75rem",
                letterSpacing: "0.15em",
                marginTop: 2,
                opacity: 0.85,
              }}
            >
              {weddingDate}
            </p>
          </div>
        </div>
      </Link>

      {/* Card body */}
      <div style={{ padding: "16px 18px 20px" }}>
        <h3
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "1.4rem",
            color: theme.accent,
            marginBottom: 4,
          }}
        >
          {templateName}
        </h3>
        <p
          style={{
            fontSize: "0.85rem",
            color: theme.muted,
            lineHeight: 1.5,
            marginBottom: 14,
            minHeight: 40,
          }}
        >
          {templateDescription}
        </p>
        <Link
          href={`/invitation/${slug}`}
          className="inline-flex items-center justify-center gap-2 w-full"
          style={{
            padding: "12px 16px",
            borderRadius: 10,
            background: theme.accent,
            color: "#fff",
            fontFamily: "'Playfair Display', serif",
            fontSize: "0.8rem",
            letterSpacing: "0.15em",
            fontWeight: 600,
            textDecoration: "none",
            textAlign: "center",
            boxShadow: `0 4px 12px ${theme.accent}33`,
          }}
        >
          OPEN INVITATION →
        </Link>
      </div>
    </motion.div>
  );
}
