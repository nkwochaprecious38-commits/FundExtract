import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { PLANS } from "@/lib/plans";

export const runtime = "nodejs";

function verify(raw: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = parts.t, sig = parts.v1;
  if (!t || !sig || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const exp = crypto.createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex");
  return exp.length === sig.length && crypto.timingSafeEqual(Buffer.from(exp), Buffer.from(sig));
}

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook not configured." }, { status: 503 });
  const raw = await req.text();
  if (!verify(raw, req.headers.get("stripe-signature"), secret)) return NextResponse.json({ error: "Bad signature." }, { status: 400 });

  const event = JSON.parse(raw);
  if (event.type !== "checkout.session.completed") return NextResponse.json({ received: true });
  const s = event.data.object;
  if (s.payment_status !== "paid") return NextResponse.json({ received: true, skipped: "unpaid" });

  const userId: string | undefined = s.client_reference_id;
  // Payment Links carry no plan metadata; map by the amount actually charged.
  const plan = PLANS.find((p) => p.price * 100 === s.amount_total);
  if (!userId || !plan) return NextResponse.json({ received: true, skipped: "unmatched" });

  const db = supabaseAdmin();
  await db.from("fx_subscriptions").upsert({
    user_id: userId, plan: plan.id, amount_total: s.amount_total, currency: s.currency,
    stripe_session_id: s.id, stripe_customer_id: s.customer, stripe_subscription_id: s.subscription, status: "paid",
  }, { onConflict: "stripe_session_id" });
  await db.from("fx_profiles").update({ plan: plan.id, plan_status: "active", stripe_customer_id: s.customer }).eq("id", userId);
  await db.from("fx_notifications").insert({ user_id: userId, title: `${plan.name} plan activated`, body: `Your payment was confirmed. You now have ${plan.docs} extractions per month.` });
  return NextResponse.json({ received: true });
}
