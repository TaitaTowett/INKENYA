"use client"

import { useState } from "react"
import { Minus, Plus } from "lucide-react"
import { INTERESTS, type Interest } from "@/lib/data"
import type { PlanInput } from "@/lib/curate"
import { cn } from "@/lib/utils"
import { Price } from "./currency-context"

const PRESETS = [100000, 250000, 500000, 1000000, 3000000]
const MIN = 100000
const MAX = 5000000

function Stepper({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  onChange: (v: number) => void
}) {
  return (
    <div>
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
      <div className="mt-2 flex items-center justify-between rounded-lg border border-border p-1">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          onClick={() => onChange(Math.max(min, value - 1))}
          className="flex size-9 items-center justify-center rounded-md hover:bg-muted disabled:opacity-40"
          disabled={value <= min}
        >
          <Minus className="size-4" />
        </button>
        <span className="text-lg font-semibold tabular-nums" aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          onClick={() => onChange(Math.min(max, value + 1))}
          className="flex size-9 items-center justify-center rounded-md hover:bg-muted disabled:opacity-40"
          disabled={value >= max}
        >
          <Plus className="size-4" />
        </button>
      </div>
    </div>
  )
}

export function Planner({ onPlan }: { onPlan: (input: PlanInput) => void }) {
  const [scope, setScope] = useState<"nairobi" | "kenya">("kenya")
  const [budget, setBudget] = useState(250000)
  const [days, setDays] = useState(7)
  const [travellers, setTravellers] = useState(2)
  const [interests, setInterests] = useState<Interest[]>(["wildlife", "nature"])

  const toggle = (i: Interest) =>
    setInterests((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    onPlan({
      budgetKES: Math.min(MAX, Math.max(MIN, budget)),
      days,
      travellers,
      scope,
      interests,
      seed: Math.floor(Math.random() * 1_000_000) + 1,
    })
  }

  return (
    <section id="plan" className="scroll-mt-14 bg-secondary/60 py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-center text-3xl font-semibold tracking-tight md:text-4xl">Plan your trip</h2>

        <form onSubmit={submit} className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-sm md:p-10">
          <div role="radiogroup" aria-label="Where are you visiting" className="grid grid-cols-2 gap-2 rounded-xl bg-muted p-1">
            {(
              [
                { id: "nairobi", label: "Nairobi only" },
                { id: "kenya", label: "All of Kenya" },
              ] as const
            ).map((o) => (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={scope === o.id}
                onClick={() => setScope(o.id)}
                className={cn(
                  "rounded-lg py-3 text-sm font-medium transition-all",
                  scope === o.id ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {o.label}
              </button>
            ))}
          </div>

          <div className="mt-8">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <label htmlFor="budget" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Total budget (KES)
              </label>
              <Price kes={budget} className="text-sm" />
            </div>
            <input
              id="budget"
              type="number"
              inputMode="numeric"
              min={MIN}
              max={MAX}
              step={10000}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              onBlur={() => setBudget((b) => Math.min(MAX, Math.max(MIN, b || MIN)))}
              className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-2xl font-semibold tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <input
              type="range"
              aria-label="Budget slider"
              min={MIN}
              max={MAX}
              step={10000}
              value={Math.min(MAX, Math.max(MIN, budget))}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="mt-4 w-full accent-primary"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setBudget(p)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                    budget === p ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary",
                  )}
                >
                  {p >= 1000000 ? `${p / 1000000}M` : `${p / 1000}K`}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <Stepper label="Days" value={days} min={1} max={21} onChange={setDays} />
            <Stepper label="Travellers" value={travellers} min={1} max={8} onChange={setTravellers} />
          </div>

          <fieldset className="mt-8">
            <legend className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Experiences</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {INTERESTS.map((i) => {
                const on = interests.includes(i.id)
                return (
                  <button
                    key={i.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(i.id)}
                    className={cn(
                      "rounded-full border px-5 py-2 text-sm font-medium transition-colors",
                      on ? "border-primary bg-accent text-accent-foreground" : "border-border hover:border-primary",
                    )}
                  >
                    {i.label}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <button
            type="submit"
            className="mt-10 w-full rounded-lg bg-primary py-4 text-sm font-semibold tracking-wider text-primary-foreground transition-opacity hover:opacity-90"
          >
            CURATE MY KENYA
          </button>
        </form>
      </div>
    </section>
  )
}
