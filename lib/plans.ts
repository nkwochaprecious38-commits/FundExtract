export type PlanId = "free" | "starter" | "professional" | "scale";
export type Plan = {
  id: Exclude<PlanId, "free">; name: string; price: number; docs: number; blurb: string; link: string; features: string[]; popular?: boolean;
};
// Payment Links come from env so they can be swapped for live links without a code change.
export const PLANS: Plan[] = [
  { id: "starter", name: "Starter", price: 47, docs: 50, link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER ?? "",
    blurb: "For independent advisors and small family offices tracking a handful of funds.",
    features: ["50 document extractions / month", "Capital calls, distributions, statements", "Source-linked, reviewable fields", "CSV & JSON export", "Email support"] },
  { id: "professional", name: "Professional", price: 57, docs: 200, popular: true, link: process.env.NEXT_PUBLIC_STRIPE_LINK_PROFESSIONAL ?? "",
    blurb: "For growing wealth teams that process alternatives documents every week.",
    features: ["200 document extractions / month", "Everything in Starter", "Tax documents (K-1, 1099)", "Document-type auto-detection", "Priority support"] },
  { id: "scale", name: "Scale", price: 97, docs: 1000, link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE ?? "",
    blurb: "For operations teams and servicers working through high document volume.",
    features: ["1,000 document extractions / month", "Everything in Professional", "Bulk upload", "Audit trail of every extraction", "Dedicated onboarding"] },
];
export const FREE_DOCS = 3;
export const planLimit = (p: string) => (p === "free" ? FREE_DOCS : PLANS.find((x) => x.id === p)?.docs ?? FREE_DOCS);
export const planName = (p: string) => (p === "free" ? "Free trial" : PLANS.find((x) => x.id === p)?.name ?? p);
