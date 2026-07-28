type PageHeaderProps = {
  eyebrow: string
  title: string
  description: string
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="bg-surface border-b border-line mb-8">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-orange-600">{eyebrow}</p>
        <h1 className="mt-3 max-w-4xl text-3xl font-black leading-tight text-ink md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted">{description}</p>
      </div>
    </section>
  )
}
