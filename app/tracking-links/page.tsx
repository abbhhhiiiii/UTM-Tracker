import { AppShell, PageTitle } from "@/components/app-shell";
import { demoLinks } from "@/lib/demo";
import { Copy, ExternalLink } from "lucide-react";
import Link from "next/link";
export default function Links() {
  return (
    <AppShell>
      <PageTitle
        title="Tracking links"
        subtitle="Create, organize, and measure every campaign URL."
      />
      <div className="card overflow-hidden">
        <div className="flex justify-between border-b border-slate-100 p-5">
          <input className="field max-w-sm" placeholder="Search links..." />
          <select className="field w-36">
            <option>All statuses</option>
            <option>Active</option>
            <option>Paused</option>
          </select>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-6 py-4">Tracking URL</th>
              <th>Campaign</th>
              <th>UTM source</th>
              <th>Clicks</th>
              <th>Unique</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {demoLinks.map((l) => (
              <tr className="border-t border-slate-100" key={l.id}>
                <td className="px-6 py-4">
                  <Link
                    href={`/tracking-links/${l.id}/analytics`}
                    className="font-semibold text-brand"
                  >
                    signaltrack.io/c/{l.shortCode}
                  </Link>
                  <div className="mt-1 max-w-[260px] truncate text-xs text-slate-400">
                    {l.destination}
                  </div>
                </td>
                <td>{l.campaign}</td>
                <td>{l.source}</td>
                <td className="font-semibold">{l.clicks.toLocaleString()}</td>
                <td>{l.unique.toLocaleString()}</td>
                <td>
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700">
                    {l.status}
                  </span>
                </td>
                <td className="flex gap-3 py-5 text-slate-400">
                  <Copy size={16} />
                  <ExternalLink size={16} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
