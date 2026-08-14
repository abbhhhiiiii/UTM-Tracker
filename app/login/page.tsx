"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, LockKeyhole } from "lucide-react";
export default function Login() {
  const [email, setEmail] = useState("admin@signaltrack.io");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (r.ok) router.push("/dashboard");
    else
      setError(
        "Invalid email or password. Seed the database to create the demo account.",
      );
  }
  return (
    <main className="grid min-h-screen grid-cols-2">
      <section className="flex items-center justify-center bg-white">
        <form onSubmit={submit} className="w-full max-w-sm">
          <div className="mb-10 flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-lg font-bold text-white">
              S
            </div>
            <div>
              <div className="font-semibold">SignalTrack</div>
              <div className="text-[10px] tracking-widest text-slate-400">
                CAMPAIGN INTELLIGENCE
              </div>
            </div>
          </div>
          <h1 className="text-3xl font-bold">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-500">
            Sign in to manage your campaign links.
          </p>
          <label className="label mt-8">Email address</label>
          <input
            className="field"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label className="label mt-5">Password</label>
          <input
            className="field"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
          <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-3 text-sm font-semibold text-white">
            Sign in <ArrowRight size={17} />
          </button>
          <p className="mt-5 text-center text-xs text-slate-400">
            <LockKeyhole className="mr-1 inline" size={12} />
            Secure, privacy-conscious analytics
          </p>
        </form>
      </section>
      <section className="relative overflow-hidden bg-navy p-16 text-white">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand opacity-30 blur-3xl" />
        <div className="relative max-w-md">
          <div className="mt-28 text-sm font-semibold uppercase tracking-[.2em] text-indigo-300">
            Simple. Private. Insightful.
          </div>
          <h2 className="mt-5 text-5xl font-bold leading-tight">
            Turn every link into a clearer decision.
          </h2>
          <p className="mt-6 leading-7 text-slate-300">
            Create campaign URLs, understand performance, and keep visitor
            privacy front and centre.
          </p>
          <div className="mt-16 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
            <div className="text-sm text-slate-300">Clicks this week</div>
            <div className="mt-1 text-4xl font-bold">
              2,648 <span className="text-sm text-emerald-300">↑ 18.2%</span>
            </div>
            <div className="mt-5 h-16 rounded bg-gradient-to-r from-brand/20 via-brand/70 to-brand/20" />
          </div>
        </div>
      </section>
    </main>
  );
}
