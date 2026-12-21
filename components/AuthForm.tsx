"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

type Mode = "login" | "signup" | "forgot" | "reset";
const COPY: Record<Mode, { title: string; cta: string }> = {
  login: { title: "Sign in to FundExtract", cta: "Sign In" }, signup: { title: "Create your account", cta: "Get Started" },
  forgot: { title: "Reset your password", cta: "Send reset link" }, reset: { title: "Choose a new password", cta: "Update password" },
};

function Form({ mode }: { mode: Mode }) {
  const router = useRouter(); const sp = useSearchParams();
  const [err, setErr] = useState(""); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); setMsg(""); setBusy(true);
    const f = new FormData(e.currentTarget); const email = String(f.get("email") ?? ""); const password = String(f.get("password") ?? "");
    const sb = supabaseBrowser(); const origin = window.location.origin;
    try {
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        const next = sp.get("next"); router.replace(next && next.startsWith("/app") ? next : "/app"); router.refresh(); return;
      }
      if (mode === "signup") {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: `${origin}/auth/callback?next=/app`, data: { full_name: f.get("name"), company: f.get("company") } } });
        if (error) throw error;
        if (data.session) { router.replace("/app"); router.refresh(); return; }
        setMsg("Check your inbox to confirm your email, then sign in."); return;
      }
      if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` });
        if (error) throw error; setMsg("If that email has an account, a reset link is on its way."); return;
      }
      if (password.length < 8) throw new Error("Password must be at least 8 characters.");
      const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
      setMsg("Password updated."); setTimeout(() => router.replace("/app"), 800);
    } catch (e) { setErr(e instanceof Error ? e.message : "Something went wrong."); } finally { setBusy(false); }
  }
  return (
    <div>
      <h1 className="text-4xl">{COPY[mode].title}</h1>
      {sp.get("error") && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-red-800">{sp.get("error")}</p>}
      <form onSubmit={submit} className="mt-8 space-y-5">
        {mode === "signup" && <><div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" required autoComplete="name" className="field" /></div>
          <div><label className="label" htmlFor="company">Company</label><input id="company" name="company" autoComplete="organization" className="field" /></div></>}
        {mode !== "reset" && <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" className="field" /></div>}
        {mode !== "forgot" && <div><label className="label" htmlFor="password">{mode === "reset" ? "New password" : "Password"}</label><input id="password" name="password" type="password" required minLength={mode === "login" ? 1 : 8} autoComplete={mode === "login" ? "current-password" : "new-password"} className="field" /></div>}
        {err && <p role="alert" className="text-red-700">{err}</p>}
        {msg && <p role="status" className="rounded-lg bg-ice p-3">{msg}</p>}
        <button className="btn w-full" disabled={busy}>{busy ? "Please wait…" : COPY[mode].cta}</button>
      </form>
      <div className="mt-6 space-y-2 text-[15px]">
        {mode === "login" && <><p><Link href="/forgot-password" className="font-semibold text-brand">Forgot your password?</Link></p><p>New here? <Link href="/signup" className="font-semibold text-brand">Get Started</Link></p></>}
        {mode === "signup" && <p>Already have an account? <Link href="/login" className="font-semibold text-brand">Sign In</Link></p>}
        {mode === "forgot" && <p><Link href="/login" className="font-semibold text-brand">Back to sign in</Link></p>}
      </div>
    </div>);
}
export default function AuthForm({ mode }: { mode: Mode }) { return <Suspense><Form mode={mode} /></Suspense>; }
