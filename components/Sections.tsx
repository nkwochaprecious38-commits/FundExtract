import Link from "next/link";
import { ARTICLES, type Faq } from "@/lib/content";

export function PageHero({ title, sub, cta = true, children }: { title: string; sub?: string; cta?: boolean; children?: React.ReactNode }) {
  return (
    <section className="hero-bg relative overflow-hidden text-white">
      <div className="wrap relative z-10 py-20 text-center md:py-28">
        <h1 className="reveal mx-auto max-w-5xl text-[38px] leading-[1.08] sm:text-[56px] lg:text-[64px]">{title}</h1>
        {sub && <p className="reveal mx-auto mt-6 max-w-3xl text-lg font-light text-white/80 sm:text-[22px] sm:leading-8">{sub}</p>}
        {children}
        {cta && <div className="mt-10 flex flex-wrap justify-center gap-4"><Link href="/signup" className="btn">Get Started</Link><Link href="/login" className="btn-light">Sign In</Link></div>}
      </div>
    </section>
  );
}

export function Stats({ items, dark = false }: { items: { v: string; l: string; d?: string }[]; dark?: boolean }) {
  return (
    <section className={dark ? "bg-navy text-white" : "bg-ice"}>
      <div className="wrap grid gap-10 py-16 text-center sm:grid-cols-3">
        {items.map((s) => (
          <div key={s.l}>
            <div className={`font-serif text-[64px] leading-none ${dark ? "text-mint" : "text-brand"}`}>{s.v}</div>
            <div className="mt-3 text-sm font-bold uppercase tracking-[0.15em]">{s.l}</div>
            {s.d && <p className="mx-auto mt-2 max-w-xs opacity-75">{s.d}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

export function CtaBand({ title, secondary }: { title: string; secondary?: { href: string; label: string } }) {
  return (
    <section className="hero-bg relative overflow-hidden text-white">
      <div className="wrap relative z-10 py-20 text-center">
        <h2 className="h2 mx-auto max-w-4xl">{title}</h2>
        <div className="mt-9 flex flex-wrap justify-center gap-4"><Link href="/signup" className="btn">Get Started</Link>
          {secondary && <Link href={secondary.href} className="btn-light">{secondary.label}</Link>}</div>
      </div>
    </section>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <section className="bg-white py-20">
      <div className="wrap max-w-4xl">
        <h2 className="h2 mb-8 text-center">Frequently Asked Questions</h2>
        <div className="divide-y divide-navy/15 border-y border-navy/15">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold">{f.q}<span className="text-3xl font-light text-brand transition group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-[17px] leading-7 text-navy/80">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ResourceRow({ slugs }: { slugs?: string[] }) {
  const list = slugs ? ARTICLES.filter((a) => slugs.includes(a.slug)) : ARTICLES.slice(0, 3);
  return (
    <section className="bg-mist py-20">
      <div className="wrap">
        <h2 className="h2 mb-10 text-center">Featured Resources</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {list.map((a) => (
            <article key={a.slug} className="card flex flex-col !p-0 overflow-hidden transition hover:-translate-y-1">
              <div className="hero-bg relative h-36"><span className="absolute left-5 top-5 rounded-full bg-mint px-3 py-1 text-xs font-bold uppercase text-navy">{a.cat}</span></div>
              <div className="flex flex-1 flex-col p-6"><h3 className="font-sans text-xl font-bold leading-snug">{a.title}</h3><p className="mt-3 flex-1 text-navy/75">{a.excerpt}</p>
                <Link href={`/resources/${a.slug}`} className="mt-5 font-bold uppercase tracking-wide text-brand hover:underline">Read More →</Link></div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center"><Link href="/resources" className="btn-outline">Explore Resources</Link></div>
      </div>
    </section>
  );
}

export function Split({ eyebrow, title, items, reverse, dark }: { eyebrow?: string; title: string; items: { title: string; body: string }[]; reverse?: boolean; dark?: boolean }) {
  return (
    <section className={dark ? "bg-navy text-white" : "bg-white"}>
      <div className={`wrap grid items-center gap-12 py-20 lg:grid-cols-2 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className={`hero-bg relative min-h-[320px] overflow-hidden rounded-3xl p-8 ${dark ? "border border-white/20" : ""}`}>
          <div className="relative z-10 grid h-full place-content-center gap-3">
            {items.map((i, n) => <div key={i.title} className="glass rounded-xl px-5 py-4 text-white" style={{ marginLeft: n * 18 }}><span className="font-serif text-mint text-2xl mr-3">0{n + 1}</span>{i.title}</div>)}
          </div>
        </div>
        <div>
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          <h2 className="h2">{title}</h2>
          <div className="mt-8 space-y-6">{items.map((i) => <div key={i.title}><h3 className="font-sans text-xl font-bold">{i.title}</h3><p className={`mt-1.5 text-[17px] leading-7 ${dark ? "text-white/75" : "text-navy/75"}`}>{i.body}</p></div>)}</div>
        </div>
      </div>
    </section>
  );
}
