import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/Sections";
export const metadata: Metadata = { title: "Data Security" };
const S = [
  ["Access controls", "Row-level security in the database ensures each account can only read its own records and files."],
  ["Authentication", "Email and password sign-in with secure session cookies. Protected routes are enforced server-side."],
  ["Encryption", "All traffic uses HTTPS. Data at rest is encrypted by our infrastructure provider."],
  ["Private storage", "Uploaded documents live in a private bucket, keyed by user ID, with no public URLs."],
  ["Server-side secrets", "AI and payment credentials are only used on the server and never shipped to the browser."],
  ["Payment verification", "Plans are activated only after a signature-verified payment webhook, never from a redirect."],
];
export default function Page() {
  return (<><PageHero title="Safeguard your alts data." sub="How FundExtract protects the documents you entrust to it." />
    <section className="bg-white py-20"><div className="wrap">
      <h2 className="h2 mb-10 text-center">How FundExtract secures your data</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{S.map(([t, b]) => <div key={t} className="card"><h3 className="font-sans text-xl font-bold">{t}</h3><p className="mt-2 leading-7 text-navy/75">{b}</p></div>)}</div>
      <p className="mx-auto mt-10 max-w-3xl text-center text-navy/70">FundExtract does not currently hold third-party security certifications such as SOC 2. We will say so plainly if that changes.</p>
    </div></section><CtaBand title="Start with a secure workspace." /></>);
}
