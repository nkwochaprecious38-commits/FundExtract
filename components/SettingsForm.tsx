"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function SettingsForm({ id, name, company, email }: { id: string; name: string; company: string; email: string }) {
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); const f = new FormData(e.currentTarget);
    const sb = supabaseBrowser(); const vals = { full_name: f.get("name"), company: f.get("company") };
    let { data, error } = await sb.from("fx_profiles").update(vals).eq("id", id).select("id");
    // Accounts created before FundExtract was installed have no profile row yet.
    if (!error && (data ?? []).length === 0) ({ error } = await sb.from("fx_profiles").insert({ id, email, ...vals }));
    setBusy(false); setMsg(error ? "Save failed: " + error.message : "Profile saved.");
  }
  async function pw(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const p = String(new FormData(e.currentTarget).get("password"));
    if (p.length < 8) return setMsg("Password must be at least 8 characters.");
    const { error } = await supabaseBrowser().auth.updateUser({ password: p }); setMsg(error ? error.message : "Password updated."); e.currentTarget.reset();
  }
  return (<div className="grid max-w-3xl gap-6">
    <form onSubmit={save} className="card space-y-4"><h2 className="font-sans text-xl font-bold">Profile</h2>
      <div><label className="label" htmlFor="email">Email</label><input id="email" className="field bg-ice" value={email} disabled /></div>
      <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" defaultValue={name} className="field" /></div>
      <div><label className="label" htmlFor="company">Company</label><input id="company" name="company" defaultValue={company} className="field" /></div>
      <button className="btn !py-2.5" disabled={busy}>Save profile</button></form>
    <form onSubmit={pw} className="card space-y-4"><h2 className="font-sans text-xl font-bold">Change password</h2>
      <div><label className="label" htmlFor="password">New password</label><input id="password" name="password" type="password" minLength={8} autoComplete="new-password" className="field" /></div>
      <button className="btn !py-2.5">Update password</button></form>
    {msg && <p role="status" className="font-semibold">{msg}</p>}</div>);
}
