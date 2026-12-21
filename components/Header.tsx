"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { SOLUTIONS, INDUSTRIES } from "@/lib/content";

const MENUS = [
  { label: "Solutions", href: "/solutions", items: [...SOLUTIONS.map((s) => ({ t: s.name, d: s.tag, h: `/solutions/${s.slug}` })), { t: "Pricing", d: "Plans & limits", h: "/pricing" }] },
  { label: "Who We Serve", href: "/who-we-serve", items: INDUSTRIES.map((i) => ({ t: i.name, d: "", h: `/who-we-serve/${i.slug}` })) },
  { label: "Why FundExtract", href: "/why-fundextract", items: [
    { t: "Our AI Approach", d: "", h: "/why-fundextract/ai-approach" }, { t: "Data Security", d: "", h: "/why-fundextract/security" }, { t: "The FundExtract Team", d: "", h: "/why-fundextract/team" } ] },
  { label: "Resources", href: "/resources", items: [
    { t: "Insights", d: "", h: "/resources" }, { t: "Guides & Checklists", d: "", h: "/resources" }, { t: "Contact Us", d: "", h: "/contact" } ] },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  return (
    <header className="sticky top-0 z-50 shadow-sm">
      <div className="hidden bg-navy text-white md:block">
        <div className="wrap flex h-[45px] items-center justify-end gap-8">
          <Link href="/login" className="text-[15px] font-bold uppercase tracking-wide hover:text-mint">Sign In</Link>
          <form action="/resources" className="relative">
            <input value={q} onChange={(e) => setQ(e.target.value)} name="q" placeholder="Search…" aria-label="Search" className="h-[26px] w-[230px] rounded-full bg-white px-4 pr-9 text-sm text-navy outline-none" />
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy" />
          </form>
        </div>
      </div>
      <div className="bg-white">
        <div className="wrap flex h-[84px] items-center justify-between md:h-[110px]">
          <Link href="/" aria-label="FundExtract home"><Image src="/logo-lockup.png" alt="FundExtract" width={680} height={490} priority className="h-[64px] w-auto md:h-[86px]" /></Link>
          <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
            {MENUS.map((m) => (
              <div key={m.label} className="group relative">
                <Link href={m.href} className="flex items-center gap-1.5 py-8 text-[18px] font-bold uppercase tracking-wide text-navy hover:text-brand">
                  {m.label}<ChevronDown className="h-4 w-4 transition group-hover:rotate-180" strokeWidth={3} />
                </Link>
                <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 translate-y-2 rounded-xl border border-navy/10 bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {m.items.map((i) => (
                    <Link key={i.h + i.t} href={i.h} className="block rounded-lg px-4 py-2.5 hover:bg-ice">
                      <span className="block font-semibold">{i.t}</span>{i.d && <span className="text-sm text-navy/60">{i.d}</span>}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex"><Link href="/signup" className="btn !px-8 !py-3">Get Started</Link></div>
          <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <div className="max-h-[80vh] overflow-y-auto bg-white px-5 pb-8 lg:hidden">
          {MENUS.map((m) => (
            <details key={m.label} className="border-b border-navy/10 py-3">
              <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-bold uppercase">{m.label}<ChevronDown className="h-4 w-4" /></summary>
              <div className="mt-2 grid gap-1 pl-2">{m.items.map((i) => <Link key={i.h + i.t} href={i.h} onClick={() => setOpen(false)} className="py-1.5">{i.t}</Link>)}</div>
            </details>
          ))}
          <div className="mt-6 grid gap-3"><Link href="/signup" className="btn" onClick={() => setOpen(false)}>Get Started</Link><Link href="/login" className="btn-outline" onClick={() => setOpen(false)}>Sign In</Link></div>
        </div>
      )}
    </header>
  );
}
