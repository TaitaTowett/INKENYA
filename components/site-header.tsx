"use client"

import { CURRENCIES, type Currency } from "@/lib/currency"
import { useCurrency } from "./currency-context"

const NAV = [
  { href: "#plan", label: "Plan" },
  { href: "#explore", label: "Explore" },
  { href: "#stays", label: "Stays" },
]

export function SiteHeader() {
  const { currency, setCurrency } = useCurrency()
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/20 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        <a href="#top" className="text-sm font-bold tracking-[0.3em] text-white">
          INKENYA<span className="text-violet-300">.COM</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-md px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-white/15"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <label className="flex items-center gap-2">
          <span className="sr-only">Currency</span>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value as Currency)}
            className="rounded-md border border-white/30 bg-white/10 px-2.5 py-1.5 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c} className="text-foreground">
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>
    </header>
  )
}
