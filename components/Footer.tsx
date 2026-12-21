import Link from "next/link";
import Image from "next/image";
import { SOLUTIONS, INDUSTRIES } from "@/lib/content";
import NewsletterForm from "./NewsletterForm";

const col = "mb-3 text-lg font-bold";
const lk = "block py-1 text-[15px] text-white/80 hover:text-mint";
export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="wrap py-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
          <div>
            <div className="inline-block rounded-xl bg-white px-4 py-3"><Image src="/logo-lockup.png" alt="FundExtract" width={680} height={490} className="h-16 w-auto" /></div>
            <h3 className="mt-8 font-sans text-lg font-bold">Join our Newsletter:</h3>
            <NewsletterForm />
          </div>
          <div><h4 className={col}>Solutions</h4>{SOLUTIONS.map((s) => <Link key={s.slug} className={lk} href={`/solutions/${s.slug}`}>{s.name}</Link>)}<Link className={lk} href="/pricing">Pricing</Link></div>
          <div><h4 className={col}>Industries</h4>{INDUSTRIES.map((i) => <Link key={i.slug} className={lk} href={`/who-we-serve/${i.slug}`}>{i.name}</Link>)}</div>
          <div><h4 className={col}>Why FundExtract</h4><Link className={lk} href="/why-fundextract">Why FundExtract</Link><Link className={lk} href="/why-fundextract/ai-approach">Our AI Approach</Link><Link className={lk} href="/why-fundextract/team">The Team</Link><Link className={lk} href="/why-fundextract/security">Data Security</Link></div>
          <div><h4 className={col}>Resources</h4><Link className={lk} href="/resources">Insights & Guides</Link><Link className={lk} href="/contact">Contact Us</Link><Link className={lk} href="/login">Sign In</Link><Link className={lk} href="/signup">Get Started</Link></div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/20 pt-6 text-sm text-white/70 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} FundExtract</p>
          <div className="flex gap-6"><Link href="/privacy" className="hover:text-mint">Privacy Policy</Link><Link href="/terms" className="hover:text-mint">Terms of Use</Link></div>
        </div>
      </div>
    </footer>
  );
}
