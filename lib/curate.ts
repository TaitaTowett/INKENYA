import { PLACES, staysFor, type Interest, type Place, type Stay } from "./data"

export type PlanInput = {
  budgetKES: number
  days: number
  travellers: number
  scope: "nairobi" | "kenya"
  interests: Interest[]
  seed: number
}

export type PlanStop = {
  place: Place
  stay: Stay
  nights: number
  dayStart: number
  lodgingKES: number
  activityKES: number
  transferKES: number
}

export type Plan = {
  input: PlanInput
  stops: PlanStop[]
  foodKES: number
  totalKES: number
  leftoverKES: number
  overBudget: boolean
}

const FOOD_PER_PERSON_DAY = 3500

function rng(seed: number) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function scorePlace(p: Place, interests: Interest[], rand: () => number) {
  const match = p.interests.filter((i) => interests.includes(i)).length
  return match * 3 + p.safety * 1.2 + p.services.length * 0.5 + (p.indigenous ? 0.5 : 0) + rand() * 2.5
}

function build(stopsPlaces: Place[], input: PlanInput, rand: () => number): Plan {
  const { days, travellers, budgetKES } = input
  const rooms = Math.ceil(travellers / 2)
  const foodKES = FOOD_PER_PERSON_DAY * days * travellers

  const base = Math.floor(days / stopsPlaces.length)
  let extra = days % stopsPlaces.length
  const nightsArr = stopsPlaces.map(() => {
    const n = base + (extra > 0 ? 1 : 0)
    extra--
    return Math.max(1, n)
  })

  const fixedKES =
    foodKES + stopsPlaces.reduce((sum, p) => sum + (p.feeKES + p.transferKES) * travellers, 0)
  const lodgingBudget = Math.max(0, budgetKES - fixedKES)
  const nightlyCap = lodgingBudget / Math.max(1, days) / rooms

  let dayStart = 1
  const stops: PlanStop[] = stopsPlaces.map((place, i) => {
    const options = staysFor(place.id).sort((a, b) => b.nightlyKES - a.nightlyKES)
    const affordable = options.filter((s) => s.nightlyKES <= nightlyCap)
    let stay: Stay
    if (affordable.length === 0) stay = options[options.length - 1]
    else stay = affordable[Math.min(affordable.length - 1, Math.floor(rand() * Math.min(2, affordable.length)))]
    const nights = nightsArr[i]
    const stop: PlanStop = {
      place,
      stay,
      nights,
      dayStart,
      lodgingKES: stay.nightlyKES * nights * rooms,
      activityKES: place.feeKES * travellers,
      transferKES: place.transferKES * travellers,
    }
    dayStart += nights
    return stop
  })

  const totalKES = foodKES + stops.reduce((s, x) => s + x.lodgingKES + x.activityKES + x.transferKES, 0)
  return {
    input,
    stops,
    foodKES,
    totalKES,
    leftoverKES: budgetKES - totalKES,
    overBudget: totalKES > budgetKES,
  }
}

export function curate(input: PlanInput): Plan {
  const rand = rng(input.seed)
  const interests = input.interests.length ? input.interests : (["wildlife", "nature", "culture"] as Interest[])

  let pool = PLACES.filter((p) => (input.scope === "nairobi" ? p.nairobi : true))
  if (!interests.includes("health")) pool = pool.filter((p) => !p.interests.every((i) => i === "health"))

  const ranked = pool
    .map((p) => ({ p, s: scorePlace(p, interests, rand) }))
    .sort((a, b) => b.s - a.s)
    .map((x) => x.p)

  if (interests.includes("health")) {
    const tenwek = ranked.find((p) => p.id === "tenwek")
    if (tenwek) ranked.splice(ranked.indexOf(tenwek), 1), ranked.unshift(tenwek)
  }

  const maxStops =
    input.scope === "nairobi"
      ? Math.min(input.days, 5, ranked.length)
      : Math.max(1, Math.min(6, Math.round(input.days / 2.5), ranked.length))

  let chosen = ranked.slice(0, maxStops)
  let plan = build(chosen, input, rand)

  while (plan.overBudget && chosen.length > 1) {
    const priciest = [...chosen].sort((a, b) => b.feeKES + b.transferKES - (a.feeKES + a.transferKES))[0]
    chosen = chosen.filter((p) => p !== priciest)
    plan = build(chosen, input, rng(input.seed))
  }
  return plan
}
