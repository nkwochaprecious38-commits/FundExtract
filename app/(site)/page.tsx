import Link from "next/link";
import { FolderInput, ScanSearch, Send, ChartPie, ShieldCheck } from "lucide-react";
import { Icon } from "@/components/Icon";
import { Stats, CtaBand, ResourceRow } from "@/components/Sections";
import { HOME_BENEFITS, INDUSTRIES } from "@/lib/content";

const HERO_CARDS = [
  { i: FolderInput, t: "Document Collection" }, { i: ScanSearch, t: "Data Extraction" }, { i: Send, t: "Data Delivery" },
  { i: ChartPie, t: "Asset-Level Insights" }, { i: ShieldCheck, t: "Transparency & Auditability" },
];
const STEPS = [
  { n: 1, t: "Gather docs with ease", b: "Upload capital calls, distribution notices and statements and track each document's status from receipt to review." },
  { n: 2, t: "Automate data management", b: "AI extracts and structures fields from documents like capital calls, distribution notices and partner capital account statements, then code validates them." },
  { n: 3, t: "Deliver anywhere", b: "Export clean CSV and JSON for the reporting and accounting tools your team already relies on." },
];

export default function Home() {
  return (
    <>
      <section className="hero-bg relative overflow-hidden text-white">
        <div className="wrap relative z-10 pb-24 pt-20 text-center md:pb-32 md:pt-28">
          <h1 className="reveal mx-auto max-w-5xl text-[42px] leading-[1.05] sm:text-[64px] lg:text-[72px]">Smarter alts management starts here.</h1>
          <p className="reveal mx-auto mt-7 max-w-3xl text-lg font-light text-white/80 sm:text-[24px] sm:leading-9">Next-gen AI that eliminates manual work, unlocks richer datasets, and builds an infrastructure that grows with you.</p>
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-5">
            {HERO_CARDS.map((c) => (
              <div key={c.t} className="glass flex h-[126px] flex-col items-center justify-center rounded-xl px-3 transition hover:-translate-y-1 hover:border-mint/70">
                <c.i className="mb-3 h-9 w-9 text-mint" strokeWidth={1.4} /><span className="text-[15px] leading-5">{c.t}</span>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-4"><Link href="/signup" className="btn !px-14 !py-4">Get Started</Link><Link href="/login" className="btn-light">Sign In</Link></div>
        </div>
      </section>

      <section className="bg-ice py-20">
        <div className="wrap">
          <h2 className="h2 mb-12 text-center">How it Works</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="card"><div className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-navy font-serif text-2xl text-mint">{s.n}</div><h3 className="font-sans text-xl font-bold">{s.n}. {s.t}</h3><p className="mt-3 leading-7 text-navy/75">{s.b}</p></div>
            ))}
          </div>
          <div className="mt-12 text-center"><Link href="/signup" className="btn">Get Started</Link></div>
        </div>
      </section>

      <section className="bg-navy py-20 text-white">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow !text-mint">Featured capability</p>
            <h2 className="h2 mt-3">Documents to decisions, zero friction.</h2>
            <p className="mt-6 text-lg leading-8 text-white/80">Watch fund documents become structured rows. Reconcile roll-forwards automatically. Surface figures that don't tie. Keep complete transparency over where every number came from, without touching a spreadsheet.</p>
            <div className="mt-8 flex flex-wrap gap-4"><Link href="/solutions/extract" className="btn-light">Explore the solution</Link><Link href="/why-fundextract/ai-approach" className="btn-light">Our AI approach</Link></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {["Capital calls", "Distribution notices", "Capital account statements", "K-1 & 1099 tax forms"].map((t, i) => (
              <div key={t} className="glass rounded-2xl p-6"><div className="font-serif text-4xl text-mint">0{i + 1}</div><div className="mt-2 text-lg">{t}</div></div>
            ))}
          </div>
        </div>
      </section>

      <Stats items={[{ v: "6", l: "Document types", d: "Capital calls, distributions, statements, reports, K-1 and 1099." }, { v: "100%", l: "Source-linked", d: "Every extraction stays attached to the file it came from." }, { v: "2-step", l: "Extract then review", d: "AI reads. Code validates. You confirm." }]} />

      <section className="bg-white py-20">
        <div className="wrap">
          <h2 className="h2 mx-auto mb-14 max-w-3xl text-center">Unlock the full potential of your alts data.</h2>
          <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {HOME_BENEFITS.map((b) => (
              <div key={b.title}><div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-navy"><Icon name={b.icon} className="h-7 w-7 text-mint" strokeWidth={1.5} /></div>
                <h3 className="font-sans text-xl font-bold">{b.title}</h3><p className="mt-2 leading-7 text-navy/75">{b.body}</p></div>
            ))}
          </div>
          <div className="mt-14 text-center"><Link href="/solutions" className="btn-outline">Learn More</Link></div>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="wrap">
          <h2 className="h2 mb-3 text-center">Built for the teams who live in alts data.</h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-navy/75">From a two-person family office to a servicing desk, FundExtract adapts to how your team works.</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {INDUSTRIES.map((i) => (
              <Link key={i.slug} href={`/who-we-serve/${i.slug}`} className="card group flex flex-col justify-between transition hover:-translate-y-1 hover:border-brand">
                <h3 className="font-sans text-lg font-bold">{i.name}</h3><span className="mt-6 font-bold uppercase text-brand">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="The status quo isn't scalable. Redefine your alts workflows with FundExtract." secondary={{ href: "/pricing", label: "See Pricing" }} />
      <ResourceRow />
    </>
  );
}
