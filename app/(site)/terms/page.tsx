import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms of Use" };
export default function Page() {
  return (<article className="wrap max-w-3xl py-16 leading-8 [&_h2]:mb-2 [&_h2]:mt-8 [&_h2]:font-sans [&_h2]:text-2xl [&_h2]:font-bold">
    <h1 className="text-5xl">Terms of Use</h1><p className="mt-3 text-sm text-navy/60">Draft template. Have counsel review before launch.</p>
    <h2>The service</h2><p>FundExtract provides AI-assisted data extraction. Output may contain errors and must be reviewed before use.</p>
    <h2>No advice</h2><p>FundExtract does not provide investment, legal or tax advice.</p>
    <h2>Plans and payment</h2><p>Paid plans are billed through Stripe. Extraction limits apply per plan.</p>
  </article>);
}
