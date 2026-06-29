export type ThemeKey =
  | "kawaii-cat"
  | "sakura"
  | "starry-night"
  | "teddy-bear"
  | "minimal-romantic";

export type Photo = {
  id: string;
  memory_id: string;
  url: string;
  caption: string | null;
  sort_order: number;
};

export type TimelineItem = {
  id: string;
  memory_id: string;
  date: string;
  title: string;
  description: string;
  image_url: string | null;
  sort_order: number;
};

export type Scan = {
  id: string;
  memory_id: string;
  device_type: string | null;
  country: string | null;
  created_at: string;
};

export type Memory = {
  id: string;
  slug: string;
  couple_names: string;
  relationship_title: string;
  short_description: string;
  love_quote: string;
  long_letter: string;
  anniversary_date: string;
  music_url: string | null;
  theme: ThemeKey;
  cover_image_url: string;
  animations_enabled: boolean;
  is_favorite: boolean;
  view_count: number;
  created_at: string;
  updated_at: string;
  photos: Photo[];
  timeline_items: TimelineItem[];
  scans?: Scan[];
};

export type DashboardStats = {
  totalMemories: number;
  totalScans: number;
  totalPhotos: number;
  recentMemories: Memory[];
};
