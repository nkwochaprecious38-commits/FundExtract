import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHero, Split, Stats, CtaBand, FaqList, ResourceRow } from "@/components/Sections";
import { INDUSTRIES } from "@/lib/content";
export const dynamicParams = false;
export const generateStaticParams = () => INDUSTRIES.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const s = INDUSTRIES.find((x) => x.slug === slug); return { title: s?.name, description: s?.sub };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const s = INDUSTRIES.find((x) => x.slug === slug); if (!s) notFound();
  return (<>
    <PageHero title={s.hero} sub={s.sub} />
    <Split eyebrow={`FundExtract for ${s.name}`} title={`FundExtract for ${s.name.toLowerCase()}.`} items={s.pains} />
    <Stats items={[{ v: "6", l: "Document types" }, { v: "50–1,000", l: "Extractions / month" }, { v: "3", l: "Free to try" }]} />
    <Split reverse dark eyebrow="Why it fits" title={`${s.name.split(" ")[0]} workflows are in our design.`} items={s.dna} />
    <CtaBand title="Smarter alts data management starts with FundExtract." />
    <FaqList faqs={s.faqs} />
    <ResourceRow />
  </>);
}
