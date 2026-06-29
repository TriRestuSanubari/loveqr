import "server-only";

import { redirect } from "next/navigation";
import { createSupabaseServerClient, isSupabaseConfigured } from "./supabase";

export async function requireAdmin() {
  if (!isSupabaseConfigured) {
    return null;
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  return user;
}
