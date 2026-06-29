import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdminClient, isSupabaseConfigured } from "@/lib/supabase";

function deviceType(userAgent: string) {
  if (/mobile|android|iphone|ipod/i.test(userAgent)) return "mobile";
  if (/ipad|tablet/i.test(userAgent)) return "tablet";
  return "desktop";
}

export async function POST(request: NextRequest) {
  const { memoryId } = await request.json();
  const userAgent = request.headers.get("user-agent") ?? "";
  const country =
    request.headers.get("x-vercel-ip-country") ??
    request.headers.get("cf-ipcountry") ??
    null;

  if (isSupabaseConfigured && process.env.SUPABASE_SERVICE_ROLE_KEY && memoryId) {
    const supabase = createSupabaseAdminClient();
    await supabase.from("scans").insert({
      memory_id: memoryId,
      device_type: deviceType(userAgent),
      country,
      user_agent: userAgent,
    });
    await supabase.rpc("increment_memory_view_count", { memory_uuid: memoryId });
  }

  return NextResponse.json({ ok: true });
}
