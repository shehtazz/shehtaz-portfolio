import { SiteNav } from '@/components/portfolio/site-nav'
import { Hero } from '@/components/portfolio/hero'
import { Projects } from '@/components/portfolio/projects'
import { Experience } from '@/components/portfolio/experience'
import { Skills } from '@/components/portfolio/skills'
import { Passions } from '@/components/portfolio/passions'
import { Contact } from '@/components/portfolio/contact'

export default function Page() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Passions />
        <Contact />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{'© 2026 Shehtaz Mahboob'}</p>
          <p>{'Northlake, Texas'}</p>
        </div>
      </footer>
    </>
  )
}
