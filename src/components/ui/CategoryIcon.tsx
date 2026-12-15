import { Bird, Bug, Leaf, PawPrint, type LucideProps } from 'lucide-react'
import type { CategoryId } from '../../types'

const ICONS = { birds: Bird, insects: Bug, plants: Leaf, wildlife: PawPrint } as const

export function CategoryIcon({ category, ...props }: { category: CategoryId } & LucideProps) {
  const Icon = ICONS[category]
  return <Icon aria-hidden="true" strokeWidth={1.75} {...props} />
}

/** A small filled disc in the category colour with its icon, used in legends and lists. */
export function CategorySwatch({ category, size = 22 }: { category: CategoryId; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="inline-grid shrink-0 place-items-center rounded-full"
      style={{ width: size, height: size, background: `var(--color-cat-${category})`, color: 'var(--color-accent-ink)' }}
    >
      <CategoryIcon category={category} size={Math.round(size * 0.6)} />
    </span>
  )
}
