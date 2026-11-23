"use client"

import Image from "next/image"
import { useState } from "react"
import { ShieldCheck } from "lucide-react"
import { PLACES, TERRAINS, staysFor, type Place, type Terrain } from "@/lib/data"
import { cn } from "@/lib/utils"
import { Price } from "./currency-context"

export function ExploreGrid({ onOpen }: { onOpen: (p: Place) => void }) {
  const [terrain, setTerrain] = useState<Terrain | "all">("all")
  const [nairobiOnly, setNairobiOnly] = useState(false)

  const places = PLACES.filter(
    (p) => (terrain === "all" || p.terrain === terrain) && (!nairobiOnly || p.nairobi),
  )

  return (
    <section id="explore" className="scroll-mt-14 bg-secondary/60 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Explore Kenya</h2>
          <label className="flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={nairobiOnly}
              onChange={(e) => setNairobiOnly(e.target.checked)}
              className="size-4 accent-primary"
            />
            Nairobi only
          </label>
        </div>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-2" role="toolbar" aria-label="Filter by landscape">
          {TERRAINS.map((t) => (
            <button
              key={t.id}
              aria-pressed={terrain === t.id}
              onClick={() => setTerrain(t.id)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                terrain === t.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:border-primary",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {places.map((p) => {
            const from = Math.min(...staysFor(p.id).map((s) => s.nightlyKES))
            return (
              <li key={p.id}>
                <button
                  onClick={() => onOpen(p)}
                  className="group block w-full overflow-hidden rounded-xl border border-border bg-card text-left transition-shadow hover:shadow-lg"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {p.indigenous && (
                      <span className="absolute left-3 top-3 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary-foreground">
                        Indigenous
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold leading-tight">{p.name}</h3>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-primary">
                        <ShieldCheck className="size-3.5" aria-hidden />
                        {p.safety}/5
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">{p.region}</p>
                    <p className="mt-3 text-xs text-muted-foreground">Stays from</p>
                    <Price kes={from} suffix=" /night" className="text-sm" />
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
