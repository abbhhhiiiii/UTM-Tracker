"use client";
import { AppShell, PageTitle } from "@/components/app-shell";
import { useState } from "react";
import { Search, ShieldCheck } from "lucide-react";
export default function Analyzer() {
  const [value, setValue] = useState(
    "https://eep.iimb.ac.in/course/management-programme-for-entrepreneurs-family-businesses-batch-17/?utm_campaign=8826AB017&utm_content=MPEFB",
  );
  const [result, setResult] = useState<any>();
  async function analyze() {
    const r = await fetch("/api/utm/analyze", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ url: value }),
    });
    setResult(await r.json());
  }
  return (
    <AppShell>
      <PageTitle
        title="UTM URL analyzer"
        subtitle="Inspect any URL’s structure and campaign parameters."
        action={<span />}
      />
      <div className="card p-6">
        <label className="label">Paste a URL to inspect</label>
        <div className="flex gap-3">
          <input
            className="field"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button
            onClick={analyze}
            className="flex items-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-white"
          >
            <Search size={16} />
            Analyze URL
          </button>
        </div>
      </div>
      {result && (
        <div className="mt-6 grid grid-cols-3 gap-6">
          <section className="card col-span-2 p-6">
            <h2 className="font-semibold">URL details</h2>
            <dl className="mt-5 grid grid-cols-2 gap-y-5 text-sm">
              <div>
                <dt className="text-slate-400">Base URL</dt>
                <dd className="mt-1 break-all font-medium">{result.baseUrl}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Hostname</dt>
                <dd className="mt-1 font-medium">{result.hostname}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Protocol</dt>
                <dd className="mt-1 font-medium">{result.protocol}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Path</dt>
                <dd className="mt-1 font-medium">{result.pathname}</dd>
              </div>
            </dl>
            <h3 className="mt-8 border-t pt-6 font-semibold">UTM parameters</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                "utm_source",
                "utm_medium",
                "utm_campaign",
                "utm_content",
                "utm_term",
              ].map((k) => (
                <div className="rounded-lg bg-slate-50 p-3" key={k}>
                  <div className="text-xs text-slate-400">{k}</div>
                  <div className="mt-1 text-sm font-semibold">
                    {result.utm[k] || "Not provided"}
                  </div>
                </div>
              ))}
            </div>
          </section>
          <aside className="card h-fit p-6">
            <ShieldCheck className="text-brand" />
            <h2 className="mt-4 font-semibold">Analysis, not analytics</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              This checks URL structure only. Historical click data is available
              exclusively for links routed through SignalTrack.
            </p>
          </aside>
        </div>
      )}
    </AppShell>
  );
}
