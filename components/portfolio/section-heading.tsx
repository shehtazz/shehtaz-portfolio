type SectionHeadingProps = {
  id: string
  label: string
  title: string
}

export function SectionHeading({ id, label, title }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-primary">
        <span aria-hidden="true" className="h-px w-8 bg-primary" />
        {label}
      </p>
      <h2
        id={`${id}-title`}
        className="text-balance text-3xl font-bold tracking-tight md:text-5xl"
      >
        {title}
      </h2>
    </div>
  )
}
