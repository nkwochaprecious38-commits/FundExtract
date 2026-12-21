import Link from "next/link";
import type { Metadata } from "next";
import { Download } from "lucide-react";
import { supabaseServer } from "@/lib/supabase/server";
import UploadZone from "@/components/UploadZone";
export const metadata: Metadata = { title: "Documents" };
export const dynamic = "force-dynamic";
const BADGE: Record<string, string> = { extracted: "bg-mint/40", failed: "bg-red-100 text-red-800", processing: "bg-yellow-100", uploaded: "bg-ice" };
export default async function Docs() {
  const sb = await supabaseServer();
  const { data: docs } = await sb.from("fx_documents").select("id,file_name,status,doc_type,created_at,confidence,reviewed,extracted").order("created_at", { ascending: false });
  return (<div className="space-y-6">
    <div className="flex flex-wrap items-end justify-between gap-3"><h1 className="text-4xl">Documents</h1>{(docs ?? []).length > 0 && <a href="/api/export?format=csv" className="btn-outline !py-2 flex gap-2"><Download className="h-4 w-4" />Export CSV</a>}</div>
    <UploadZone />
    <div className="card overflow-x-auto !p-0">
      <table className="w-full min-w-[640px] text-left"><thead className="bg-navy text-sm uppercase text-white"><tr>{["File", "Type", "Fund", "Status", "Confidence", "Reviewed"].map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-navy/10">
          {(docs ?? []).map((d) => (<tr key={d.id} className="hover:bg-ice/50">
            <td className="px-4 py-3"><Link href={`/app/documents/${d.id}`} className="font-semibold text-brand">{d.file_name}</Link></td>
            <td className="px-4 py-3">{d.doc_type?.replaceAll("_", " ") ?? "—"}</td><td className="px-4 py-3">{(d.extracted as { fund_name?: string } | null)?.fund_name ?? "—"}</td>
            <td className="px-4 py-3"><span className={`rounded-full px-3 py-1 text-sm font-semibold ${BADGE[d.status]}`}>{d.status}</span></td>
            <td className="px-4 py-3">{d.confidence != null ? `${Math.round(Number(d.confidence) * 100)}%` : "—"}</td><td className="px-4 py-3">{d.reviewed ? "Yes" : "No"}</td></tr>))}
          {(docs ?? []).length === 0 && <tr><td colSpan={6} className="px-4 py-10 text-center text-navy/60">No documents yet.</td></tr>}
        </tbody></table></div></div>);
}
