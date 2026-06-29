import "server-only";

import { cache } from "react";
import { demoMemories, demoMemory, demoStats } from "./mock-data";
import { createSupabaseAdminClient, isSupabaseConfigured } from "./supabase";
import type { DashboardStats, Memory, Photo, TimelineItem } from "./types";

type MemoryRow = Omit<Memory, "photos" | "timeline_items" | "scans">;

function normalizeMemory(
  memory: MemoryRow & {
    photos?: Photo[] | null;
    timeline_items?: TimelineItem[] | null;
  },
): Memory {
  return {
    ...memory,
    photos: (memory.photos ?? []).sort((a, b) => a.sort_order - b.sort_order),
    timeline_items: (memory.timeline_items ?? []).sort(
      (a, b) => a.sort_order - b.sort_order,
    ),
  };
}

export const getMemoryBySlug = cache(async (slug: string): Promise<Memory | null> => {
  if (!isSupabaseConfigured || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return demoMemories.find((memory) => memory.slug === slug) ?? demoMemory;
  }

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("memories")
    .select("*, photos(*), timeline_items(*)")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error(error);
    return null;
  }

  return data ? normalizeMemory(data as MemoryRow & { photos: Photo[]; timeline_items: TimelineItem[] }) : null;
});

export async function getMemoryById(id: string): Promise<Memory | null> {
  if (!isSupabaseConfigured || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return demoMemories.find((memory) => memory.id === id) ?? demoMemory;
  }

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("memories")
    .select("*, photos(*), timeline_items(*)")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error(error);
    return null;
  }

  return data ? normalizeMemory(data as MemoryRow & { photos: Photo[]; timeline_items: TimelineItem[] }) : null;
}

export async function getMemories(): Promise<Memory[]> {
  if (!isSupabaseConfigured || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return demoMemories;
  }

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("memories")
    .select("*, photos(*), timeline_items(*)")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    return [];
  }

  return (data ?? []).map((memory) =>
    normalizeMemory(memory as MemoryRow & { photos: Photo[]; timeline_items: TimelineItem[] }),
  );
}

export async function getDashboardStats(): Promise<DashboardStats> {
  if (!isSupabaseConfigured || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return demoStats;
  }

  const supabase = createSupabaseAdminClient();
  const [memories, scans, photos] = await Promise.all([
    supabase.from("memories").select("*, photos(*), timeline_items(*)").order("created_at", { ascending: false }),
    supabase.from("scans").select("id", { count: "exact", head: true }),
    supabase.from("photos").select("id", { count: "exact", head: true }),
  ]);

  if (memories.error) {
    console.error(memories.error);
  }

  return {
    totalMemories: memories.data?.length ?? 0,
    totalScans: scans.count ?? 0,
    totalPhotos: photos.count ?? 0,
    recentMemories: (memories.data ?? []).slice(0, 5).map((memory) =>
      normalizeMemory(memory as MemoryRow & { photos: Photo[]; timeline_items: TimelineItem[] }),
    ),
  };
}

export function getPublicUrl(slug: string) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return `${siteUrl.replace(/\/$/, "")}/memory/${slug}`;
}
