import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { PageHero, Stats, CtaBand, FaqList } from "@/components/Sections";
import { SOLUTIONS } from "@/lib/content";
export const metadata: Metadata = { title: "Solutions" };
export default function Solutions() {
  return (<>
    <PageHero title="Transform documents into decisions with FundExtract." sub="FundExtract converts unstructured alts documents into structured, reviewable data so your team can move faster with confidence." />
    <section className="bg-white py-20"><div className="wrap">
      <h2 className="h2 mx-auto max-w-3xl text-center">The alts automation platform.</h2>
      <p className="mx-auto mt-5 max-w-3xl text-center text-lg leading-8 text-navy/75">From document intake to data delivery, FundExtract's purpose-built modules tackle the most time-consuming steps in alternatives operations.</p>
      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {SOLUTIONS.map((s) => (
          <div key={s.slug} className="card flex flex-col !p-8">
            <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-navy"><Icon name={s.icon} className="h-7 w-7 text-mint" strokeWidth={1.5} /></div>
            <p className="eyebrow">{s.tag}</p><h3 className="mt-1 font-sans text-2xl font-bold">{s.name}</h3>
            <p className="mt-3 flex-1 leading-7 text-navy/75">{s.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2">{s.blocks.slice(0, 3).map((b) => <li key={b.title} className="rounded-full bg-ice px-4 py-1.5 text-sm font-semibold">{b.title.split(" ")[0]}</li>)}</ul>
            <Link href={`/solutions/${s.slug}`} className="btn-outline mt-7 self-start">Learn more about {s.name.replace("FundExtract ", "")}</Link>
          </div>))}
      </div></div></section>
    <Stats dark items={[{ v: "4", l: "Product modules" }, { v: "6", l: "Document types" }, { v: "3", l: "Plans from $47" }]} />
    <CtaBand title="Manual processes are anchoring you to the past. Transform alts complexity into a strategic advantage." />
    <FaqList faqs={[
      { q: "What data points can FundExtract extract?", a: "Fund, investor and GP names, currency, document and period dates, due dates, call or distribution amounts, beginning and ending balances, contributions, distributions, and total and unfunded commitments." },
      { q: "What types of documents can FundExtract process?", a: "Capital calls, distribution notices, capital account statements, quarterly reports, and K-1 and 1099 tax forms, as PDFs or images." },
      { q: "How does FundExtract use AI?", a: "A language model reads the document into a strict schema. Validation and arithmetic checks run in code, and a person reviews the result. Your documents are not shown to other customers." },
    ]} />
  </>);
}
