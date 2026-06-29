import type { DashboardStats, Memory } from "./types";

export const demoMemory: Memory = {
  id: "demo-memory",
  slug: "billa",
  couple_names: "Nabilla Putri Afdar",
  relationship_title: "Our Little Forever",
  short_description:
    "A tiny digital scrapbook for the laughs, soft looks, silly photos, and every ordinary day that became ours.",
  love_quote: "Every love story is beautiful, but ours is my favorite.",
  long_letter:
    "Dear love, if this page could hold every small reason I adore you, it would keep growing forever. Thank you for turning simple days into memories I want to replay, for every laugh, every hand held, and every quiet moment that feels like home. I choose you in the loud days, the sleepy days, and all the days we have not met yet.",
  anniversary_date: "2024-02-14",
  music_url: null,
  theme: "kawaii-cat",
  cover_image_url:
    "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1400&q=80",
  animations_enabled: true,
  is_favorite: true,
  view_count: 523,
  created_at: "2026-06-20T08:00:00.000Z",
  updated_at: "2026-06-25T12:30:00.000Z",
  photos: [
    {
      id: "photo-1",
      memory_id: "demo-memory",
      url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
      caption: "The smile that started everything",
      sort_order: 1,
    },
    {
      id: "photo-2",
      memory_id: "demo-memory",
      url: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?auto=format&fit=crop&w=900&q=80",
      caption: "Favorite golden hour",
      sort_order: 2,
    },
    {
      id: "photo-3",
      memory_id: "demo-memory",
      url: "https://images.unsplash.com/photo-1501901609772-df0848060b33?auto=format&fit=crop&w=900&q=80",
      caption: "A date worth saving",
      sort_order: 3,
    },
    {
      id: "photo-4",
      memory_id: "demo-memory",
      url: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=80",
      caption: "Soft little adventure",
      sort_order: 4,
    },
  ],
  timeline_items: [
    {
      id: "timeline-1",
      memory_id: "demo-memory",
      date: "2024-02-14",
      title: "First met",
      description: "A shy hello, a shared joke, and the start of a chapter.",
      image_url:
        "https://images.unsplash.com/photo-1483528234324-9d6dd20c8e88?auto=format&fit=crop&w=700&q=80",
      sort_order: 1,
    },
    {
      id: "timeline-2",
      memory_id: "demo-memory",
      date: "2024-03-03",
      title: "First date",
      description: "Coffee, nervous smiles, and time moving too quickly.",
      image_url: null,
      sort_order: 2,
    },
    {
      id: "timeline-3",
      memory_id: "demo-memory",
      date: "2024-08-18",
      title: "First trip together",
      description: "A small road trip with a playlist we still remember.",
      image_url:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80",
      sort_order: 3,
    },
    {
      id: "timeline-4",
      memory_id: "demo-memory",
      date: "2025-02-14",
      title: "First anniversary",
      description: "One year of choosing each other, loudly and softly.",
      image_url: null,
      sort_order: 4,
    },
  ],
};

export const demoMemories: Memory[] = [
  demoMemory,
  {
    ...demoMemory,
    id: "demo-memory-2",
    slug: "luna-arya",
    couple_names: "Luna ❤️ Arya",
    relationship_title: "Sakura Promises",
    theme: "sakura",
    is_favorite: false,
    view_count: 218,
    created_at: "2026-06-18T10:00:00.000Z",
  },
  {
    ...demoMemory,
    id: "demo-memory-3",
    slug: "mika-rio",
    couple_names: "Mika ❤️ Rio",
    relationship_title: "Under The Same Stars",
    theme: "starry-night",
    is_favorite: true,
    view_count: 884,
    created_at: "2026-06-17T09:00:00.000Z",
  },
];

export const demoStats: DashboardStats = {
  totalMemories: demoMemories.length,
  totalScans: 1625,
  totalPhotos: demoMemories.reduce((sum, memory) => sum + memory.photos.length, 0),
  recentMemories: demoMemories,
};
