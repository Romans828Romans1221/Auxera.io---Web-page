const companies = [
  'Delta Hydro',
  'Rivermark',
  'BasinWorks',
  'Aquiveer',
  'Terraflow',
]

export function SocialProof() {
  return (
    <section id="social-proof" className="border-y border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p className="text-center text-sm font-medium uppercase tracking-wider text-muted-foreground">
          Trusted by regional engineering teams
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {companies.map((name) => (
            <span
              key={name}
              className="font-heading text-lg font-semibold tracking-tight text-primary/40"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
