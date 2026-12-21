import Link from "next/link";
import { notFound } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import ReviewPanel from "@/components/ReviewPanel";
export const dynamic = "force-dynamic";
export default async function DocPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const sb = await supabaseServer();
  const { data: d } = await sb.from("fx_documents").select("*").eq("id", id).maybeSingle();
  if (!d) notFound();
  const { data: signed } = await sb.storage.from("fx-documents").createSignedUrl(d.storage_path, 600);
  return (<div className="space-y-6">
    <Link href="/app/documents" className="font-bold text-brand">← All documents</Link>
    <h1 className="break-words text-3xl sm:text-4xl">{d.file_name}</h1>
    <div className="grid gap-6 xl:grid-cols-2">
      <div className="card !p-2 min-h-[480px]">{signed?.signedUrl ? (d.mime_type === "application/pdf" ? <iframe src={signed.signedUrl} title="Source document" className="h-[640px] w-full rounded-lg" /> : /* eslint-disable-next-line @next/next/no-img-element */ <img src={signed.signedUrl} alt="Source document" className="w-full rounded-lg" />) : <p className="p-6">Preview unavailable.</p>}</div>
      <ReviewPanel doc={{ id: d.id, status: d.status, error: d.error, extracted: d.extracted, reviewed: d.reviewed, storage_path: d.storage_path }} />
    </div></div>);
}
