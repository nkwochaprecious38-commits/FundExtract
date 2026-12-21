import type { Metadata } from "next";
import { supabaseServer } from "@/lib/supabase/server";
import PricingCards from "@/components/PricingCards";
import { getUsage } from "@/lib/usage";
import { planName } from "@/lib/plans";
export const metadata: Metadata = { title: "Billing" };
export const dynamic = "force-dynamic";
export default async function Billing({ searchParams }: { searchParams: Promise<{ paid?: string }> }) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser(); const u = await getUsage(sb, user!.id);
  const { data: subs } = await sb.from("fx_subscriptions").select("id,plan,amount_total,currency,created_at,status").order("created_at", { ascending: false });
  const paid = (await searchParams).paid;
  return (<div className="space-y-8"><h1 className="text-4xl">Billing</h1>
    {paid && u.plan === "free" && <p role="status" className="rounded-xl bg-yellow-50 p-4">Thanks! We're waiting for Stripe to confirm your payment. Your plan activates automatically when it does. Refresh in a moment.</p>}
    <div className="card"><p className="text-sm font-bold uppercase text-navy/60">Current plan</p><p className="font-serif text-4xl">{planName(u.plan)}</p><p className="mt-1 text-navy/70">{u.used} of {u.limit} extractions used{u.plan === "free" ? " (one-time trial)" : " this month"}.</p></div>
    <div><h2 className="mb-4 font-sans text-2xl font-bold">Plans</h2><PricingCards userId={user!.id} current={u.plan} />
      <p className="mt-3 text-sm text-navy/60">Checkout is handled securely by Stripe. Your plan is activated only after Stripe confirms payment to our server.</p></div>
    <div className="card"><h2 className="font-sans text-xl font-bold">Payment history</h2>
      {(subs ?? []).length === 0 ? <p className="mt-2 text-navy/60">No payments yet.</p> : <ul className="mt-3 divide-y divide-navy/10">{subs!.map((s) => <li key={s.id} className="flex justify-between py-2"><span>{planName(s.plan)} · {new Date(s.created_at).toLocaleDateString()}</span><span>{((s.amount_total ?? 0) / 100).toLocaleString("en-US", { style: "currency", currency: (s.currency ?? "usd").toUpperCase() })}</span></li>)}</ul>}</div></div>);
}
