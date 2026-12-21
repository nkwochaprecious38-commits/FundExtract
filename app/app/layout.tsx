import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { LayoutDashboard, FileText, PieChart, CreditCard, Settings, LogOut, Bell } from "lucide-react";
import { supabaseServer } from "@/lib/supabase/server";

const NAV = [
  { h: "/app", t: "Dashboard", i: LayoutDashboard }, { h: "/app/documents", t: "Documents", i: FileText }, { h: "/app/portfolio", t: "Portfolio", i: PieChart },
  { h: "/app/billing", t: "Billing", i: CreditCard }, { h: "/app/settings", t: "Settings", i: Settings },
];
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const { data: notes } = await sb.from("fx_notifications").select("id,title,body,read,created_at").order("created_at", { ascending: false }).limit(5);
  const unread = (notes ?? []).filter((n) => !n.read).length;
  return (
    <div className="min-h-screen bg-ice/60 lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="bg-navy text-white lg:sticky lg:top-0 lg:h-screen">
        <div className="flex items-center justify-between p-4 lg:block lg:p-6">
          <Link href="/" className="inline-block rounded-lg bg-white px-3 py-2"><Image src="/logo-lockup.png" alt="FundExtract" width={680} height={490} className="h-12 w-auto" /></Link>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:block lg:space-y-1 lg:pb-0" aria-label="App">
          {NAV.map((n) => <Link key={n.h} href={n.h} className="flex shrink-0 items-center gap-3 rounded-lg px-4 py-2.5 font-semibold text-white/85 hover:bg-white/10 hover:text-mint"><n.i className="h-5 w-5" />{n.t}</Link>)}
        </nav>
      </aside>
      <div className="min-w-0">
        <div className="flex h-16 items-center justify-end gap-4 border-b border-navy/10 bg-white px-5 sm:px-8">
          <details className="relative">
            <summary className="relative cursor-pointer list-none p-2" aria-label="Notifications"><Bell className="h-5 w-5" />{unread > 0 && <span className="absolute right-0 top-0 grid h-4 w-4 place-items-center rounded-full bg-brand text-[10px] font-bold text-white">{unread}</span>}</summary>
            <div className="absolute right-0 z-20 mt-2 w-80 rounded-xl border border-navy/10 bg-white p-3 shadow-xl">
              {(notes ?? []).length === 0 && <p className="p-2 text-sm text-navy/60">No notifications.</p>}
              {(notes ?? []).map((n) => <div key={n.id} className="border-b border-navy/10 p-2 last:border-0"><p className="font-semibold">{n.title}</p><p className="text-sm text-navy/70">{n.body}</p></div>)}
            </div>
          </details>
          <span className="hidden text-sm text-navy/70 sm:inline">{user.email}</span>
          <form action="/auth/signout" method="post"><button className="flex items-center gap-2 rounded-full border-2 border-navy px-4 py-1.5 text-sm font-bold uppercase hover:bg-navy hover:text-white"><LogOut className="h-4 w-4" />Sign out</button></form>
        </div>
        <div className="p-5 sm:p-8">{children}</div>
      </div>
    </div>);
}
