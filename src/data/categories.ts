import type { CategoryId, HabitatId } from '../types'

export interface CategoryMeta {
  id: CategoryId
  label: string
  /** Plural noun used in running text. */
  noun: string
  description: string
  /** CSS custom property that carries the category colour. */
  colorVar: string
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'birds', label: 'Birds', noun: 'birds', description: 'Resident, breeding and migrating birds.', colorVar: '--color-cat-birds' },
  { id: 'insects', label: 'Insects', noun: 'insects', description: 'Pollinators, beetles, dragonflies and butterflies.', colorVar: '--color-cat-insects' },
  { id: 'plants', label: 'Plants', noun: 'plants', description: 'Wildflowers, moorland plants and trees.', colorVar: '--color-cat-plants' },
  { id: 'wildlife', label: 'Wildlife', noun: 'mammals, amphibians and reptiles', description: 'Mammals, amphibians and reptiles.', colorVar: '--color-cat-wildlife' },
]

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<CategoryId, CategoryMeta>

export const HABITATS: { id: HabitatId; label: string }[] = [
  { id: 'woodland', label: 'Woodland' },
  { id: 'wetland', label: 'Wetland and moor' },
  { id: 'grassland', label: 'Meadow and heath' },
  { id: 'gardens', label: 'Gardens and parks' },
  { id: 'water', label: 'Rivers and lakes' },
]

export const HABITAT_LABEL = Object.fromEntries(HABITATS.map((h) => [h.id, h.label])) as Record<HabitatId, string>

export const IUCN_LABEL = {
  LC: 'Least concern',
  NT: 'Near threatened',
  VU: 'Vulnerable',
  EN: 'Endangered',
  CR: 'Critically endangered',
} as const

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
