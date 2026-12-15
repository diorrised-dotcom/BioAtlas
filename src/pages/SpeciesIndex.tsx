import { ChevronDown, Search } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CategorySwatch } from '../components/ui/CategoryIcon'
import { PageHeader } from '../components/ui/PageHeader'
import { Photo } from '../components/ui/Photo'
import { CATEGORIES, CATEGORY_BY_ID, HABITATS, HABITAT_LABEL } from '../data/categories'
import { SPECIES_PHOTOS } from '../data/photos'
import { SPECIES } from '../data/species'
import type { CategoryId, HabitatId } from '../types'

export function SpeciesIndex() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const cat = (params.get('cat') ?? '') as CategoryId | ''
  const habitat = (params.get('habitat') ?? '') as HabitatId | ''

  const set = (k: string, v: string) => {
    const p = new URLSearchParams(params)
    if (v) p.set(k, v)
    else p.delete(k)
    setParams(p, { replace: true })
  }

  const list = useMemo(() => {
    const n = q.trim().toLowerCase()
    return SPECIES.filter(
      (s) =>
        (!cat || s.category === cat) &&
        (!habitat || s.habitats.includes(habitat)) &&
        (!n || [s.commonName, s.scientificName, s.commonNameDe].some((x) => x.toLowerCase().includes(n))),
    )
  }, [q, cat, habitat])

  return (
    <>
      <PageHeader
        title="Species explorer"
        lede={`${SPECIES.length} species found in north-west Germany, from moorland sundew to the returning otter. Common, Latin and German names all search.`}
      />

      <div className="wrap pb-4xl">
        <div className="sticky top-[var(--nav-height)] z-[var(--z-sticky)] grid gap-md py-md md:grid-cols-[minmax(0,1fr)_auto_minmax(0,14rem)] md:items-center" style={{ background: 'var(--color-paper)', borderBottom: '1px solid var(--color-rule)' }}>
          <label className="relative block">
            <span className="sr-only">Search species</span>
            <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-md top-1/2 -translate-y-1/2 text-[var(--color-muted)]" />
            <input type="search" className="field pl-[44px]" placeholder="Robin, Erithacus, Rotkehlchen" value={q} onChange={(e) => set('q', e.target.value)} />
          </label>
          <div className="flex flex-wrap gap-xs" role="group" aria-label="Filter by category">
            <button type="button" className="chip" aria-pressed={!cat} onClick={() => set('cat', '')}>All</button>
            {CATEGORIES.map((c) => (
              <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => set('cat', cat === c.id ? '' : c.id)}>
                <CategorySwatch category={c.id} size={18} /> {c.label}
              </button>
            ))}
          </div>
          <label className="relative grid">
            <span className="sr-only">Habitat</span>
            <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute right-md top-1/2 -translate-y-1/2 text-[var(--color-muted)]" />
            <select className="field" value={habitat} onChange={(e) => set('habitat', e.target.value)}>
              <option value="">Any habitat</option>
              {HABITATS.map((h) => <option key={h.id} value={h.id}>{h.label}</option>)}
            </select>
          </label>
        </div>

        <p className="label py-lg" role="status" aria-live="polite">{list.length} of {SPECIES.length} species</p>

        {list.length === 0 ? (
          <div className="grid justify-items-start gap-md py-2xl">
            <p className="text-ink" style={{ fontSize: 'var(--text-xl)' }}>No species match that search.</p>
            <p className="muted">The reference list is short in the prototype. You can still record any species by name.</p>
            <div className="flex flex-wrap gap-sm">
              <button type="button" className="btn btn-quiet" onClick={() => setParams(new URLSearchParams(), { replace: true })}>Show all species</button>
              <Link to="/contribute" className="btn btn-secondary">Contribute an observation</Link>
            </div>
          </div>
        ) : (
          <ul className="m-0 grid list-none gap-x-[var(--gap-columns)] gap-y-2xl p-0 sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(3,minmax(0,1fr))] xl:grid-cols-[repeat(4,minmax(0,1fr))]">
            {list.map((s) => (
              <li key={s.slug}>
                <Link to={`/species/${s.slug}`} className="card-link grid gap-md">
                  <Photo photo={SPECIES_PHOTOS[s.slug]} alt={s.commonName} ratio="4 / 3" />
                  <div className="grid gap-2xs">
                    <h2 className="card-title" style={{ fontSize: 'var(--text-title)' }}>{s.commonName}</h2>
                    <span className="latin"><i>{s.scientificName}</i></span>
                    <span className="mt-xs inline-flex items-center gap-xs text-sm text-ink">
                      <CategorySwatch category={s.category} size={18} /> {CATEGORY_BY_ID[s.category].label}
                    </span>
                    <span className="label">{s.habitats.map((h) => HABITAT_LABEL[h]).join(', ')}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <p className="credit pt-2xl">Species photographs from Wikimedia Commons; each photographer is credited on the species page.</p>
      </div>
    </>
  )
}
