import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MemoryExperience } from "@/components/memory/MemoryExperience";
import { getMemoryBySlug } from "@/lib/data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const memory = await getMemoryBySlug(slug);

  if (!memory) {
    return { title: "Memory not found" };
  }

  return {
    title: memory.couple_names,
    description: memory.short_description,
    openGraph: {
      title: `${memory.couple_names} - ${memory.relationship_title}`,
      description: memory.love_quote,
      images: [memory.cover_image_url],
    },
  };
}

export default async function MemoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const memory = await getMemoryBySlug(slug);

  if (!memory) {
    notFound();
  }

  return <MemoryExperience memory={memory} />;
}
