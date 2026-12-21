import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { ExtractionSchema, validate } from "@/lib/extract-schema";
import { planLimit } from "@/lib/plans";

export const runtime = "nodejs";
export const maxDuration = 60;

const PROMPT = `You extract structured data from alternative-investment fund documents (capital call notices, distribution notices, partner capital account statements, quarterly reports, tax K-1/1099 forms).
Return ONLY values that are explicitly printed in the document. Never estimate or compute a number that is not shown; use null instead.
Dates must be ISO (YYYY-MM-DD). Amounts are plain numbers without currency symbols or separators; negative numbers stay negative.
doc_type is one of: capital_call, distribution_notice, capital_account_statement, quarterly_report, tax_k1, tax_1099, other.
confidence (0-1) reflects how legible and unambiguous the source was.`;

const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    doc_type: { type: "STRING", enum: ["capital_call","distribution_notice","capital_account_statement","quarterly_report","tax_k1","tax_1099","other"] },
    fund_name: { type: "STRING", nullable: true }, investor_name: { type: "STRING", nullable: true }, general_partner: { type: "STRING", nullable: true },
    currency: { type: "STRING", nullable: true }, document_date: { type: "STRING", nullable: true }, period_end: { type: "STRING", nullable: true }, due_date: { type: "STRING", nullable: true },
    amount: { type: "NUMBER", nullable: true }, beginning_balance: { type: "NUMBER", nullable: true }, contributions: { type: "NUMBER", nullable: true },
    distributions: { type: "NUMBER", nullable: true }, ending_nav: { type: "NUMBER", nullable: true }, unfunded_commitment: { type: "NUMBER", nullable: true },
    total_commitment: { type: "NUMBER", nullable: true }, notes: { type: "STRING", nullable: true }, confidence: { type: "NUMBER" },
  },
  required: ["doc_type","fund_name","investor_name","general_partner","currency","document_date","period_end","due_date","amount","beginning_balance","contributions","distributions","ending_nav","unfunded_commitment","total_commitment","notes","confidence"],
};

export async function POST(req: Request) {
  const supabase = await supabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });

  const parsed = z.object({ documentId: z.string().uuid() }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "documentId is required." }, { status: 400 });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: "AI extraction is not configured on this server (GEMINI_API_KEY missing)." }, { status: 503 });

  const { data: doc } = await supabase.from("fx_documents").select("*").eq("id", parsed.data.documentId).single();
  if (!doc) return NextResponse.json({ error: "Document not found." }, { status: 404 });

  // Usage limit: calendar month for paid plans; lifetime trial for free.
  const { data: profile } = await supabase.from("fx_profiles").select("plan, plan_status").eq("id", user.id).single();
  const plan = profile?.plan_status === "active" ? profile.plan : "free";
  const since = plan === "free" ? "1970-01-01" : new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString();
  const { count } = await supabase.from("fx_usage_events").select("id", { count: "exact", head: true }).eq("user_id", user.id).gte("created_at", since);
  if ((count ?? 0) >= planLimit(plan)) return NextResponse.json({ error: "You have reached your extraction limit. Upgrade on the Billing page to continue." }, { status: 402 });

  await supabase.from("fx_documents").update({ status: "processing", error: null }).eq("id", doc.id);
  const fail = async (msg: string, status = 502) => {
    await supabase.from("fx_documents").update({ status: "failed", error: msg }).eq("id", doc.id);
    return NextResponse.json({ error: msg }, { status });
  };

  const { data: file, error: dlErr } = await supabase.storage.from("fx-documents").download(doc.storage_path);
  if (dlErr || !file) return fail("Could not read the uploaded file from storage.");
  const b64 = Buffer.from(await file.arrayBuffer()).toString("base64");

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  let r: Response;
  try {
    r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        contents: [{ parts: [{ text: PROMPT }, { inlineData: { mimeType: doc.mime_type || "application/pdf", data: b64 } }] }],
        generationConfig: { temperature: 0, responseMimeType: "application/json", responseSchema: RESPONSE_SCHEMA },
      }),
    });
  } catch { return fail("The AI service could not be reached."); }
  if (!r.ok) return fail(`AI service error (${r.status}).`);
  const body = await r.json();
  const text: string | undefined = body?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) return fail("The AI service returned no content for this document.");
  let extraction;
  try { extraction = ExtractionSchema.parse(JSON.parse(text)); } catch { return fail("The AI response did not match the expected structure."); }

  const warnings = validate(extraction);
  await supabase.from("fx_documents").update({
    status: "extracted", doc_type: extraction.doc_type, extracted: { ...extraction, warnings }, confidence: extraction.confidence, processed_at: new Date().toISOString(),
  }).eq("id", doc.id);
  await supabase.from("fx_usage_events").insert({ user_id: user.id, document_id: doc.id, kind: "extraction", credits: 1 });
  return NextResponse.json({ ok: true, extraction, warnings });
}
