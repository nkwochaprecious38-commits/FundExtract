import Link from "next/link";
import { Check } from "lucide-react";
import { PLANS } from "@/lib/plans";
export default function PricingCards({ userId, current }: { userId?: string; current?: string }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {PLANS.map((p) => {
        const href = userId && p.link ? `${p.link}${p.link.includes("?") ? "&" : "?"}client_reference_id=${userId}` : "/signup";
        return (
          <div key={p.id} className={`card flex flex-col !p-8 ${p.popular ? "border-2 border-brand" : ""}`}>
            {p.popular && <span className="mb-3 self-start rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase text-white">Most popular</span>}
            <h3 className="font-sans text-2xl font-bold">{p.name}</h3><p className="mt-2 min-h-[72px] text-navy/75">{p.blurb}</p>
            <div className="mt-4"><span className="font-serif text-6xl">${p.price}</span><span className="text-navy/60"> / month</span></div>
            <ul className="my-6 flex-1 space-y-3">{p.features.map((f) => <li key={f} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-teal" strokeWidth={3} />{f}</li>)}</ul>
            {current === p.id ? <span className="btn-outline pointer-events-none">Current plan</span> : <Link href={href} className="btn">{userId ? "Upgrade" : "Get Started"}</Link>}
          </div>);
      })}
    </div>);
}
