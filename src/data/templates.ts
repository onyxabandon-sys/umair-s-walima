import { TemplateId } from "./types";

/* ========== THEME (all colors + scratch in one object) ========== */
export interface Theme {
  /** Main accent color — buttons, headings, icons */
  accent: string;
  /** Lighter accent — borders, hovers, highlights */
  accentLight: string;
  /** Page background */
  base: string;
  /** Alternate section background (cream/secondary surface) */
  surface: string;
  /** Primary text on base/surface */
  text: string;
  /** Muted/secondary text */
  muted: string;
  /** Border / divider color */
  border: string;
  /** Text color overlaid on the hero video (must contrast with video) */
  heroText: string;
  /** Background shown before video plays */
  heroBg: string;
  /** Gradient overlay on top of video */
  overlayGradient: string;
  /** Gradient for the welcome section (after hero) */
  welcomeGradient: string;
  /** Scratch card colors */
  scratch: {
    /** Top of foil gradient */
    gradStart: string;
    /** Middle of foil gradient */
    gradMid: string;
    /** Bottom of foil gradient */
    gradEnd: string;
    /** Sparkle / dot color on foil */
    sparkle: string;
    /** Inner pattern fill color shown after scratch */
    patternFill: string;
    /** Outline color shown after scratch is complete */
    outline: string;
    /** Elegant border stroke (rgba) around the heart */
    border: string;
    /** Fine foil texture color (RGB) */
    textureRgb: { r: number; g: number; b: number };
  };
}

/* ========== TEMPLATE (everything in one object) ========== */
export interface Template {
  id: TemplateId;
  name: string;
  description: string;
  video: string;
  /** Content reveal delay in ms (auto-tuned per video length) */
  revealDelay: number;
  /** Theme palette + scratch colors */
  theme: Theme;
}

