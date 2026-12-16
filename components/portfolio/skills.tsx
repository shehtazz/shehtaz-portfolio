import { SectionHeading } from './section-heading'

const skillGroups = [
  { label: 'Languages', items: ['C++', 'C', 'Python', 'SQL', 'JavaScript', 'C#'] },
  { label: 'Engines & graphics', items: ['Unity', 'DirectX 12'] },
  { label: 'Tools & libraries', items: ['Visual Studio', 'GitHub', 'pandas'] },
]

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-b border-border"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24">
        <SectionHeading id="skills" label="Skills" title="My toolkit" />
        <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.label} className="flex flex-col gap-6 bg-background p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {group.label}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-card px-3 py-2 text-lg font-bold tracking-tight"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
