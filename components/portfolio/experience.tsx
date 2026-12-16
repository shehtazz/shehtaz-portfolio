import { SectionHeading } from './section-heading'

const roles = [
  {
    title: 'Digital Financial Services Intern',
    org: 'City Bank PLC',
    location: 'Dhaka, Bangladesh',
    points: ['Requirements', 'UAT', 'Data analytics', 'Web scraping'],
  },
  {
    title: 'Proctoring Assistant',
    org: 'University of North Texas',
    location: 'Sage Hall',
    points: [],
  },
  {
    title: 'Marketing Team Lead',
    org: 'Drishti student charity',
    location: 'Student organization',
    points: ['Led a team of 10', 'Raised about $6,000'],
  },
]

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-b border-border"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 lg:grid-cols-3">
        <SectionHeading id="experience" label="Experience" title="Where I’ve worked" />
        <ol className="flex flex-col lg:col-span-2">
          {roles.map((role) => (
            <li
              key={role.title}
              className="flex flex-col gap-3 border-t border-border py-8 first:border-t-0 first:pt-0 lg:first:pt-2"
            >
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold tracking-tight md:text-2xl">
                  {role.title}
                </h3>
                <p className="text-primary">{role.org}</p>
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {role.location}
                </p>
              </div>
              {role.points.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {role.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-sm border border-border px-2 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
