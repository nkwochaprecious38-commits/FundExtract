"use client";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
export default function PortfolioChart({ data }: { data: { name: string; nav: number }[] }) {
  if (!data.length) return <p className="text-navy/60">No NAV values extracted yet.</p>;
  return (<div className="h-72 w-full"><ResponsiveContainer><BarChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => Number(v).toLocaleString()} /><Tooltip formatter={(v) => Number(v).toLocaleString()} /><Bar dataKey="nav" fill="#293054" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div>);
}
