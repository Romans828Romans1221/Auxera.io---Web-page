import Image from 'next/image'
import { Play, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pb-8 pt-16 text-center sm:px-6 sm:pt-24">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-primary/70">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          Built for flood management engineers
        </div>

        <h1 className="mx-auto mt-6 max-w-4xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-primary sm:text-6xl">
          Automated flood risk calculation, engineered for precision
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Auxera.io turns raw hydraulic and terrain data into economic, danger, and societal risk
          scores automatically. Spend less time on manual spreadsheets and more time defending your
          engineering decisions.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 sm:w-auto"
          >
            Get Started
            <ArrowRight className="size-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full border-primary/30 bg-transparent text-primary hover:border-primary hover:bg-secondary sm:w-auto"
          >
            <Play className="size-4" />
            Watch Demo
          </Button>
        </div>

        <div className="relative mx-auto mt-14 max-w-4xl">
          <div className="absolute inset-x-8 -bottom-4 h-16 rounded-full bg-primary/5 blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <Image
              src="/topographic-hero.png"
              alt="Geometric topographical contour map showing flood basin elevation data with risk markers"
              width={1200}
              height={720}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
