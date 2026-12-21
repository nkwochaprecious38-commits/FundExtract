import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
import { FIELD_LABELS } from "@/lib/extract-schema";
const esc = (v: unknown) => { let s = v == null ? "" : String(v); if (/^[=+\-@]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; }; // neutralise spreadsheet formulas
export async function GET(req: Request) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const u = new URL(req.url); const id = u.searchParams.get("id"); const format = u.searchParams.get("format") ?? "csv";
  let q = sb.from("fx_documents").select("id,file_name,extracted,reviewed,created_at").eq("status", "extracted").order("created_at", { ascending: false });
  if (id) q = q.eq("id", id);
  const { data } = await q; const rows = data ?? [];
  if (format === "json") return new NextResponse(JSON.stringify(id ? rows[0] ?? null : rows, null, 2), { headers: { "Content-Type": "application/json", "Content-Disposition": `attachment; filename="fundextract-${id ?? "all"}.json"` } });
  const keys = Object.keys(FIELD_LABELS);
  const csv = [["File", ...keys.map((k) => FIELD_LABELS[k]), "Reviewed"].map(esc).join(","), ...rows.map((r) => [r.file_name, ...keys.map((k) => (r.extracted as Record<string, unknown>)?.[k]), r.reviewed ? "yes" : "no"].map(esc).join(","))].join("\r\n");
  return new NextResponse(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="fundextract-export.csv"' } });
}
