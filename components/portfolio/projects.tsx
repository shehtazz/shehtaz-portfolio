import { SectionHeading } from './section-heading'

type Project = {
  title: string
  kind: string
  description: string
  tags: string[]
  badge?: string
  featured?: boolean
}

const projects: Project[] = [
  {
    title: 'Between Dimensions',
    kind: 'Capstone game',
    description:
      'An asymmetric co-op game where one player is in VR and the other plays on a monitor. I own the backend and research for the team.',
    tags: ['Unity', 'VR', 'Co-op', 'Backend', 'Research'],
    badge: 'A · CSCE 4901',
    featured: true,
  },
  {
    title: 'Something Moved',
    kind: '2D observation game',
    description:
      'A 2D observation game. I built the hint system, scoring and streak logic, and the feedback screens.',
    tags: ['C++', 'DirectX 12', 'Gameplay systems'],
    featured: true,
  },
  {
    title: 'QueCourt',
    kind: 'Database design',
    description:
      'A database design project with a nine-table relational schema and SQL verified in MariaDB.',
    tags: ['SQL', 'MariaDB', 'Relational schema'],
    badge: 'A · CSCE 4350',
  },
  {
    title: 'Fall 2026 Wrapped',
    kind: 'Recap page',
    description: 'A Spotify Wrapped–style recap page for my semester.',
    tags: ['Web', 'Data storytelling'],
  },
  {
    title: 'Brain Dump to Day Plan',
    kind: 'Productivity app',
    description:
      'Turns messy notes into a Top 3, a time-blocked schedule, and a checklist.',
    tags: ['Productivity', 'Planning'],
  },
]

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-b border-border"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24">
        <SectionHeading id="projects" label="Projects" title="Things I’ve built" />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {projects.map((project, index) => (
            <li
              key={project.title}
              className={project.featured ? 'lg:col-span-3' : 'lg:col-span-2'}
            >
              <article className="group flex h-full flex-col gap-6 rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/60">
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {`${String(index + 1).padStart(2, '0')} · ${project.kind}`}
                  </p>
                  {project.badge && (
                    <span className="shrink-0 rounded-sm bg-primary px-2 py-1 font-mono text-xs font-bold text-primary-foreground">
                      {project.badge}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-3">
                  <h3 className="text-balance text-2xl font-bold tracking-tight transition-colors group-hover:text-primary">
                    {project.title}
                  </h3>
                  <p className="text-pretty leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </div>
                <ul aria-label="Technologies" className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-sm border border-border bg-secondary px-2 py-1 font-mono text-xs text-secondary-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
