"use client";
import { AppShell, PageTitle } from "@/components/app-shell";
import { daily, demoLinks } from "@/lib/demo";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  MousePointer2,
  Users,
  Link2,
  Megaphone,
  ArrowUpRight,
  MoreHorizontal,
} from "lucide-react";
const metrics = [
  ["Total clicks", "2,672", "+18.2%", MousePointer2],
  ["Unique visitors", "2,294", "+13.8%", Users],
  ["Tracking links", "12", "+3 this month", Link2],
  ["Active campaigns", "4", "1 ending soon", Megaphone],
];
const sources = [
  { name: "Email", value: 1248, color: "#536dfe" },
  { name: "Social", value: 846, color: "#8b9dfc" },
  { name: "Paid search", value: 578, color: "#c7d0ff" },
];
export default function Dashboard() {
  return (
    <AppShell>
      <PageTitle
        title="Good afternoon, Aditi"
        subtitle="Here’s how your campaigns are performing today."
      />
      <div className="grid grid-cols-4 gap-5">
        {metrics.map(([name, value, delta, Icon]: any) => (
          <div className="card p-5" key={name}>
            <div className="flex items-start justify-between">
              <div className="text-sm font-medium text-slate-500">{name}</div>
              <div className="rounded-lg bg-indigo-50 p-2 text-brand">
                <Icon size={18} />
              </div>
            </div>
            <div className="mt-5 flex items-end gap-2">
              <span className="text-2xl font-bold">{value}</span>
              <span className="mb-1 text-xs font-semibold text-emerald-600">
                {delta}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">vs. previous period</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-5 gap-6">
        <section className="card col-span-3 p-6">
          <div className="mb-6 flex items-start justify-between">
            <div>
              <h2 className="font-semibold">Click activity</h2>
              <p className="mt-1 text-sm text-slate-500">
                All tracking links · Last 7 days
              </p>
            </div>
            <select className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs">
              <option>Last 7 days</option>
            </select>
          </div>
          <div className="h-[248px]">
            <ResponsiveContainer>
              <AreaChart data={daily}>
                <defs>
                  <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#536dfe" stopOpacity=".25" />
                    <stop offset="100%" stopColor="#536dfe" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#eef1f6" />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 11 }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 11 }}
                />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="clicks"
                  stroke="#536dfe"
                  strokeWidth={2.5}
                  fill="url(#fill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="card col-span-2 p-6">
          <h2 className="font-semibold">Top traffic sources</h2>
          <p className="mt-1 text-sm text-slate-500">Clicks by channel</p>
          <div className="mt-5 h-[200px]">
            <ResponsiveContainer>
              <BarChart data={sources} layout="vertical" margin={{ left: 5 }}>
                <XAxis type="number" hide />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={75}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <Tooltip />
                <Bar dataKey="value" radius={[0, 5, 5, 0]}>
                  {sources.map((s) => (
                    <Cell fill={s.color} key={s.name} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <button className="w-full border-t pt-3 text-sm font-semibold text-brand">
            View full report <ArrowUpRight className="inline" size={14} />
          </button>
        </section>
      </div>
      <section className="card mt-6 overflow-hidden">
        <div className="flex items-center justify-between p-6 pb-4">
          <div>
            <h2 className="font-semibold">Recent tracking links</h2>
            <p className="mt-1 text-sm text-slate-500">
              Your latest campaign links and performance.
            </p>
          </div>
          <button className="text-sm font-semibold text-brand">
            View all links
          </button>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="border-y border-slate-100 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-6 py-3 font-semibold">Tracking link</th>
              <th className="py-3 font-semibold">Campaign</th>
              <th className="py-3 font-semibold">Clicks</th>
              <th className="py-3 font-semibold">Unique</th>
              <th className="py-3 font-semibold">Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {demoLinks.map((l) => (
              <tr
                key={l.id}
                className="border-b border-slate-100 last:border-0"
              >
                <td className="px-6 py-4">
                  <div className="font-semibold text-brand">
                    /c/{l.shortCode}
                  </div>
                  <div className="mt-1 max-w-[230px] truncate text-xs text-slate-400">
                    {l.destination}
                  </div>
                </td>
                <td className="py-4 text-slate-600">{l.campaign}</td>
                <td className="py-4 font-semibold">
                  {l.clicks.toLocaleString()}
                </td>
                <td className="py-4 text-slate-600">
                  {l.unique.toLocaleString()}
                </td>
                <td className="py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${l.status === "ACTIVE" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}
                  >
                    {l.status}
                  </span>
                </td>
                <td className="pr-5">
                  <MoreHorizontal size={18} className="text-slate-400" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </AppShell>
  );
}
