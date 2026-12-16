import { ArrowDown, MapPin } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="bg-grid relative overflow-hidden border-b border-border"
    >
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center gap-10 px-6 py-20">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted-foreground animate-in fade-in slide-in-from-bottom-2 duration-700">
          <span className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5">
            <span
              aria-hidden="true"
              className="size-2 animate-pulse rounded-full bg-primary"
            />
            {'Open to 2027 roles'}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="size-3.5" />
            {'Northlake, Texas'}
          </span>
        </div>

        <div className="flex flex-col gap-6">
          <p className="font-mono text-sm text-primary animate-in fade-in slide-in-from-bottom-2 fill-mode-both delay-100 duration-700">
            {'> Shehtaz Mahboob'}
          </p>
          <h1
            id="hero-title"
            className="max-w-5xl text-balance text-5xl font-bold leading-none tracking-tighter sm:text-6xl md:text-8xl animate-in fade-in slide-in-from-bottom-4 fill-mode-both delay-200 duration-700"
          >
            {'I build '}
            <span className="text-primary">{'games'}</span>
            {', software, and AI-driven tools.'}
          </h1>
        </div>

        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground animate-in fade-in slide-in-from-bottom-2 fill-mode-both delay-300 duration-700">
          {
            'Dhaka-born Computer Science senior at the University of North Texas, graduating Spring 2027. I’m targeting AI/ML and software development roles for 2027 and working toward the AWS Certified AI Practitioner certification.'
          }
        </p>

        <div className="flex flex-wrap items-center gap-4 animate-in fade-in slide-in-from-bottom-2 fill-mode-both delay-500 duration-700">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-mono text-sm font-bold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-90"
          >
            {'View projects'}
            <ArrowDown aria-hidden="true" className="size-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-md border border-border px-6 py-3 font-mono text-sm uppercase tracking-widest text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {'Get in touch'}
          </a>
        </div>
      </div>
    </section>
  )
}
