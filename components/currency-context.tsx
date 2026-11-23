"use client"

import { createContext, useContext } from "react"
import { formatKES, formatMoney, type Currency, type Rates } from "@/lib/currency"

type Ctx = { currency: Currency; rates: Rates; setCurrency: (c: Currency) => void }

export const CurrencyContext = createContext<Ctx | null>(null)

export function useCurrency() {
  const ctx = useContext(CurrencyContext)
  if (!ctx) throw new Error("useCurrency must be used within CurrencyContext")
  return ctx
}

export function Price({ kes, className, suffix }: { kes: number; className?: string; suffix?: string }) {
  const { currency, rates } = useCurrency()
  return (
    <span className={className}>
      <span className="font-semibold text-foreground">
        {formatKES(kes)}
        {suffix}
      </span>
      {currency !== "KES" && (
        <span className="ml-1.5 text-muted-foreground">≈ {formatMoney(kes, currency, rates)}</span>
      )}
    </span>
  )
}