/* ========== ALL TEMPLATES ========== */
export const templates: Template[] = [
  {
    id: "royal-prestige",
    name: "Royal Prestige",
    description:
      "Pink & burgundy elegance with curtain door reveal and sparkly scratch card.",
    video: "/royal-prestige.mp4",
    revealDelay: 5500,
    theme: {
      accent: "#8B1A3A",
      accentLight: "#C4607A",
      base: "#FBE9EC",
      surface: "#F8DDE2",
      text: "#3D0E1A",
      muted: "#A66B7A",
      border: "#E8C4CC",
      heroText: "#fbe6ea",
      heroBg: "#0B0E16",
      overlayGradient:
        "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.55) 100%)",
      welcomeGradient:
        "linear-gradient(to bottom, #1E2538 0%, #2E3344 25%, #8E8990 60%, #FBE9EC 100%)",
      scratch: {
        gradStart: "#fbe2e8",
        gradMid: "#c97a8c",
        gradEnd: "#4a1525",
        sparkle: "#fbe6ea", outline: "#c97a8c", patternFill: "#c97a8c", border: "rgba(201, 122, 140, 0.45)",
        textureRgb: { r: 190, g: 105, b: 125 },
      },
    },
  },
  {
    id: "royal-majesty",
    name: "Royal Majesty",
    description:
      "Modern navy blue with elegant typography and refined aesthetics.",
    video: "/royal-majesty.mp4",
    revealDelay: 4000,
    theme: {
      accent: "#3A5E8A",
      accentLight: "#7D93AB",
      base: "#F2F6FA",
      surface: "#E8EFF6",
      text: "#1E3142",
      muted: "#5E7184",
      border: "#C5D5E3",
      heroText: "#20303F",
      heroBg: "#DFE7EF",
      overlayGradient:
        "linear-gradient(to bottom, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.1) 50%, rgba(0,0,0,0.15) 100%)",
      welcomeGradient:
        "linear-gradient(to bottom, #B4B8BC 0%, #B4B8BC 18%, #ccd6de 55%, #EEF3F8 100%)",
      scratch: {
        gradStart: "#eef3f8",
        gradMid: "#9fb2c6",
        gradEnd: "#4a5f78",
        sparkle: "#f5f9fd", outline: "#7d93ab", patternFill: "#9fb2c6", border: "rgba(125, 147, 171, 0.45)",
        textureRgb: { r: 140, g: 160, b: 185 },
      },
    },
  },
  {
    id: "rose-gold-blush",
    name: "Rose Gold Blush",
    description:
      "Warm rose gold with luxurious cinematic motion storytelling.",
    video: "/rose-gold-blush.mp4",
    revealDelay: 4000,
    theme: {
      accent: "#8B5436",
      accentLight: "#B87A5E",
      base: "#F8EFE6",
      surface: "#F3E9E2",
      text: "#3D322B",
      muted: "#786959",
      border: "#D8CFC4",
      heroText: "#fbe8da",
      heroBg: "#0F0F0F",
      overlayGradient:
        "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.15) 45%, rgba(0,0,0,0.55) 100%)",
      welcomeGradient:
        "linear-gradient(to bottom, #564A42 0%, #7A6A5F 45%, #C7B6A8 78%, #F3E9E2 100%)",
      scratch: {
        gradStart: "#fbe5d6",
        gradMid: "#c98b6e",
        gradEnd: "#6e3c2a",
        sparkle: "#fff0e1",
        outline: "#B87A5E",
        patternFill: "#B87A5E",
        border: "rgba(184, 122, 94, 0.45)",
        textureRgb: { r: 201, g: 139, b: 110 },
      },
    },
  },
  {
    id: "royal-grace",
    name: "Royal Grace",
    description:
      "Elegant olive sage with warm cream tones and refined sophistication.",
    video: "/royal-grace.mp4",
    revealDelay: 4000,
    theme: {
      accent: "#5A5D3D",
      accentLight: "#8A7A4E",
      base: "#F6F1E3",
      surface: "#EFE8D5",
      text: "#36381F",
      muted: "#5E6053",
      border: "#D6D0BA",
      heroText: "#3b4432",
      heroBg: "#5c6650",
      overlayGradient:
        "linear-gradient(to bottom, rgba(92,102,80,0.1) 0%, rgba(92,102,80,0.05) 50%, rgba(0,0,0,0.15) 100%)",
      welcomeGradient:
        "linear-gradient(to bottom, #DDCBB1 0%, #DDCBB1 18%, #E9DEC7 55%, #F7F2E6 100%)",
      scratch: {
        gradStart: "#eee6d2",
        gradMid: "#9aa584",
        gradEnd: "#4a5540",
        sparkle: "#f7f2e6",
        outline: "#5A5D3D",
        patternFill: "#8A7A4E",
        border: "rgba(90, 93, 61, 0.45)",
        textureRgb: { r: 154, g: 165, b: 132 },
      },
    },
  },
  {
    id: "royal-heritage",
    name: "Royal Heritage",
    description:
      "Modern navy blue with gold accents and elegant typography.",
    video: "/royal-heritage.mp4",
    revealDelay: 4000,
    theme: {
      accent: "#3A5E8A",
      accentLight: "#7D93AB",
      base: "#F2F6FA",
      surface: "#E8EFF6",
      text: "#1E3142",
      muted: "#5E7184",
      border: "#C5D5E3",
      heroText: "#f3e6c8",
      heroBg: "#0E0D0B",
      overlayGradient:
        "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.55) 100%)",
      welcomeGradient:
        "linear-gradient(to bottom, #5C5650 0%, #5C5650 18%, #a0a1a2 55%, #E5EDF5 100%)",
      scratch: {
        gradStart: "#dbe9f6",
        gradMid: "#3d6f9e",
        gradEnd: "#0f2a47",
        sparkle: "#e0f0fc",
        outline: "#7D93AB",
        patternFill: "#9fb2c6",
        border: "rgba(61, 111, 158, 0.45)",
        textureRgb: { r: 140, g: 160, b: 185 },
      },
    },
  },
  {
    id: "royal-elegance",
    name: "Royal Elegance",
    description:
      "Warm brown and crimson tones with luxurious cinematic details.",
    video: "/royal-elegance-royal.mp4",
    revealDelay: 4000,
    theme: {
      accent: "#765719",
      accentLight: "#947323",
      base: "#F5F0E5",
      surface: "#EFE6D6",
      text: "#514019",
      muted: "#66572f",
      border: "#C7AE70",
      heroText: "#F0D994",
      heroBg: "#EEE7D8",
      overlayGradient:
        "linear-gradient(to bottom, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.1) 50%, rgba(0,0,0,0.15) 100%)",
      welcomeGradient:
        "linear-gradient(to bottom, #D4C0A7 0%, #D4C0A7 18%, #E7D9C4 56%, #F5EFE4 100%)",
      scratch: {
        gradStart: "#c9826f",
        gradMid: "#9a4a3c",
        gradEnd: "#71352b",
        sparkle: "#fff6e5",
        outline: "#813327",
        patternFill: "#9a4a3c",
        border: "rgba(154, 74, 60, 0.45)",
        textureRgb: { r: 154, g: 74, b: 60 },
      },
    },
  },
];

/* ========== SINGLE GETTER ========== */
export function getTemplate(id: TemplateId): Template | undefined {
  if (id !== "royal-elegance") return undefined;
  return templates.find((t) => t.id === id);
}
