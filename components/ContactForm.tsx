"use client";
import { useState } from "react";
export default function ContactForm() {
  const [s, setS] = useState<"idle" | "busy" | "ok" | string>("idle");
  async function go(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)); setS("busy");
    const r = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: "contact", ...f }) });
    setS(r.ok ? "ok" : (await r.json()).error ?? "Something went wrong.");
  }
  if (s === "ok") return <div className="card text-center"><h2 className="h2">Thank you.</h2><p className="mt-3">We received your message and will reply by email.</p></div>;
  return (
    <form onSubmit={go} className="card space-y-5 !p-8">
      <div><label className="label" htmlFor="name">Name</label><input id="name" name="name" className="field" /></div>
      <div><label className="label" htmlFor="email">Email *</label><input id="email" name="email" type="email" required className="field" /></div>
      <div><label className="label" htmlFor="company">Company</label><input id="company" name="company" className="field" /></div>
      <div><label className="label" htmlFor="message">How can we help?</label><textarea id="message" name="message" rows={5} className="field" /></div>
      {s !== "idle" && s !== "busy" && <p role="alert" className="text-red-700">{s}</p>}
      <button className="btn w-full" disabled={s === "busy"}>{s === "busy" ? "Sending…" : "Send message"}</button>
    </form>);
}
