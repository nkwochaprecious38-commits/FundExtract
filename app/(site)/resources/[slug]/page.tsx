import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHero, CtaBand, ResourceRow } from "@/components/Sections";
import { ARTICLES } from "@/lib/content";
export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const a = ARTICLES.find((x) => x.slug === slug); return { title: a?.title, description: a?.excerpt }; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const a = ARTICLES.find((x) => x.slug === slug); if (!a) notFound();
  return (<><PageHero title={a.title} sub={a.cat} cta={false} />
    <article className="wrap max-w-3xl py-16">{a.body.map((p, i) => <p key={i} className="mb-6 text-lg leading-8 text-navy/85">{p}</p>)}<Link href="/resources" className="font-bold text-brand">← All resources</Link></article>
    <CtaBand title="Smarter alts management starts here." /><ResourceRow slugs={ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3).map((x) => x.slug)} /></>);
}
