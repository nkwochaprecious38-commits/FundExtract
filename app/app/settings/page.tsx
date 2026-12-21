import type { Metadata } from "next";
import { supabaseServer } from "@/lib/supabase/server";
import SettingsForm from "@/components/SettingsForm";
import { getUsage } from "@/lib/usage";
export const metadata: Metadata = { title: "Settings" };
export const dynamic = "force-dynamic";
export default async function Settings() {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser(); const u = await getUsage(sb, user!.id);
  return (<div className="space-y-6"><h1 className="text-4xl">Settings</h1><SettingsForm id={user!.id} email={user!.email ?? ""} name={u.name ?? ""} company={u.company ?? ""} /></div>);
}
