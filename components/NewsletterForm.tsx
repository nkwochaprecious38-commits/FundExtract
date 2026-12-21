"use client";
import { useState } from "react";
export default function NewsletterForm() {
  const [s, setS] = useState<"idle" | "busy" | "ok" | string>("idle");
  async function go(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const email = new FormData(e.currentTarget).get("email");
    setS("busy");
    const r = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: "newsletter", email }) });
    setS(r.ok ? "ok" : (await r.json()).error ?? "Something went wrong.");
  }
  if (s === "ok") return <p className="mt-3 text-mint">Thanks. You're subscribed.</p>;
  return (
    <form onSubmit={go} className="mt-3 flex max-w-sm gap-2">
      <input name="email" type="email" required placeholder="Email" aria-label="Email" className="min-w-0 flex-1 rounded-full px-4 py-2.5 text-navy outline-none" />
      <button className="rounded-full bg-brand px-5 font-bold uppercase hover:bg-brand-dark disabled:opacity-60" disabled={s === "busy"}>Submit</button>
      {s !== "idle" && s !== "busy" && <span role="alert" className="sr-only">{s}</span>}
    </form>
  );
}
