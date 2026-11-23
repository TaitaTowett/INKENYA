"use client"

import Image from "next/image"
import { useState } from "react"
import { Leaf } from "lucide-react"
import { STAYS, STAY_TYPE_LABELS, TIER_LABELS, placeById, type Stay } from "@/lib/data"
import { cn } from "@/lib/utils"
import { Price } from "./currency-context"

const FILTERS: { id: string; label: string; test: (s: Stay) => boolean }[] = [
  { id: "all", label: "All", test: () => true },
  { id: "airbnb", label: "Airbnbs", test: (s) => s.type === "airbnb" },
  { id: "organic", label: "Organic", test: (s) => s.organic },
  { id: "budget", label: "Budget", test: (s) => s.tier === "budget" },
  { id: "luxury", label: "Luxury", test: (s) => s.tier === "luxury" },
  { id: "presidential", label: "Presidential suites", test: (s) => s.tier === "presidential" },
]

export function StaysGrid() {
  const [filter, setFilter] = useState("all")
  const [sort, setSort] = useState<"low" | "high">("low")
  const active = FILTERS.find((f) => f.id === filter)!
  const stays = STAYS.filter(active.test).sort((a, b) =>
    sort === "low" ? a.nightlyKES - b.nightlyKES : b.nightlyKES - a.nightlyKES,
  )

  return (
    <section id="stays" className="scroll-mt-14 bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Hotels & Airbnbs</h2>
          <label className="flex items-center gap-2 text-sm font-medium">
            Sort
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as "low" | "high")}
              className="rounded-md border border-input bg-background px-3 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-2" role="toolbar" aria-label="Filter stays">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                filter === f.id ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stays.map((s) => (
            <li key={s.id} className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="relative aspect-[4/3]">
                <Image
                  src={s.image}
                  alt={s.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                  {TIER_LABELS[s.tier]}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold leading-tight">{s.name}</h3>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                  {STAY_TYPE_LABELS[s.type]} · {placeById(s.placeId).name}
                  {s.organic && <Leaf className="ml-1 size-3.5 text-primary" aria-label="Organic" />}
                </p>
                <Price kes={s.nightlyKES} suffix=" /night" className="mt-3 block text-sm" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
