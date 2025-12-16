import Link from "next/link"
import { ChevronRight } from "lucide-react"

type Breadcrumb = {
  label: string
  href?: string
}

export function PageHero({
  title,
  subtitle,
  breadcrumbs,
  meta,
}: {
  title: string
  subtitle?: string
  breadcrumbs?: Breadcrumb[]
  meta?: string
}) {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            {breadcrumbs && breadcrumbs.length > 0 && (
              <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                {breadcrumbs.map((item, idx) => (
                  <div key={`${item.label}-${idx}`} className="flex items-center gap-2">
                    {item.href ? (
                      <Link href={item.href} className="hover:text-foreground">
                        {item.label}
                      </Link>
                    ) : (
                      <span className="font-medium text-foreground">{item.label}</span>
                    )}
                    {idx < breadcrumbs.length - 1 && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
                  </div>
                ))}
              </div>
            )}

            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground text-balance">{title}</h1>
            {subtitle && <p className="mt-3 text-sm md:text-base text-muted-foreground max-w-3xl">{subtitle}</p>}
          </div>

          {meta && (
            <div className="shrink-0 text-sm text-muted-foreground md:text-right">
              <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2">
                {meta}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
