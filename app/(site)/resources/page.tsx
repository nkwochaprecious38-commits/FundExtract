import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/Sections";
import { ARTICLES } from "@/lib/content";
export const metadata: Metadata = { title: "Resources" };
export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? "").toLowerCase().trim();
  const list = q ? ARTICLES.filter((a) => (a.title + a.excerpt + a.cat + a.body.join(" ")).toLowerCase().includes(q)) : ARTICLES;
  return (<><PageHero title="Resources" sub="Guides, checklists and insights for modern alternatives operations." cta={false} />
    <section className="bg-mist py-16"><div className="wrap">
      {q && <p className="mb-6 text-lg">{list.length} result(s) for “{q}”</p>}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((a) => (
        <article key={a.slug} className="card flex flex-col"><span className="eyebrow">{a.cat}</span><h2 className="mt-2 font-sans text-xl font-bold">{a.title}</h2><p className="mt-3 flex-1 text-navy/75">{a.excerpt}</p><Link href={`/resources/${a.slug}`} className="mt-5 font-bold uppercase text-brand">Read More →</Link></article>))}
      </div>{list.length === 0 && <p>No matching resources.</p>}
    </div></section><CtaBand title="Put the ideas to work." /></>);
}
