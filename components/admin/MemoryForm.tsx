"use client";

import { useMemo, useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import { saveMemory } from "@/lib/actions";
import { themeOptions } from "@/lib/themes";
import type { Memory, TimelineItem } from "@/lib/types";

type DraftTimeline = Pick<TimelineItem, "date" | "title" | "description" | "image_url">;

const emptyTimeline: DraftTimeline = {
  date: "",
  title: "",
  description: "",
  image_url: "",
};

export function MemoryForm({ memory }: { memory?: Memory | null }) {
  const [timeline, setTimeline] = useState<DraftTimeline[]>(
    memory?.timeline_items.map(({ date, title, description, image_url }) => ({
      date,
      title,
      description,
      image_url,
    })) ?? [
      { date: "", title: "First met", description: "", image_url: "" },
      { date: "", title: "First date", description: "", image_url: "" },
    ],
  );

  const timelineJson = useMemo(() => JSON.stringify(timeline), [timeline]);

  function updateTimeline(index: number, key: keyof DraftTimeline, value: string) {
    setTimeline((items) =>
      items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [key]: value } : item,
      ),
    );
  }

  return (
    <form action={saveMemory} className="space-y-6">
      <input name="id" type="hidden" value={memory?.id ?? ""} />
      <input name="timeline_json" type="hidden" value={timelineJson} />

      <section className="admin-panel">
        <div>
          <p className="admin-eyebrow">Story Basics</p>
          <h1 className="admin-title">{memory ? "Edit memory" : "Create memory"}</h1>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="field-label">
            Couple names
            <input className="field-input" name="couple_names" required defaultValue={memory?.couple_names ?? ""} placeholder="Nabilla Putri Afdar" />
          </label>
          <label className="field-label">
            Relationship title
            <input className="field-input" name="relationship_title" defaultValue={memory?.relationship_title ?? ""} placeholder="Our Little Forever" />
          </label>
          <label className="field-label">
            Custom slug
            <input className="field-input" name="slug" defaultValue={memory?.slug ?? ""} placeholder="auto-generated if empty" />
          </label>
          <label className="field-label">
            Anniversary date
            <input className="field-input" name="anniversary_date" type="date" defaultValue={memory?.anniversary_date ?? ""} />
          </label>
        </div>
        <label className="field-label">
          Short description
          <textarea className="field-textarea" name="short_description" rows={3} defaultValue={memory?.short_description ?? ""} />
        </label>
        <label className="field-label">
          Love quote
          <input className="field-input" name="love_quote" defaultValue={memory?.love_quote ?? ""} />
        </label>
        <label className="field-label">
          Long letter
          <textarea className="field-textarea min-h-48" name="long_letter" defaultValue={memory?.long_letter ?? ""} />
        </label>
      </section>

      <section className="admin-panel">
        <div>
          <p className="admin-eyebrow">Media & Theme</p>
          <h2 className="section-title">Uploads, URLs, and animations</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="field-label">
            Cover image URL
            <input className="field-input" name="cover_image_url" defaultValue={memory?.cover_image_url ?? ""} placeholder="Supabase Storage public URL" />
          </label>
          <label className="field-label">
            Background music URL
            <input className="field-input" name="music_url" defaultValue={memory?.music_url ?? ""} placeholder="MP3 public URL" />
          </label>
        </div>
        <label className="field-label">
          Photo URLs, one per line
          <textarea className="field-textarea" name="photo_urls" rows={5} defaultValue={memory?.photos.map((photo) => photo.url).join("\n") ?? ""} />
        </label>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="field-label">
            Theme
            <select className="field-input" name="theme" defaultValue={memory?.theme ?? "kawaii-cat"}>
              {themeOptions.map((theme) => (
                <option key={theme.value} value={theme.value}>
                  {theme.label}
                </option>
              ))}
            </select>
          </label>
          <div className="grid content-end gap-3 sm:grid-cols-2">
            <label className="toggle-label">
              <input name="animations_enabled" type="checkbox" defaultChecked={memory?.animations_enabled ?? true} />
              Animations
            </label>
            <label className="toggle-label">
              <input name="is_favorite" type="checkbox" defaultChecked={memory?.is_favorite ?? false} />
              Favorite
            </label>
          </div>
        </div>
      </section>

      <section className="admin-panel">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="admin-eyebrow">Timeline</p>
            <h2 className="section-title">Milestone memories</h2>
          </div>
          <button
            className="secondary-button"
            type="button"
            onClick={() => setTimeline((items) => [...items, emptyTimeline])}
          >
            <FiPlus /> Add item
          </button>
        </div>
        <div className="space-y-4">
          {timeline.map((item, index) => (
            <div className="rounded-3xl border border-rose-100 bg-rose-50/50 p-4" key={index}>
              <div className="grid gap-3 md:grid-cols-[160px_1fr_auto]">
                <input className="field-input" type="date" value={item.date} onChange={(event) => updateTimeline(index, "date", event.target.value)} />
                <input className="field-input" value={item.title} placeholder="First date" onChange={(event) => updateTimeline(index, "title", event.target.value)} />
                <button className="icon-button" type="button" onClick={() => setTimeline((items) => items.filter((_, itemIndex) => itemIndex !== index))}>
                  <FiTrash2 />
                </button>
              </div>
              <textarea className="field-textarea mt-3" rows={2} value={item.description} placeholder="What happened?" onChange={(event) => updateTimeline(index, "description", event.target.value)} />
              <input className="field-input mt-3" value={item.image_url ?? ""} placeholder="Optional image URL" onChange={(event) => updateTimeline(index, "image_url", event.target.value)} />
            </div>
          ))}
        </div>
      </section>

      <div className="sticky bottom-20 z-20 flex justify-end md:bottom-4">
        <button className="primary-button" type="submit">
          Save memory
        </button>
      </div>
    </form>
  );
}
