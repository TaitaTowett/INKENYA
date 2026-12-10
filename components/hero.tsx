import Image from "next/image"
import { Mail, Phone } from "lucide-react"
import { assetPath } from "@/lib/utils"

const PHONE_DISPLAY = "+254 739 478 556"
const PHONE_HREF = "tel:+254739478556"
const EMAIL = "plansafarikenya@gmail.com"

export function Hero() {
  return (
    <section id="top" className="relative flex h-svh min-h-[560px] items-center justify-center overflow-hidden">
      <Image
        src={assetPath("/images/hero-mara.png")}
        alt="Maasai Mara savannah at dusk"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/60" />

      <div
        aria-hidden="true"
        className="wildebeest-herd pointer-events-none absolute inset-x-0 bottom-[14%] h-16 opacity-70 mix-blend-multiply md:bottom-[18%] md:h-24"
        style={{ "--herd-image": `url("${assetPath("/images/wildebeest-herd.png")}")` } as React.CSSProperties}
      />
      <div
        aria-hidden="true"
        className="wildebeest-herd wildebeest-herd-far pointer-events-none absolute inset-x-0 bottom-[20%] h-8 opacity-40 mix-blend-multiply md:bottom-[25%] md:h-12"
        style={{ "--herd-image": `url("${assetPath("/images/wildebeest-herd.png")}")` } as React.CSSProperties}
      />

      <div className="relative z-10 flex w-full flex-col items-center px-6 text-center">
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">INKENYA</h1>
        <p className="mt-3 max-w-xs text-balance text-xs font-medium leading-relaxed tracking-[0.18em] text-white/90 sm:max-w-none md:text-base">
          PLAN YOUR KENYAN VISIT, CURATE THE BEST PLACES
        </p>
        <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row">
          <a
            href="#plan"
            className="flex-1 rounded-md bg-primary px-6 py-2.5 text-center text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Plan My Trip
          </a>
          <a
            href="#explore"
            className="flex-1 rounded-md bg-white/90 px-6 py-2.5 text-center text-sm font-medium text-foreground transition-colors hover:bg-white"
          >
            Explore Kenya
          </a>
        </div>
        <address className="mt-5 flex flex-col items-center gap-2 text-sm not-italic text-white/90 sm:flex-row sm:gap-6">
          <a href={PHONE_HREF} className="flex items-center gap-2 transition-colors hover:text-white">
            <Phone className="size-4" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
          <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 break-all transition-colors hover:text-white">
            <Mail className="size-4" aria-hidden="true" />
            {EMAIL}
          </a>
        </address>
      </div>
    </section>
  )
}
