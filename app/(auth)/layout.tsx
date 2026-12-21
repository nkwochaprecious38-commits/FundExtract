import Link from "next/link";
import Image from "next/image";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hero-bg relative hidden overflow-hidden p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Link href="/" className="relative z-10 inline-block self-start rounded-xl bg-white px-4 py-3"><Image src="/logo-lockup.png" alt="FundExtract" width={680} height={490} className="h-16 w-auto" priority /></Link>
        <div className="relative z-10"><h2 className="font-serif text-5xl leading-tight">Smarter alts management starts here.</h2><p className="mt-5 max-w-md text-lg text-white/75">Turn fund documents into validated, reviewable data.</p></div>
        <p className="relative z-10 text-sm text-white/60">© {new Date().getFullYear()} FundExtract</p>
      </div>
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-8 block lg:hidden"><Image src="/logo-lockup.png" alt="FundExtract" width={680} height={490} className="h-16 w-auto" /></Link>
          {children}
        </div>
      </div>
    </div>);
}
