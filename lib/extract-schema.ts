import { z } from "zod";
export const DOC_TYPES = ["capital_call","distribution_notice","capital_account_statement","quarterly_report","tax_k1","tax_1099","other"] as const;
const num = z.number().nullable();
export const ExtractionSchema = z.object({
  doc_type: z.enum(DOC_TYPES),
  fund_name: z.string().nullable(),
  investor_name: z.string().nullable(),
  general_partner: z.string().nullable(),
  currency: z.string().nullable(),
  document_date: z.string().nullable(),
  period_end: z.string().nullable(),
  due_date: z.string().nullable(),
  amount: num,
  beginning_balance: num, contributions: num, distributions: num, ending_nav: num,
  unfunded_commitment: num, total_commitment: num,
  notes: z.string().nullable(),
  confidence: z.number().min(0).max(1),
});
export type Extraction = z.infer<typeof ExtractionSchema>;
export const FIELD_LABELS: Record<string, string> = {
  doc_type: "Document type", fund_name: "Fund", investor_name: "Investor", general_partner: "General partner", currency: "Currency",
  document_date: "Document date", period_end: "Period end", due_date: "Due date", amount: "Amount (call / distribution)",
  beginning_balance: "Beginning balance", contributions: "Contributions", distributions: "Distributions", ending_nav: "Ending NAV / balance",
  unfunded_commitment: "Unfunded commitment", total_commitment: "Total commitment", notes: "Notes",
};
/** Deterministic cross-check: roll-forward must reconcile. Returns human-readable warnings. */
export function validate(e: Extraction): string[] {
  const w: string[] = [];
  const { beginning_balance: b, contributions: c, distributions: d, ending_nav: n } = e;
  if (b != null && n != null && c != null && d != null) {
    const diff = Math.abs(b + c - d - n);
    if (diff > Math.max(1, Math.abs(n) * 0.02)) w.push(`Roll-forward does not reconcile: ${b} + ${c} − ${d} ≠ ${n} (difference ${diff.toFixed(2)}). The gap may be gains/fees; review manually.`);
  }
  if (e.total_commitment != null && e.unfunded_commitment != null && e.unfunded_commitment > e.total_commitment) w.push("Unfunded commitment exceeds total commitment.");
  if (e.confidence < 0.6) w.push("Low extraction confidence. Review every field against the source.");
  return w;
}
