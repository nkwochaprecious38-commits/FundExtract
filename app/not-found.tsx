import Link from "next/link";
export default function NotFound() { return <div className="grid min-h-screen place-content-center gap-4 text-center"><h1 className="text-6xl">Page not found</h1><Link href="/" className="btn">Back home</Link></div>; }
