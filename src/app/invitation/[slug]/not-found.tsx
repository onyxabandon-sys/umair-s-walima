"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6"
      style={{
        background: "linear-gradient(135deg, #FBE9EC 0%, #F8DDE2 100%)",
        fontFamily: "'Cormorant Garamond', serif",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "clamp(4rem, 12vw, 7rem)",
            color: "#8B1A3A",
            lineHeight: 1,
            marginBottom: "0.5rem",
          }}
        >
          404
        </h1>
        <p
          style={{
            fontSize: "1.1rem",
            color: "#A66B7A",
            marginBottom: "2rem",
            fontStyle: "italic",
          }}
        >
          This invitation could not be found
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-white font-semibold"
          style={{
            background: "#8B1A3A",
            fontFamily: "'Playfair Display', serif",
            fontSize: "0.85rem",
            letterSpacing: "0.12em",
            textDecoration: "none",
            boxShadow: "0 8px 25px rgba(139,26,58,0.3)",
          }}
        >
          ← Back to Home
        </Link>
      </motion.div>
    </div>
  );
}
