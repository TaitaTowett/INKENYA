import { headers } from "next/headers"
import { InKenyaApp } from "@/components/inkenya-app"
import { currencyForCountry, getRates } from "@/lib/currency"

export default async function Page() {
  const h = await headers()
  const country = h.get("x-vercel-ip-country")
  const rates = await getRates()
  return <InKenyaApp initialCurrency={currencyForCountry(country)} rates={rates} />
}
