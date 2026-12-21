import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/Sections";
import { INDUSTRIES } from "@/lib/content";
export const metadata: Metadata = { title: "Who We Serve" };
export default function Page() {
  return (<><PageHero title="Built for every part of the alts ecosystem." sub="Whoever allocates, administers or advises on private-market capital, FundExtract brings the paperwork under control." />
    <section className="bg-white py-20"><div className="wrap grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {INDUSTRIES.map((i) => (<Link key={i.slug} href={`/who-we-serve/${i.slug}`} className="card group transition hover:-translate-y-1 hover:border-brand"><h2 className="font-sans text-2xl font-bold">{i.name}</h2><p className="mt-3 leading-7 text-navy/75">{i.sub}</p><span className="mt-5 inline-block font-bold uppercase text-brand">Learn more →</span></Link>))}
    </div></section><CtaBand title="Smarter alts data management starts with FundExtract." /></>);
}
