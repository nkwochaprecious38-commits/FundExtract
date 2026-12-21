import Link from "next/link";
import type { Metadata } from "next";
import { supabaseServer } from "@/lib/supabase/server";
import { planLimit, planName } from "@/lib/plans";
import UploadZone from "@/components/UploadZone";
import { getUsage } from "@/lib/usage";
export const metadata: Metadata = { title: "Dashboard" };
export const dynamic = "force-dynamic";
export default async function Dashboard() {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  const u = await getUsage(sb, user!.id);
  const { data: docs } = await sb.from("fx_documents").select("id,file_name,status,doc_type,created_at,confidence").order("created_at", { ascending: false }).limit(6);
  const { count: total } = await sb.from("fx_documents").select("id", { count: "exact", head: true });
  const pct = Math.min(100, Math.round((u.used / u.limit) * 100));
  return (<div className="space-y-8">
    <div><h1 className="text-4xl">Welcome back{u.name ? `, ${u.name.split(" ")[0]}` : ""}.</h1><p className="mt-1 text-navy/70">Upload a document to extract structured data.</p></div>
    <div className="grid gap-5 md:grid-cols-3">
      <div className="card"><p className="text-sm font-bold uppercase text-navy/60">Plan</p><p className="mt-1 font-serif text-3xl">{planName(u.plan)}</p><Link href="/app/billing" className="mt-2 inline-block font-bold text-brand">{u.plan === "free" ? "Upgrade →" : "Manage →"}</Link></div>
      <div className="card"><p className="text-sm font-bold uppercase text-navy/60">{u.plan === "free" ? "Trial extractions" : "Extractions this month"}</p><p className="mt-1 font-serif text-3xl">{u.used} / {u.limit}</p><div className="mt-3 h-2 rounded-full bg-ice"><div className="h-2 rounded-full bg-brand" style={{ width: `${pct}%` }} /></div></div>
      <div className="card"><p className="text-sm font-bold uppercase text-navy/60">Documents</p><p className="mt-1 font-serif text-3xl">{total ?? 0}</p><Link href="/app/documents" className="mt-2 inline-block font-bold text-brand">View all →</Link></div>
    </div>
    <UploadZone />
    <div className="card"><h2 className="font-sans text-xl font-bold">Recent documents</h2>
      {(docs ?? []).length === 0 ? <p className="mt-3 text-navy/60">Nothing yet. Upload your first document above.</p> :
        <ul className="mt-3 divide-y divide-navy/10">{docs!.map((d) => <li key={d.id}><Link href={`/app/documents/${d.id}`} className="flex flex-wrap items-center justify-between gap-2 py-3 hover:text-brand"><span className="font-semibold">{d.file_name}</span><span className="text-sm text-navy/60">{d.doc_type?.replaceAll("_", " ") ?? "—"} · {d.status}</span></Link></li>)}</ul>}
    </div>
  </div>);
}
