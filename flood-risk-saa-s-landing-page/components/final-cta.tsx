'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function FinalCta() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="overflow-hidden rounded-2xl bg-primary px-6 py-14 text-center sm:px-12 sm:py-20">
        <h2 className="mx-auto max-w-2xl text-balance font-heading text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
          Bring automated risk intelligence to your next flood study
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-primary-foreground/70">
          Join the waitlist and we&apos;ll send you an onboarding guide plus early access details.
        </p>

        {submitted ? (
          <p className="mx-auto mt-8 max-w-md rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-sm font-medium text-accent">
            Thanks — you&apos;re on the list. We&apos;ll be in touch soon.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="cta-email" className="sr-only">
              Work email
            </label>
            <input
              id="cta-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@engineering.gov"
              className="h-11 w-full rounded-md border border-primary-foreground/20 bg-primary-foreground/10 px-4 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
            />
            <Button
              type="submit"
              className="h-11 shrink-0 bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Request access
            </Button>
          </form>
        )}
      </div>
    </section>
  )
}
