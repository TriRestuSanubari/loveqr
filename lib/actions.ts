"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseAdminClient, createSupabaseServerClient, isSupabaseConfigured } from "./supabase";
import type { ThemeKey } from "./types";

function value(formData: FormData, key: string, fallback = "") {
  return String(formData.get(key) ?? fallback).trim();
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 40);
}

function uniqueSlug(coupleNames: string) {
  const seed = slugify(coupleNames) || "our-story";
  return `${seed}-${Math.random().toString(36).slice(2, 8)}`;
}

export async function login(formData: FormData) {
  if (!isSupabaseConfigured) {
    redirect("/admin");
  }

  const supabase = await createSupabaseServerClient();
  const email = value(formData, "email");
  const password = value(formData, "password");
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect("/admin/login?error=Invalid%20email%20or%20password");
  }

  redirect("/admin");
}

export async function logout() {
  if (isSupabaseConfigured) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  }

  redirect("/admin/login");
}

export async function saveMemory(formData: FormData) {
  if (!isSupabaseConfigured || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    redirect("/admin?demo=saved");
  }

  const supabase = createSupabaseAdminClient();
  const id = value(formData, "id");
  const coupleNames = value(formData, "couple_names", "Our Story");
  const slug = value(formData, "slug") || uniqueSlug(coupleNames);
  const payload = {
    slug,
    couple_names: coupleNames,
    relationship_title: value(formData, "relationship_title", "Our Story"),
    short_description: value(formData, "short_description"),
    love_quote: value(
      formData,
      "love_quote",
      "Every love story is beautiful, but ours is my favorite.",
    ),
    long_letter: value(formData, "long_letter"),
    anniversary_date: value(formData, "anniversary_date"),
    music_url: value(formData, "music_url") || null,
    theme: (value(formData, "theme", "kawaii-cat") as ThemeKey) || "kawaii-cat",
    cover_image_url:
      value(formData, "cover_image_url") ||
      "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1400&q=80",
    animations_enabled: formData.get("animations_enabled") === "on",
    is_favorite: formData.get("is_favorite") === "on",
  };

  const { data, error } = id
    ? await supabase.from("memories").update(payload).eq("id", id).select("id, slug").single()
    : await supabase.from("memories").insert(payload).select("id, slug").single();

  if (error) {
    throw new Error(error.message);
  }

  const memoryId = data.id as string;
  const photoUrls = value(formData, "photo_urls")
    .split("\n")
    .map((url) => url.trim())
    .filter(Boolean);

  await supabase.from("photos").delete().eq("memory_id", memoryId);
  if (photoUrls.length) {
    await supabase.from("photos").insert(
      photoUrls.map((url, index) => ({
        memory_id: memoryId,
        url,
        caption: null,
        sort_order: index + 1,
      })),
    );
  }

  const timelineJson = value(formData, "timeline_json", "[]");
  let timelineItems: Array<{ date: string; title: string; description: string; image_url?: string }> = [];
  try {
    timelineItems = JSON.parse(timelineJson);
  } catch {
    timelineItems = [];
  }

  await supabase.from("timeline_items").delete().eq("memory_id", memoryId);
  if (timelineItems.length) {
    await supabase.from("timeline_items").insert(
      timelineItems.map((item, index) => ({
        memory_id: memoryId,
        date: item.date,
        title: item.title,
        description: item.description,
        image_url: item.image_url || null,
        sort_order: index + 1,
      })),
    );
  }

  revalidatePath("/admin");
  revalidatePath(`/memory/${data.slug}`);
  redirect("/admin");
}

export async function deleteMemory(formData: FormData) {
  const id = value(formData, "id");

  if (isSupabaseConfigured && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const supabase = createSupabaseAdminClient();
    await supabase.from("memories").delete().eq("id", id);
  }

  revalidatePath("/admin");
  redirect("/admin");
}
