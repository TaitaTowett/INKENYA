import type { Plan } from "./curate"
import { SERVICE_LABELS, STAY_TYPE_LABELS, TIER_LABELS } from "./data"
import { formatKES, formatMoney, type Currency, type Rates } from "./currency"

const PURPLE: [number, number, number] = [91, 33, 182]

function loadImage(src: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      const w = 900
      const h = Math.round((img.height / img.width) * w)
      const canvas = document.createElement("canvas")
      canvas.width = w
      canvas.height = h
      const ctx = canvas.getContext("2d")
      if (!ctx) return resolve(null)
      ctx.drawImage(img, 0, 0, w, h)
      resolve(canvas.toDataURL("image/jpeg", 0.72))
    }
    img.onerror = () => resolve(null)
    img.src = src
  })
}

export async function downloadBrochure(plan: Plan, currency: Currency, rates: Rates) {
  const { jsPDF } = await import("jspdf")
  const doc = new jsPDF({ unit: "mm", format: "a4" })
  const W = doc.internal.pageSize.getWidth()
  const H = doc.internal.pageSize.getHeight()
  const money = (kes: number) =>
    currency === "KES" ? formatKES(kes) : `${formatKES(kes)}  (${formatMoney(kes, currency, rates)})`

  const cover = await loadImage(plan.stops[0]?.place.image ?? "/images/hero-mara.png")
  if (cover) doc.addImage(cover, "JPEG", 0, 0, W, H * 0.62, undefined, "FAST")
  doc.setFillColor(...PURPLE)
  doc.rect(0, H * 0.62, W, H * 0.38, "F")
  doc.setTextColor(255, 255, 255)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(30)
  doc.text("INKENYA.COM", 18, H * 0.62 + 22)
  doc.setFontSize(11)
  doc.setFont("helvetica", "normal")
  doc.text("PLAN YOUR KENYAN VISIT, CURATE THE BEST PLACES", 18, H * 0.62 + 31)
  doc.setFontSize(12)
  const i = plan.input
  const lines = [
    `${i.scope === "nairobi" ? "Nairobi only" : "All of Kenya"}  ·  ${i.days} days  ·  ${i.travellers} traveller${i.travellers > 1 ? "s" : ""}`,
    `Budget: ${money(i.budgetKES)}`,
    `Estimated total: ${money(plan.totalKES)}`,
    `${plan.leftoverKES >= 0 ? "Remaining" : "Over by"}: ${money(Math.abs(plan.leftoverKES))}`,
  ]
  lines.forEach((l, idx) => doc.text(l, 18, H * 0.62 + 48 + idx * 8))

  for (const stop of plan.stops) {
    doc.addPage()
    const img = await loadImage(stop.place.image)
    if (img) doc.addImage(img, "JPEG", 0, 0, W, 110, undefined, "FAST")
    doc.setTextColor(...PURPLE)
    doc.setFont("helvetica", "bold")
    doc.setFontSize(9)
    doc.text(`DAY ${stop.dayStart}${stop.nights > 1 ? `–${stop.dayStart + stop.nights - 1}` : ""}  ·  ${stop.place.region.toUpperCase()}`, 18, 124)
    doc.setTextColor(20, 20, 20)
    doc.setFontSize(22)
    doc.text(stop.place.name, 18, 134)

    doc.setFontSize(11)
    doc.setFont("helvetica", "bold")
    doc.text("Top 5 experiences", 18, 148)
    doc.setFont("helvetica", "normal")
    stop.place.experiences.forEach((e, idx) => doc.text(`${idx + 1}.  ${e}`, 18, 156 + idx * 7))

    doc.setFont("helvetica", "bold")
    doc.text("Stay", 18, 199)
    doc.setFont("helvetica", "normal")
    doc.text(`${stop.stay.name}  ·  ${STAY_TYPE_LABELS[stop.stay.type]}  ·  ${TIER_LABELS[stop.stay.tier]}`, 18, 206)
    doc.text(`${stop.nights} night${stop.nights > 1 ? "s" : ""}  ·  ${money(stop.lodgingKES)}`, 18, 213)

    doc.setFont("helvetica", "bold")
    doc.text("Safety & services", 18, 226)
    doc.setFont("helvetica", "normal")
    doc.text(`Safety ${stop.place.safety}/5  ·  ${stop.place.hospital}`, 18, 233)
    doc.text(stop.place.services.map((s) => SERVICE_LABELS[s]).join("  ·  "), 18, 240)

    doc.setFont("helvetica", "bold")
    doc.text("Costs", 18, 253)
    doc.setFont("helvetica", "normal")
    doc.text(`Activities & park fees: ${money(stop.activityKES)}`, 18, 260)
    doc.text(`Transfer: ${money(stop.transferKES)}`, 18, 267)

    doc.setFillColor(...PURPLE)
    doc.rect(0, H - 10, W, 10, "F")
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(8)
    doc.text("INKENYA.COM", 18, H - 4)
  }

  doc.save(`inkenya-brochure-${i.days}d.pdf`)
}
