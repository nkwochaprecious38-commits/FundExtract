import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy" };
export default function Page() {
  return (<article className="wrap max-w-3xl py-16 leading-8 [&_h2]:mb-2 [&_h2]:mt-8 [&_h2]:font-sans [&_h2]:text-2xl [&_h2]:font-bold">
    <h1 className="text-5xl">Privacy Policy</h1><p className="mt-3 text-sm text-navy/60">Draft template. Have counsel review before launch.</p>
    <h2>What we collect</h2><p>Account details (name, email, company), documents you upload, extracted data, usage counts and billing status.</p>
    <h2>How we use it</h2><p>To run the service, extract your documents, enforce plan limits, provide support and process payments.</p>
    <h2>Processors</h2><p>Supabase (database, authentication, storage), Google (AI extraction), and Stripe (payments).</p>
    <h2>Your choices</h2><p>You can delete documents from your account. Contact us to delete your account.</p>
  </article>);
}
