export const CURRENCIES = ["USD", "GBP", "ZAR", "CNY", "EUR", "KES"] as const
export type Currency = (typeof CURRENCIES)[number]
export type Rates = Record<Currency, number>

export const FALLBACK_RATES: Rates = {
  KES: 1,
  USD: 0.0077,
  GBP: 0.0061,
  ZAR: 0.14,
  CNY: 0.056,
  EUR: 0.0071,
}

const EURO = ["DE", "FR", "IT", "ES", "NL", "BE", "AT", "IE", "PT", "FI", "GR", "LU", "SK", "SI", "EE", "LV", "LT", "MT", "CY", "HR"]

export function currencyForCountry(country: string | null): Currency {
  if (!country) return "USD"
  const c = country.toUpperCase()
  if (c === "GB") return "GBP"
  if (c === "ZA") return "ZAR"
  if (c === "CN" || c === "HK") return "CNY"
  if (c === "KE") return "KES"
  if (EURO.includes(c)) return "EUR"
  return "USD"
}

export async function getRates(): Promise<Rates> {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/KES", { next: { revalidate: 3600 } })
    if (!res.ok) return FALLBACK_RATES
    const data = (await res.json()) as { rates?: Record<string, number> }
    const r = data.rates ?? {}
    return {
      KES: 1,
      USD: r.USD ?? FALLBACK_RATES.USD,
      GBP: r.GBP ?? FALLBACK_RATES.GBP,
      ZAR: r.ZAR ?? FALLBACK_RATES.ZAR,
      CNY: r.CNY ?? FALLBACK_RATES.CNY,
      EUR: r.EUR ?? FALLBACK_RATES.EUR,
    }
  } catch {
    return FALLBACK_RATES
  }
}

export function formatMoney(amountKES: number, currency: Currency, rates: Rates) {
  const value = amountKES * rates[currency]
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatKES(amount: number) {
  return `KES ${Math.round(amount).toLocaleString("en-US")}`
}
