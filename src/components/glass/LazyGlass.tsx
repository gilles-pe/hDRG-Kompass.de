import { lazy, Suspense } from 'react'

// The Liquid Glass engine is about 80 KB gzip. Header and Layout are on every page,
// so their glass loads after the first paint instead of in the main bundle.

const GlassBadge = lazy(() =>
  import('../liquid-glass/glass-badge').then((module) => ({ default: module.GlassBadge })),
)
const GlassToaster = lazy(() =>
  import('../liquid-glass/glass-toast').then((module) => ({ default: module.GlassToaster })),
)

type NavBadgeProps = {
  children: string
}

/** A one-word glass badge in the navigation. Plain pill until the glass has loaded. */
export function NavBadge({ children }: NavBadgeProps) {
  return (
    <Suspense fallback={<span className="nav-badge-fallback">{children}</span>}>
      <GlassBadge className="nav-badge bg-teal-700 text-white" tint={0.96}>{children}</GlassBadge>
    </Suspense>
  )
}

/** The toast stack for calculator hints, bottom right, in German. */
export function SiteToaster() {
  return (
    <Suspense fallback={null}>
      <GlassToaster
        className="lg"
        side="bottom"
        align="end"
        gather={false}
        aria-label="Hinweise"
        labels={{ less: 'Weniger', clear: 'Alle schließen' }}
      />
    </Suspense>
  )
}
