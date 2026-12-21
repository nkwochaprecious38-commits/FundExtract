import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, CtaBand, FaqList, Split } from "@/components/Sections";
export const metadata: Metadata = { title: "Why FundExtract" };
export default function Page() {
  return (<>
    <PageHero title="Smarter alts data management starts with FundExtract." sub="Clean, reliable data without the tedious, error-prone manual work." />
    <section className="bg-ice py-20"><div className="wrap">
      <h2 className="h2 text-center">The path to scaling your alts.</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[["Automate document intake", "Upload once and let the status board tell you what's done."], ["Gain cleaner data sets", "Validated, schema-constrained fields rather than free text."], ["Streamline reporting", "Export CSV or JSON when you need it."], ["Augment your team", "Hours of re-keying become minutes of review."]].map(([t, b]) => <div key={t} className="card"><h3 className="font-sans text-xl font-bold">{t}</h3><p className="mt-2 text-navy/75">{b}</p></div>)}
      </div></div></section>
    <Split eyebrow="Principles" title="How we build." items={[
      { title: "Read with AI, calculate with code", body: "Models extract what's printed. Arithmetic and validation run deterministically." },
      { title: "Never guess", body: "If a value isn't in the document, the field stays empty." },
      { title: "Humans stay in control", body: "Every extraction can be reviewed, corrected and signed off." }]} />
    <section className="bg-navy py-20 text-white"><div className="wrap grid gap-6 md:grid-cols-3">
      {[["Our AI approach", "/why-fundextract/ai-approach"], ["Data security", "/why-fundextract/security"], ["The team", "/why-fundextract/team"]].map(([t, h]) => <Link key={h} href={h} className="glass rounded-2xl p-8 transition hover:border-mint"><h3 className="font-sans text-2xl font-bold">{t}</h3><span className="mt-6 inline-block font-bold uppercase text-mint">Read more →</span></Link>)}
    </div></section>
    <CtaBand title="Harness the full power of your alts data." />
    <FaqList faqs={[{ q: "Do you train models on my documents?", a: "No. Your documents are processed to produce your extraction and are not used to build a shared dataset." }, { q: "How quickly can I start?", a: "Immediately. Create an account and upload a document. There is no implementation project." }]} />
  </>);
}
