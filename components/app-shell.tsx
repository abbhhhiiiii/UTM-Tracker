"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Link2,
  LayoutDashboard,
  ScanLine,
  Settings,
  Megaphone,
  ChevronDown,
  Bell,
  Search,
  Plus,
} from "lucide-react";
const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/campaigns", label: "Campaigns", icon: Megaphone },
  { href: "/tracking-links", label: "Tracking links", icon: Link2 },
  { href: "/utm-analyzer", label: "URL analyzer", icon: ScanLine },
];
export function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <div className="min-h-screen bg-mist">
      <aside className="fixed inset-y-0 left-0 z-20 flex w-[246px] flex-col bg-navy px-4 py-6">
        <Link href="/dashboard" className="mb-10 flex items-center gap-3 px-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-lg font-bold text-white">
            S
          </div>
          <div>
            <div className="font-semibold tracking-tight text-white">
              SignalTrack
            </div>
            <div className="text-[11px] text-slate-400">
              CAMPAIGN INTELLIGENCE
            </div>
          </div>
        </Link>
        <div className="mb-3 px-3 text-[10px] font-bold tracking-[.16em] text-slate-500">
          WORKSPACE
        </div>
        <nav className="space-y-1">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`nav-item ${path.startsWith(href) ? "nav-active" : ""}`}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 mb-3 px-3 text-[10px] font-bold tracking-[.16em] text-slate-500">
          MANAGE
        </div>
        <Link
          href="/settings"
          className={`nav-item ${path.startsWith("/settings") ? "nav-active" : ""}`}
        >
          <Settings size={18} />
          Settings
        </Link>
        <div className="mt-auto rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="text-sm font-medium text-white">Growth team</div>
          <div className="mt-1 text-xs text-slate-400">
            Privacy mode enabled
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded bg-white/10">
            <div className="h-full w-4/5 rounded bg-brand" />
          </div>
        </div>
      </aside>
      <main className="ml-[246px]">
        <header className="flex h-[72px] items-center justify-between border-b border-slate-200 bg-white px-8">
          <div className="relative w-80">
            <Search
              className="absolute left-3 top-2.5 text-slate-400"
              size={17}
            />
            <input
              placeholder="Search campaigns or links..."
              className="w-full rounded-lg bg-slate-100 py-2 pl-9 pr-3 text-sm outline-none"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100">
              <Bell size={18} />
            </button>
            <div className="h-7 w-px bg-slate-200" />
            <div className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                AG
              </div>
              <span className="text-sm font-semibold">Aditi Gupta</span>
              <ChevronDown size={15} className="text-slate-400" />
            </div>
          </div>
        </header>
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
export function PageTitle({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-7 flex items-end justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>
      {action || (
        <Link
          href="/tracking-links/create"
          className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-600"
        >
          <Plus size={17} />
          Create link
        </Link>
      )}
    </div>
  );
}
