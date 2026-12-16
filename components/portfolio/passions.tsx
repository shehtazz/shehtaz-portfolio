import { Gamepad2, Layers, Swords, UtensilsCrossed, Waves } from 'lucide-react'
import { SectionHeading } from './section-heading'

type Passion = {
  icon: typeof Swords
  title: string
  detail?: string
  href?: string
}

const passions: Passion[] = [
  {
    icon: Swords,
    title: 'Pokémon Champions',
    detail: 'Competitive ranked doubles',
  },
  {
    icon: UtensilsCrossed,
    title: 'Food',
    detail: '@might.eat.again on Instagram',
    href: 'https://www.instagram.com/might.eat.again',
  },
  { icon: Layers, title: 'Trading cards' },
  { icon: Gamepad2, title: 'Fortnite' },
  { icon: Waves, title: 'Swimming' },
]

export function Passions() {
  return (
    <section
      id="passions"
      aria-labelledby="passions-title"
      className="border-b border-border"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24">
        <SectionHeading id="passions" label="Passions" title="Outside of code" />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {passions.map(({ icon: Icon, title, detail, href }) => (
            <li
              key={title}
              className="flex flex-col gap-4 rounded-lg border border-border bg-card p-5"
            >
              <Icon aria-hidden="true" className="size-6 text-primary" />
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-bold tracking-tight">{title}</h3>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground underline decoration-primary/50 underline-offset-4 transition-colors hover:text-primary"
                  >
                    {detail}
                  </a>
                ) : (
                  detail && <p className="text-sm text-muted-foreground">{detail}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
