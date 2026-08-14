import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Link2,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
export default function Home() {
  return (
    <main className="min-h-screen bg-white text-ink">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand font-bold text-white">
            S
          </div>
          <span className="font-bold">SignalTrack</span>
        </div>
        <div className="flex items-center gap-5 text-sm font-medium">
          <Link href="/login" className="text-slate-600">
            Sign in
          </Link>
          <Link
            href="/login?mode=register"
            className="rounded-lg bg-brand px-4 py-2 text-white"
          >
            Create workspace
          </Link>
        </div>
      </nav>
      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-16 px-6 pb-24 pt-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-brand">
            <ShieldCheck size={14} />
            Privacy-first campaign intelligence
          </div>
          <h1 className="mt-6 text-5xl font-bold leading-[1.08] tracking-tight">
            Know exactly what every campaign link delivers.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Create branded tracking links, preserve your UTM data, and see real
            click analytics from one focused workspace.
          </p>
          <div className="mt-8 flex gap-3">
            <Link
              href="/login?mode=register"
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 font-semibold text-white"
            >
              Start tracking <ArrowRight size={17} />
            </Link>
            <Link
              href="/login"
              className="rounded-lg border border-slate-200 px-5 py-3 font-semibold"
            >
              Sign in
            </Link>
          </div>
          <div className="mt-10 flex gap-6 text-sm text-slate-600">
            <span className="flex items-center gap-1">
              <CheckCircle2 size={16} className="text-emerald-500" />
              Real redirects
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 size={16} className="text-emerald-500" />
              Live analytics
            </span>
          </div>
        </div>
        <div className="rounded-3xl bg-navy p-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-white">Campaign overview</span>
            <span className="rounded bg-white/10 px-2 py-1 text-xs text-slate-300">
              Live data
            </span>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-white/10 p-4">
              <BarChart3 className="text-indigo-300" />
              <div className="mt-6 text-3xl font-bold text-white">2,672</div>
              <div className="mt-1 text-xs text-slate-300">
                Trackable clicks
              </div>
            </div>
            <div className="rounded-xl bg-white/10 p-4">
              <Link2 className="text-indigo-300" />
              <div className="mt-6 text-3xl font-bold text-white">12</div>
              <div className="mt-1 text-xs text-slate-300">Active links</div>
            </div>
          </div>
          <div className="mt-4 h-48 rounded-xl bg-gradient-to-br from-brand/60 via-indigo-400/20 to-transparent p-5">
            <div className="mt-20 h-1 rounded bg-indigo-200/30">
              <div className="h-1 w-4/5 rounded bg-indigo-300" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
