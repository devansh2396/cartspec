'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpDown, Search } from 'lucide-react';

export interface BenchmarkBrandRow {
  brand: string;
  domain: string;
  category: string;
  platform: string;
  score: number;
  grade: string;
  sampledProducts: number;
  averageAttributeScore: number;
  missingBarcodeProducts: number;
  blockedBots: string[];
  hasReturnPolicy: boolean;
  hasShippingDetails: boolean;
  hasGtinOrSku: boolean;
  llmsTxtPresent: boolean;
  ucpPresent: boolean;
}

export function BenchmarkTable({ brands }: { brands: BenchmarkBrandRow[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sortAsc, setSortAsc] = useState(false);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(brands.map((b) => b.category)))],
    [brands],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = brands.filter((b) => {
      if (category !== 'All' && b.category !== category) return false;
      if (!q) return true;
      return (
        b.brand.toLowerCase().includes(q) ||
        b.domain.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => (sortAsc ? a.score - b.score : b.score - a.score));
  }, [brands, category, query, sortAsc]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter brand or domain..."
            className="w-full rounded-xl border border-zinc-800 bg-zinc-950 py-2 pl-9 pr-3 text-xs text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                category === cat
                  ? 'bg-emerald-500 text-emerald-950'
                  : 'border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSortAsc((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-300 hover:border-emerald-500/50"
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
            Score ({sortAsc ? 'Low->High' : 'High->Low'})
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-surface">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-zinc-800 text-zinc-400">
            <tr>
              <th className="px-4 py-3 font-medium">Brand</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Score</th>
              <th className="px-4 py-3 font-medium">Return JSON-LD</th>
              <th className="px-4 py-3 font-medium">Shipping JSON-LD</th>
              <th className="px-4 py-3 font-medium">AI Bots</th>
              <th className="px-4 py-3 text-right font-medium">Re-Audit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/70">
            {filtered.map((row) => (
              <tr key={row.domain} className="hover:bg-zinc-900/40">
                <td className="px-4 py-3">
                  <Link href={`/audit/${encodeURIComponent(row.domain)}`} className="font-semibold text-white hover:text-emerald-300">
                    {row.brand}
                  </Link>
                  <div className="font-mono text-[11px] text-zinc-500">
                    {row.domain} &middot; {row.platform}
                  </div>
                </td>
                <td className="px-4 py-3 text-zinc-300">{row.category}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono font-bold ${
                      row.score >= 80
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : row.score >= 60
                          ? 'bg-amber-500/15 text-amber-300'
                          : 'bg-red-500/15 text-red-300'
                    }`}
                  >
                    {row.score} ({row.grade})
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-[11px]">
                  {row.hasReturnPolicy ? (
                    <span className="text-emerald-300">PASS</span>
                  ) : (
                    <span className="text-amber-300">MISSING</span>
                  )}
                </td>
                <td className="px-4 py-3 font-mono text-[11px]">
                  {row.hasShippingDetails ? (
                    <span className="text-emerald-300">PASS</span>
                  ) : (
                    <span className="text-amber-300">MISSING</span>
                  )}
                </td>
                <td className="px-4 py-3 font-mono text-[11px]">
                  {row.blockedBots.length === 0 ? (
                    <span className="text-emerald-300">Allowed</span>
                  ) : (
                    <span className="text-red-300">Blocked ({row.blockedBots.length})</span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/?store=${encodeURIComponent(row.domain)}`}
                    className="rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 font-mono text-[11px] text-emerald-300 hover:border-emerald-500/60"
                  >
                    Verify Live -&gt;
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
