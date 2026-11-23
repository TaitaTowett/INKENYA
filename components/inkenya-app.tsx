"use client"

import { useMemo, useState } from "react"
import type { Currency, Rates } from "@/lib/currency"
import type { Place } from "@/lib/data"
import { curate, type PlanInput, type Plan } from "@/lib/curate"
import { CurrencyContext } from "./currency-context"
import { SiteHeader } from "./site-header"
import { Hero } from "./hero"
import { Planner } from "./planner"
import { Itinerary } from "./itinerary"
import { ExploreGrid } from "./explore-grid"
import { StaysGrid } from "./stays-grid"
import { PlaceDialog } from "./place-dialog"

export function InKenyaApp({ initialCurrency, rates }: { initialCurrency: Currency; rates: Rates }) {
  const [currency, setCurrency] = useState<Currency>(initialCurrency)
  const [plan, setPlan] = useState<Plan | null>(null)
  const [selected, setSelected] = useState<Place | null>(null)
  const ctx = useMemo(() => ({ currency, rates, setCurrency }), [currency, rates])

  const runPlan = (input: PlanInput) => {
    setPlan(curate(input))
    requestAnimationFrame(() =>
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" }),
    )
  }

  const retry = () => {
    if (!plan) return
    setPlan(curate({ ...plan.input, seed: plan.input.seed + 7919 }))
  }

  return (
    <CurrencyContext.Provider value={ctx}>
      <SiteHeader />
      <main>
        <Hero />
        <Planner onPlan={runPlan} />
        {plan && <Itinerary plan={plan} onRetry={retry} onOpen={setSelected} />}
        <ExploreGrid onOpen={setSelected} />
        <StaysGrid />
      </main>
      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-8 text-xs tracking-widest text-muted-foreground sm:flex-row">
          <span className="font-semibold text-foreground">INKENYA.COM</span>
          <span>NAIROBI · MOMBASA · KISUMU · NAKURU · KERICHO · BOMET · LAMU</span>
        </div>
      </footer>
      <PlaceDialog place={selected} onClose={() => setSelected(null)} />
    </CurrencyContext.Provider>
  )
}
