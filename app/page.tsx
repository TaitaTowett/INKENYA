import { InKenyaApp } from "@/components/inkenya-app"
import { FALLBACK_RATES } from "@/lib/currency"

export default function Page() {
  return <InKenyaApp initialCurrency="USD" rates={FALLBACK_RATES} />
}
