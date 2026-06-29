import { NextResponse } from "next/server";
import { getMemories } from "@/lib/data";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  await requireAdmin();
  const memories = await getMemories();
  return NextResponse.json({ memories });
}
