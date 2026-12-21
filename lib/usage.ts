import type { SupabaseClient } from "@supabase/supabase-js";
import { planLimit } from "@/lib/plans";
export async function getUsage(sb: SupabaseClient, userId: string) {
  const { data: p } = await sb.from("fx_profiles").select("plan,plan_status,full_name,company").eq("id", userId).maybeSingle();
  const plan = p?.plan_status === "active" ? p.plan : "free";
  const since = plan === "free" ? "1970-01-01" : new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString();
  const { count } = await sb.from("fx_usage_events").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("created_at", since);
  return { plan: plan as string, used: count ?? 0, limit: planLimit(plan), name: p?.full_name as string | null, company: p?.company as string | null };
}
