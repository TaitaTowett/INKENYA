"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import { Check, ShieldCheck, X } from "lucide-react"
import { SERVICE_LABELS, STAY_TYPE_LABELS, TIER_LABELS, staysFor, type Place } from "@/lib/data"
import { Price } from "./currency-context"

export function PlaceDialog({ place, onClose }: { place: Place | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (place && !d.open) d.showModal()
    if (!place && d.open) d.close()
  }, [place])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="place-title"
      className="m-auto w-[calc(100%-2rem)] max-w-3xl overflow-hidden rounded-2xl bg-card p-0 text-foreground backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      {place && (
        <div className="max-h-[90svh] overflow-y-auto">
          <div className="relative aspect-[16/9]">
            <Image src={place.image} alt={place.name} fill sizes="768px" className="object-cover" />
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/95 text-foreground hover:bg-white"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="p-6 md:p-8">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">{place.region}</p>
            <h2 id="place-title" className="mt-1 text-2xl font-semibold tracking-tight">
              {place.name}
            </h2>

            <div className="mt-6 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-primary">Top 5 experiences</h3>
                <ol className="mt-3 space-y-2.5">
                  {place.experiences.map((e, i) => (
                    <li key={e} className="flex gap-3 text-sm">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{e}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                  <ShieldCheck className="size-4" aria-hidden />
                  Safety {place.safety}/5
                </h3>
                <div
                  className="mt-3 h-2 overflow-hidden rounded-full bg-muted"
                  role="meter"
                  aria-valuemin={0}
                  aria-valuemax={5}
                  aria-valuenow={place.safety}
                  aria-label="Safety score"
                >
                  <div className="h-full rounded-full bg-primary" style={{ width: `${(place.safety / 5) * 100}%` }} />
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{place.hospital}</p>
                <ul className="mt-3 space-y-1.5">
                  {place.services.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm">
                      <Check className="size-4 text-primary" aria-hidden />
                      {SERVICE_LABELS[s]}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-muted-foreground">Fees per person</p>
                <Price kes={place.feeKES} className="text-sm" />
              </div>
            </div>

            <h3 className="mt-8 text-xs font-semibold uppercase tracking-wider text-primary">Where to stay</h3>
            <ul className="mt-3 divide-y divide-border rounded-xl border border-border">
              {staysFor(place.id)
                .sort((a, b) => a.nightlyKES - b.nightlyKES)
                .map((s) => (
                  <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 p-4">
                    <div>
                      <p className="text-sm font-medium">{s.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {STAY_TYPE_LABELS[s.type]} · {TIER_LABELS[s.tier]}
                        {s.organic ? " · Organic" : ""}
                      </p>
                    </div>
                    <Price kes={s.nightlyKES} suffix=" /night" className="text-sm" />
                  </li>
                ))}
            </ul>
          </div>
        </div>
      )}
    </dialog>
  )
}
