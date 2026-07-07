import { TrendingUp, ShieldAlert, Users } from 'lucide-react'

const features = [
  {
    icon: TrendingUp,
    title: 'Economic Risk',
    description:
      'Quantify expected annual damages across property, infrastructure, and agriculture using depth-damage curves applied automatically to your flood extents.',
  },
  {
    icon: ShieldAlert,
    title: 'Danger Assessment',
    description:
      'Model hazard-to-people from velocity and depth grids, classifying danger zones to defensible engineering thresholds without manual post-processing.',
  },
  {
    icon: Users,
    title: 'Societal Impact',
    description:
      'Estimate population exposure, vulnerable groups, and disruption to critical services so your reports reflect real community consequences.',
  },
]

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">
          One tool, three risk models
        </p>
        <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          Stop stitching together spreadsheets and scripts
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          Auxera.io replaces fragile, manual workflows with a single automated engine that produces
          consistent, auditable risk outputs.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent"
          >
            <div className="flex size-11 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
              <feature.icon className="size-5" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-heading text-lg font-semibold text-primary">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
