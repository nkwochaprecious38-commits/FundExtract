import type { Metadata } from "next";
import { PageHero, FaqList, CtaBand } from "@/components/Sections";
import PricingCards from "@/components/PricingCards";
export const metadata: Metadata = { title: "Pricing" };
export default function Page() {
  return (<><PageHero title="Simple pricing that scales with your documents." sub="Start free with three extractions. Upgrade when you're ready." cta={false} />
    <section className="bg-ice py-20"><div className="wrap"><PricingCards /></div></section>
    <FaqList faqs={[
      { q: "What counts as an extraction?", a: "One document processed by the AI counts as one extraction. Failed extractions are not counted." },
      { q: "When do limits reset?", a: "Paid plan limits reset at the start of each calendar month. The free trial's three extractions are one-time." },
      { q: "How does upgrading work?", a: "You pay through a secure Stripe checkout. Your plan activates once Stripe confirms the payment to our server." },
      { q: "Can I cancel?", a: "Manage or cancel your subscription from the Stripe receipt email or contact us." },
    ]} /><CtaBand title="Ready to put your documents to work?" /></>);
}
