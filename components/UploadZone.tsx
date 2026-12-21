"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud, Loader2 } from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase/client";

const OK = ["application/pdf", "image/png", "image/jpeg", "image/webp"]; const MAX = 10 * 1024 * 1024;
type Row = { name: string; state: "uploading" | "extracting" | "done" | "error"; msg?: string };
export default function UploadZone() {
  const router = useRouter(); const input = useRef<HTMLInputElement>(null);
  const [rows, setRows] = useState<Row[]>([]); const [drag, setDrag] = useState(false);
  const set = (i: number, r: Partial<Row>) => setRows((x) => x.map((v, n) => (n === i ? { ...v, ...r } : v)));

  async function handle(files: FileList | File[]) {
    const list = Array.from(files); const base = rows.length; const sb = supabaseBrowser();
    setRows((x) => [...x, ...list.map((f) => ({ name: f.name, state: "uploading" as const }))]);
    const { data: { user } } = await sb.auth.getUser();
    for (const [n, f] of list.entries()) {
      const i = base + n;
      if (!user) return set(i, { state: "error", msg: "Please sign in again." });
      if (!OK.includes(f.type)) { set(i, { state: "error", msg: "Unsupported type. Use PDF, PNG, JPG or WebP." }); continue; }
      if (f.size > MAX) { set(i, { state: "error", msg: "File is larger than 10 MB." }); continue; }
      const path = `${user.id}/${crypto.randomUUID()}-${f.name.replace(/[^\w.\-]+/g, "_")}`;
      const up = await sb.storage.from("fx-documents").upload(path, f, { contentType: f.type });
      if (up.error) { set(i, { state: "error", msg: "Upload failed: " + up.error.message }); continue; }
      const ins = await sb.from("fx_documents").insert({ user_id: user.id, file_name: f.name, storage_path: path, mime_type: f.type, size_bytes: f.size }).select("id").single();
      if (ins.error) { set(i, { state: "error", msg: "Could not save the document record." }); continue; }
      set(i, { state: "extracting" });
      const r = await fetch("/api/extract", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ documentId: ins.data.id }) });
      const j = await r.json().catch(() => ({}));
      set(i, r.ok ? { state: "done" } : { state: "error", msg: j.error ?? "Extraction failed." });
    }
    router.refresh();
  }
  return (
    <div className="card">
      <div onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); handle(e.dataTransfer.files); }}
        className={`grid cursor-pointer place-items-center rounded-xl border-2 border-dashed p-10 text-center transition ${drag ? "border-brand bg-brand/5" : "border-navy/25"}`} onClick={() => input.current?.click()} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && input.current?.click()}>
        <UploadCloud className="h-10 w-10 text-brand" /><p className="mt-3 text-lg font-bold">Drop fund documents here, or click to browse</p><p className="text-sm text-navy/60">PDF, PNG, JPG or WebP · up to 10 MB each</p>
        <input ref={input} type="file" multiple accept=".pdf,image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => e.target.files && handle(e.target.files)} />
      </div>
      {rows.length > 0 && <ul className="mt-4 space-y-2" aria-live="polite">{rows.map((r, i) => (
        <li key={i} className="flex items-center justify-between gap-3 rounded-lg bg-ice/70 px-4 py-2.5"><span className="truncate font-semibold">{r.name}</span>
          <span className={`flex items-center gap-2 text-sm ${r.state === "error" ? "text-red-700" : r.state === "done" ? "text-teal-deep font-bold" : ""}`}>
            {(r.state === "uploading" || r.state === "extracting") && <Loader2 className="h-4 w-4 animate-spin" />}{r.state === "uploading" ? "Uploading…" : r.state === "extracting" ? "Extracting…" : r.state === "done" ? "Extracted" : r.msg}</span></li>))}</ul>}
    </div>);
}
