import type { Metadata } from "next";
import { PageHero, Split, CtaBand, FaqList } from "@/components/Sections";
export const metadata: Metadata = { title: "Our AI Approach" };
export default function Page() {
  return (<><PageHero title="AI built for alternatives, with guardrails." sub="Useful AI for finance is constrained, validated and reviewable." />
    <Split eyebrow="Method" title="Three layers between a PDF and your data." items={[
      { title: "1. Constrained extraction", body: "The model must answer in a fixed JSON schema with explicit nulls. It is instructed never to estimate." },
      { title: "2. Deterministic validation", body: "Our code re-validates the structure and checks roll-forward arithmetic, commitments and confidence." },
      { title: "3. Human review", body: "You see warnings, correct fields and mark documents reviewed." }]} />
    <FaqList faqs={[{ q: "Which AI provider do you use?", a: "Google's Gemini models, called from our server. Your API credentials and documents never pass through the browser." }, { q: "Is the output always correct?", a: "No AI output is. That is why confidence, validation warnings and review exist." }]} />
    <CtaBand title="See the approach on your own documents." /></>);
}
