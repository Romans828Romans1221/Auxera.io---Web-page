import { Upload, Cpu, FileCheck } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Upload,
    title: 'Import raw data',
    description:
      'Upload flood depth grids, velocity rasters, and exposure layers. Auxera.io reads standard hydraulic model outputs out of the box.',
  },
  {
    number: '02',
    icon: Cpu,
    title: 'Automated calculation',
    description:
      'The engine runs economic, danger, and societal risk models in parallel, applying your chosen standards and damage curves.',
  },
  {
    number: '03',
    icon: FileCheck,
    title: 'Automated risk reporting',
    description:
      'Export ready-to-review reports, maps, and tables — fully traceable back to inputs and assumptions for sign-off.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            How it works
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            From raw data to risk report in three steps
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="relative">
              <div className="flex items-center gap-4">
                <span className="font-heading text-4xl font-bold text-primary/15">
                  {step.number}
                </span>
                <span className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-5 font-heading text-lg font-semibold text-primary">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
