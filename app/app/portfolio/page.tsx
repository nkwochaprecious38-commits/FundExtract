import type { Metadata } from "next";
import { supabaseServer } from "@/lib/supabase/server";
import PortfolioChart from "@/components/PortfolioChart";
export const metadata: Metadata = { title: "Portfolio" };
export const dynamic = "force-dynamic";
type X = { fund_name?: string | null; doc_type?: string; contributions?: number | null; distributions?: number | null; ending_nav?: number | null; unfunded_commitment?: number | null; amount?: number | null; period_end?: string | null; document_date?: string | null };
const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });
export default async function Portfolio() {
  const sb = await supabaseServer();
  const { data } = await sb.from("fx_documents").select("id,extracted").eq("status", "extracted");
  // Latest statement per fund supplies NAV/unfunded; calls and distribution notices accumulate.
  const funds = new Map<string, { nav: number | null; navDate: string; unfunded: number | null; called: number; distributed: number; docs: number }>();
  for (const d of data ?? []) {
    const x = d.extracted as X; const name = x.fund_name?.trim(); if (!name) continue;
    const f = funds.get(name) ?? { nav: null, navDate: "", unfunded: null, called: 0, distributed: 0, docs: 0 }; f.docs++;
    const date = x.period_end ?? x.document_date ?? "";
    if (x.ending_nav != null && date >= f.navDate) { f.nav = x.ending_nav; f.navDate = date; if (x.unfunded_commitment != null) f.unfunded = x.unfunded_commitment; }
    if (x.doc_type === "capital_call" && x.amount != null) f.called += x.amount;
    if (x.doc_type === "distribution_notice" && x.amount != null) f.distributed += x.amount;
    funds.set(name, f);
  }
  const rows = [...funds.entries()].map(([name, f]) => ({ name, ...f }));
  const totalNav = rows.reduce((s, r) => s + (r.nav ?? 0), 0);
  return (<div className="space-y-6"><h1 className="text-4xl">Portfolio</h1>
    {rows.length === 0 ? <div className="card"><p>Extract a few documents that name a fund and your portfolio will appear here.</p></div> : <>
      <div className="grid gap-5 md:grid-cols-3">
        <div className="card"><p className="text-sm font-bold uppercase text-navy/60">Funds</p><p className="font-serif text-4xl">{rows.length}</p></div>
        <div className="card"><p className="text-sm font-bold uppercase text-navy/60">Total latest NAV</p><p className="font-serif text-4xl">{fmt(totalNav)}</p></div>
        <div className="card"><p className="text-sm font-bold uppercase text-navy/60">Called / distributed</p><p className="font-serif text-4xl">{fmt(rows.reduce((s, r) => s + r.called, 0))} / {fmt(rows.reduce((s, r) => s + r.distributed, 0))}</p></div></div>
      <div className="card"><h2 className="mb-4 font-sans text-xl font-bold">Latest NAV by fund</h2><PortfolioChart data={rows.filter((r) => r.nav != null).map((r) => ({ name: r.name, nav: r.nav! }))} /></div>
      <div className="card overflow-x-auto !p-0"><table className="w-full min-w-[640px] text-left"><thead className="bg-navy text-sm uppercase text-white"><tr>{["Fund", "Latest NAV", "Unfunded", "Called (notices)", "Distributed (notices)", "Docs"].map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-navy/10">{rows.map((r) => <tr key={r.name}><td className="px-4 py-3 font-semibold">{r.name}</td><td className="px-4 py-3">{r.nav != null ? fmt(r.nav) : "—"}</td><td className="px-4 py-3">{r.unfunded != null ? fmt(r.unfunded) : "—"}</td><td className="px-4 py-3">{fmt(r.called)}</td><td className="px-4 py-3">{fmt(r.distributed)}</td><td className="px-4 py-3">{r.docs}</td></tr>)}</tbody></table></div>
      <p className="text-sm text-navy/60">Totals mix currencies if your documents do. Figures come straight from extracted fields; review documents for accuracy.</p></>}
  </div>);
}
