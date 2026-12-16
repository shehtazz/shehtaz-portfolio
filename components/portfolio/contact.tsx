import { Code2 as Github, Download, Mail } from 'lucide-react'

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-grid">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-24 md:py-32">
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-primary">
          <span aria-hidden="true" className="h-px w-8 bg-primary" />
          {'Contact'}
        </p>
        <h2
          id="contact-title"
          className="max-w-4xl text-balance text-4xl font-bold leading-none tracking-tighter md:text-7xl"
        >
          {'Let’s build something. '}
          <span className="text-primary">{'Press start.'}</span>
        </h2>
        <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          {
            'I’m looking for AI/ML and software development roles for 2027. My inbox is open.'
          }
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          <a
            href="mailto:shehtaz29@icloud.com"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-4 font-mono text-sm font-bold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Mail aria-hidden="true" className="size-4" />
            {'Email me'}
          </a>
          <a
            href="https://github.com/shehtazz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-6 py-4 font-mono text-sm uppercase tracking-widest text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Github aria-hidden="true" className="size-4" />
            {'github.com/shehtazz'}
          </a>
          <a
            href="/Shehtaz-Mahboob-Resume.pdf"
            download
            className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-6 py-4 font-mono text-sm uppercase tracking-widest text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Download aria-hidden="true" className="size-4" />
            {'Download resume'}
          </a>
        </div>
      </div>
    </section>
  )
}
