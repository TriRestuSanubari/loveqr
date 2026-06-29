import type { ThemeKey } from "./types";

export const themes: Record<
  ThemeKey,
  {
    name: string;
    accent: string;
    surface: string;
    background: string;
    description: string;
  }
> = {
  "kawaii-cat": {
    name: "Kawaii Cat",
    accent: "#fb6f92",
    surface: "bg-white/75",
    background:
      "from-rose-100 via-pink-50 to-violet-100 text-rose-950 selection:bg-pink-200",
    description: "Soft paws, blush hearts, and scrapbook cuteness.",
  },
  sakura: {
    name: "Sakura",
    accent: "#f472b6",
    surface: "bg-rose-50/80",
    background:
      "from-pink-100 via-rose-50 to-orange-50 text-stone-900 selection:bg-rose-200",
    description: "Falling petals and tender spring tones.",
  },
  "starry-night": {
    name: "Starry Night",
    accent: "#a78bfa",
    surface: "bg-indigo-950/45",
    background:
      "from-slate-950 via-indigo-950 to-fuchsia-950 text-violet-50 selection:bg-violet-400/50",
    description: "Moonlit memories, glittering stars, deeper romance.",
  },
  "teddy-bear": {
    name: "Teddy Bear",
    accent: "#f59e0b",
    surface: "bg-amber-50/80",
    background:
      "from-amber-100 via-rose-50 to-pink-100 text-amber-950 selection:bg-amber-200",
    description: "Cozy plush warmth with honey-pink details.",
  },
  "minimal-romantic": {
    name: "Minimal Romantic",
    accent: "#e11d48",
    surface: "bg-white/80",
    background:
      "from-white via-rose-50 to-stone-100 text-zinc-950 selection:bg-rose-200",
    description: "Clean, premium, and quietly sentimental.",
  },
};

export const themeOptions = Object.entries(themes).map(([value, theme]) => ({
  value: value as ThemeKey,
  label: theme.name,
  description: theme.description,
}));
