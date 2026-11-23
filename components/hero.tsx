import Image from "next/image"

export function Hero() {
  return (
    <section id="top" className="relative flex h-svh min-h-[560px] items-end justify-center overflow-hidden">
      <Image
        src="/images/hero-mara.png"
        alt="Maasai Mara savannah at dusk"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      <div className="relative z-10 flex flex-col items-center px-6 pb-20 text-center">
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">INKENYA</h1>
        <p className="mt-3 text-pretty text-sm font-medium tracking-[0.2em] text-white/90 md:text-base">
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
      </div>
    </section>
  )
}
