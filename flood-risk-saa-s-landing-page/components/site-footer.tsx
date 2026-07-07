export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2 text-primary">
          <img
            src="/auxera-logo.png"
            alt="Auxera.io logo"
            className="size-8 rounded-full"
          />
          <span className="font-heading text-base font-bold tracking-tight">Auxera.io</span>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Auxera.io. Automated flood risk intelligence.
        </p>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <a href="#" className="transition-colors hover:text-accent">
            Privacy
          </a>
          <a href="#" className="transition-colors hover:text-accent">
            Terms
          </a>
          <a href="#" className="transition-colors hover:text-accent">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}
