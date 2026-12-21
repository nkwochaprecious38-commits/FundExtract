import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHero, Split, CtaBand, FaqList, Stats, ResourceRow } from "@/components/Sections";
import { Icon } from "@/components/Icon";
import { SOLUTIONS } from "@/lib/content";
export const dynamicParams = false;
export const generateStaticParams = () => SOLUTIONS.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const s = SOLUTIONS.find((x) => x.slug === slug); return { title: s?.name, description: s?.sub };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const s = SOLUTIONS.find((x) => x.slug === slug); if (!s) notFound();
  return (<>
    <PageHero title={s.hero} sub={s.sub}><p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-mint">{s.name}</p></PageHero>
    <section className="bg-ice py-20"><div className="wrap">
      <h2 className="h2 mx-auto max-w-3xl text-center">{s.summary}</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {s.blocks.map((b, i) => <div key={b.title} className="card"><div className="mb-4 grid h-11 w-11 place-items-center rounded-full bg-navy"><Icon name={s.icon} className="h-5 w-5 text-mint" /></div><h3 className="font-sans text-xl font-bold">{b.title}</h3><p className="mt-2 leading-7 text-navy/75">{b.body}</p><span className="sr-only">{i}</span></div>)}
      </div>
      <p className="mx-auto mt-10 max-w-3xl rounded-xl border-l-4 border-brand bg-white p-5 text-navy/80"><strong>Availability.</strong> {s.live}</p>
    </div></section>
    <Split eyebrow={s.tag} title="Elevate your alts strategy, from documents to decisions." items={s.second} />
    <Stats dark items={[{ v: "6", l: "Document types" }, { v: "3", l: "Free extractions to try" }, { v: "$47", l: "Plans start at", d: "per month" }]} />
    <CtaBand title={s.closing} secondary={{ href: "/pricing", label: "View Pricing" }} />
    <FaqList faqs={s.faqs} />
    <ResourceRow />
  </>);
}
