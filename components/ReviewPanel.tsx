"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import { FIELD_LABELS } from "@/lib/extract-schema";

type Doc = { id: string; status: string; error: string | null; extracted: Record<string, unknown> | null; reviewed: boolean; storage_path: string };
const NUMERIC = new Set(["amount", "beginning_balance", "contributions", "distributions", "ending_nav", "unfunded_commitment", "total_commitment"]);
export default function ReviewPanel({ doc }: { doc: Doc }) {
  const router = useRouter(); const sb = supabaseBrowser();
  const warnings = (doc.extracted?.warnings as string[] | undefined) ?? [];
  const keys = Object.keys(FIELD_LABELS);
  const [vals, setVals] = useState<Record<string, string>>(() => Object.fromEntries(keys.map((k) => [k, doc.extracted?.[k] == null ? "" : String(doc.extracted[k])])));
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true); setMsg("");
    const next: Record<string, unknown> = { ...(doc.extracted ?? {}) };
    for (const k of keys) { const v = vals[k].trim(); next[k] = v === "" ? null : NUMERIC.has(k) ? Number(v.replace(/,/g, "")) : v; if (NUMERIC.has(k) && v !== "" && Number.isNaN(next[k])) { setBusy(false); return setMsg(`${FIELD_LABELS[k]} must be a number.`); } }
    const { error } = await sb.from("fx_documents").update({ extracted: next, doc_type: next.doc_type as string, reviewed: true }).eq("id", doc.id);
    setBusy(false); setMsg(error ? "Save failed: " + error.message : "Saved and marked reviewed."); if (!error) router.refresh();
  }
  async function rerun() {
    setBusy(true); setMsg("");
    const r = await fetch("/api/extract", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ documentId: doc.id }) });
    const j = await r.json().catch(() => ({})); setBusy(false); setMsg(r.ok ? "Extraction complete." : j.error ?? "Extraction failed."); router.refresh();
  }
  async function del() {
    if (!confirm("Delete this document permanently?")) return; setBusy(true);
    await sb.storage.from("fx-documents").remove([doc.storage_path]); const { error } = await sb.from("fx_documents").delete().eq("id", doc.id);
    if (error) { setBusy(false); return setMsg("Delete failed."); } router.replace("/app/documents"); router.refresh();
  }
  if (!doc.extracted) return (<div className="card"><h2 className="font-sans text-xl font-bold">Not extracted yet</h2><p className="mt-2 text-navy/70">Status: {doc.status}. {doc.error}</p>
    <div className="mt-5 flex gap-3"><button onClick={rerun} disabled={busy} className="btn !py-2.5">{busy ? "Working…" : "Run extraction"}</button><button onClick={del} className="btn-outline !py-2.5">Delete</button></div>{msg && <p role="alert" className="mt-3 text-red-700">{msg}</p>}</div>);
  return (
    <div className="card space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-sans text-xl font-bold">Extracted data</h2><span className="rounded-full bg-ice px-3 py-1 text-sm font-semibold">Confidence {Math.round(Number(doc.extracted.confidence ?? 0) * 100)}%{doc.reviewed ? " · Reviewed" : ""}</span></div>
      {warnings.map((w) => <p key={w} role="alert" className="rounded-lg border-l-4 border-yellow-500 bg-yellow-50 p-3 text-sm">{w}</p>)}
      <div className="grid gap-4 sm:grid-cols-2">{keys.map((k) => (<div key={k} className={k === "notes" ? "sm:col-span-2" : ""}><label className="label" htmlFor={k}>{FIELD_LABELS[k]}</label><input id={k} className="field" value={vals[k]} onChange={(e) => setVals({ ...vals, [k]: e.target.value })} inputMode={NUMERIC.has(k) ? "decimal" : "text"} /></div>))}</div>
      {msg && <p role="status" className="font-semibold">{msg}</p>}
      <div className="flex flex-wrap gap-3"><button onClick={save} disabled={busy} className="btn !py-2.5">Save & mark reviewed</button>
        <a href={`/api/export?format=json&id=${doc.id}`} className="btn-outline !py-2.5">JSON</a><button onClick={rerun} disabled={busy} className="btn-outline !py-2.5">Re-run</button><button onClick={del} disabled={busy} className="btn-outline !border-red-700 !py-2.5 !text-red-700 hover:!bg-red-700 hover:!text-white">Delete</button></div>
    </div>);
}
