import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CtaBand } from "@/components/Sections";
export const metadata: Metadata = { title: "The FundExtract Team" };
export default function Page() {
  return (<><PageHero title="The people behind FundExtract." sub="A small team focused on one problem: getting data out of alternatives documents reliably." />
    <section className="bg-white py-20"><div className="wrap max-w-4xl">
      <h2 className="h2">Our mission</h2>
      <p className="mt-5 text-lg leading-8 text-navy/80">Alternatives teams still re-key numbers from PDFs. We believe that work should be automated, and that automation in finance must be auditable. FundExtract pairs modern AI with deterministic checks and human review.</p>
      <h2 className="h2 mt-14">What we value</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">{[["Accuracy first", "We would rather return an empty field than a wrong number."], ["Transparency", "Every figure traces to a source."], ["Respect for your time", "Software should remove work, not create it."]].map(([t, b]) => <div key={t} className="card"><h3 className="font-sans text-xl font-bold">{t}</h3><p className="mt-2 text-navy/75">{b}</p></div>)}</div>
      <p className="mt-10 text-navy/75">Want to talk? <Link href="/contact" className="font-bold text-brand underline">Contact us</Link>.</p>
    </div></section><CtaBand title="Join the teams modernizing alts operations." /></>);
}
