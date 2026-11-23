"use client"

import Image from "next/image"
import { useState } from "react"
import { Download, RotateCcw, ShieldCheck, Leaf } from "lucide-react"
import type { Plan } from "@/lib/curate"
import type { Place } from "@/lib/data"
import { STAY_TYPE_LABELS, TIER_LABELS } from "@/lib/data"
import { downloadBrochure } from "@/lib/brochure"
import { Price, useCurrency } from "./currency-context"

export function Itinerary({
  plan,
  onRetry,
  onOpen,
}: {
  plan: Plan
  onRetry: () => void
  onOpen: (p: Place) => void
}) {
  const { currency, rates } = useCurrency()
  const [downloading, setDownloading] = useState(false)

  const download = async () => {
    setDownloading(true)
    try {
      await downloadBrochure(plan, currency, rates)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <section id="results" className="scroll-mt-14 bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 rounded-2xl bg-primary p-6 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-8">
          <div className="grid grid-cols-2 gap-6 md:flex md:gap-12">
            <Stat label="Estimated total" kes={plan.totalKES} />
            <Stat label={plan.leftoverKES >= 0 ? "Remaining" : "Over budget"} kes={Math.abs(plan.leftoverKES)} />
            <div>
              <p className="text-xs uppercase tracking-wider text-primary-foreground/70">Trip</p>
              <p className="mt-1 text-lg font-semibold">
                {plan.input.days} days · {plan.stops.length} stops
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onRetry}
              className="flex flex-1 items-center justify-center gap-2 rounded-md border border-white/40 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-white/10"
            >
              <RotateCcw className="size-4" aria-hidden />
              Retry
            </button>
            <button
              onClick={download}
              disabled={downloading}
              className="flex flex-1 items-center justify-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-primary transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              <Download className="size-4" aria-hidden />
              {downloading ? "Preparing" : "Brochure"}
            </button>
          </div>
        </div>

        <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plan.stops.map((s) => (
            <li key={s.place.id} className="group overflow-hidden rounded-2xl border border-border bg-card">
              <button onClick={() => onOpen(s.place)} className="block w-full text-left">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.place.image}
                    alt={s.place.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-primary">
                    Day {s.dayStart}
                    {s.nights > 1 ? `–${s.dayStart + s.nights - 1}` : ""}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">{s.place.region}</p>
                  <h3 className="mt-1 text-lg font-semibold">{s.place.name}</h3>
                  <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 font-medium text-secondary-foreground">
                      <ShieldCheck className="size-3.5" aria-hidden />
                      Safety {s.place.safety}/5
                    </span>
                    {s.stay.organic && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 font-medium text-secondary-foreground">
                        <Leaf className="size-3.5" aria-hidden />
                        Organic
                      </span>
                    )}
                  </div>
                  <div className="mt-4 border-t border-border pt-4">
                    <p className="text-sm font-medium">{s.stay.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {STAY_TYPE_LABELS[s.stay.type]} · {TIER_LABELS[s.stay.tier]} · {s.nights} night{s.nights > 1 ? "s" : ""}
                    </p>
                    <Price kes={s.lodgingKES + s.activityKES + s.transferKES} className="mt-2 block text-sm" />
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Stat({ label, kes }: { label: string; kes: number }) {
  const { currency, rates } = useCurrency()
  const converted =
    currency === "KES"
      ? null
      : new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(kes * rates[currency])
  return (
    <div>
      <p className="text-xs uppercase tracking-wider text-primary-foreground/70">{label}</p>
      <p className="mt-1 text-lg font-semibold tabular-nums">KES {Math.round(kes).toLocaleString("en-US")}</p>
      {converted && <p className="text-sm text-primary-foreground/80 tabular-nums">{converted}</p>}
    </div>
  )
}
