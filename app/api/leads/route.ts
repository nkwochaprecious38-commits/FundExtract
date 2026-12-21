import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";

const Lead = z.object({
  kind: z.enum(["demo", "contact", "newsletter"]).default("demo"),
  name: z.string().max(120).optional(), email: z.string().email().max(200),
  company: z.string().max(200).optional(), message: z.string().max(4000).optional(),
});
export async function POST(req: Request) {
  const p = Lead.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
  const { error } = await db.from("fx_leads").insert(p.data);
  if (error) return NextResponse.json({ error: "We couldn't save your request. Please try again." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
