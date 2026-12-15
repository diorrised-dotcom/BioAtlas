import { Search, X } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ObservationMap } from '../components/map/ObservationMap'
import { CategorySwatch } from '../components/ui/CategoryIcon'
import { CATEGORIES } from '../data/categories'
import { SPECIES_BY_SLUG } from '../data/species'
import { useObservations } from '../hooks/useObservations'
import { useI18n } from '../i18n/I18nProvider'
import { formatShortDate } from '../lib/format'
import type { CategoryId, Observation } from '../types'

function matches(o: Observation, q: string) {
  if (!q) return true
  const sp = o.speciesSlug ? SPECIES_BY_SLUG[o.speciesSlug] : undefined
  const hay = [o.speciesName, sp?.scientificName, sp?.commonNameDe, o.place, o.observer, o.notes].join(' ').toLowerCase()
  return q
    .toLowerCase()
    .split(/\s+/)
    .every((w) => hay.includes(w))
}

export function MapPage() {
  const { t } = useI18n()
  const { all, local } = useObservations()
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const catParam = params.get('cat') ?? ''
  const cats = useMemo(() => catParam.split(',').filter(Boolean) as CategoryId[], [catParam])
  const mine = params.get('mine') === '1'
  const [selected, setSelected] = useState<string | null>(params.get('obs'))
  const mapRef = useRef<HTMLDivElement>(null)
  const pick = (id: string) => {
    setSelected(id)
    if (window.matchMedia('(max-width: 63.99rem)').matches) mapRef.current?.scrollIntoView({ block: 'start' })
  }

  const update = (next: Record<string, string | null>) => {
    const p = new URLSearchParams(params)
    for (const [k, v] of Object.entries(next)) {
      if (v) p.set(k, v)
      else p.delete(k)
    }
    setParams(p, { replace: true })
  }

  const textMatched = useMemo(() => all.filter((o) => matches(o, q) && (!mine || o.source === 'local')), [all, q, mine])
  const results = useMemo(
    () => textMatched.filter((o) => cats.length === 0 || cats.includes(o.category)).sort((a, b) => b.date.localeCompare(a.date)),
    [textMatched, cats],
  )
  const countFor = (c: CategoryId) => textMatched.filter((o) => o.category === c).length
  const toggleCat = (c: CategoryId) => {
    const next = cats.includes(c) ? cats.filter((x) => x !== c) : [...cats, c]
    update({ cat: next.join(',') || null })
  }
  const clear = () => setParams(new URLSearchParams(), { replace: true })
  const filtered = q || cats.length > 0 || mine

  return (
    <div className="grid lg:h-[calc(100dvh-var(--nav-height))] lg:grid-cols-[400px_minmax(0,1fr)]">
      <aside className="flex min-h-0 flex-col border-r max-lg:contents" style={{ borderColor: 'var(--color-rule)' }} aria-label="Search and filters">
        <div className="grid gap-md p-lg max-lg:order-1" style={{ borderBottom: '1px solid var(--color-rule)' }}>
          <div className="flex items-baseline justify-between gap-sm">
            <h1 style={{ fontSize: 'var(--text-3xl)' }}>Biodiversity map</h1>
            <span className="tag tag-sample">{t('sample.badge')}</span>
          </div>
          <label className="relative block">
            <span className="sr-only">Search species, places or observers</span>
            <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-md top-1/2 -translate-y-1/2 text-[var(--color-muted)]" />
            <input
              type="search"
              className="field pl-[44px]"
              placeholder="Search species, places, observers"
              value={q}
              onChange={(e) => update({ q: e.target.value || null })}
            />
          </label>
          <div className="flex flex-wrap gap-xs" role="group" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button key={c.id} type="button" className="chip" aria-pressed={cats.includes(c.id)} onClick={() => toggleCat(c.id)}>
                <CategorySwatch category={c.id} size={18} />
                {c.label}
                <span className="num opacity-70">{countFor(c.id)}</span>
              </button>
            ))}
            {local.length > 0 && (
              <button type="button" className="chip" aria-pressed={mine} onClick={() => update({ mine: mine ? null : '1' })}>
                Only mine <span className="num opacity-70">{local.length}</span>
              </button>
            )}
          </div>
          <div className="flex min-h-[28px] items-center justify-between gap-sm">
            <p className="label m-0" role="status" aria-live="polite">
              Showing {results.length} of {all.length} observations
            </p>
            {filtered && (
              <button type="button" className="link inline-flex items-center gap-2xs text-sm font-bold" onClick={clear} style={{ background: 'none', border: 0, cursor: 'pointer' }}>
                <X size={14} aria-hidden="true" /> Clear filters
              </button>
            )}
          </div>
        </div>

        <ol className="m-0 min-h-0 flex-1 list-none overflow-y-auto p-0 max-lg:order-3" aria-label="Observations">
          {results.length === 0 && (
            <li className="grid gap-md p-lg">
              <p className="m-0 text-ink">No observations match these filters.</p>
              <p className="m-0 muted">Try a broader search, or add the first record yourself.</p>
              <div className="flex flex-wrap gap-sm">
                <button type="button" className="btn btn-quiet btn-sm" onClick={clear}>Clear filters</button>
                <Link to="/contribute" className="btn btn-secondary btn-sm">Contribute</Link>
              </div>
            </li>
          )}
          {results.map((o) => (
            <li key={o.id}>
              <button
                type="button"
                onClick={() => pick(o.id)}
                aria-current={selected === o.id ? 'true' : undefined}
                className="grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-md px-lg py-sm text-left outline-offset-[-2px]"
                style={{
                  borderBottom: '1px solid var(--color-rule)',
                  background: selected === o.id ? 'var(--color-paper-3)' : 'transparent',
                  color: 'inherit',
                  borderLeft: 0, borderRight: 0, borderTop: 0,
                }}
              >
                {o.source === 'local' ? (
                  <span aria-hidden="true" className="grid size-[22px] place-items-center" style={{ border: '2px dashed var(--color-ink)', borderRadius: 4 }} />
                ) : (
                  <CategorySwatch category={o.category} />
                )}
                <span className="grid min-w-0">
                  <span className="truncate font-medium text-ink">{o.speciesName}</span>
                  <span className="label truncate">
                    {o.place}
                    {o.source === 'local' && ', your record'}
                  </span>
                </span>
                <time className="label num" dateTime={o.date}>{formatShortDate(o.date)}</time>
              </button>
            </li>
          ))}
        </ol>
      </aside>

      <div ref={mapRef} className="relative min-h-[60svh] scroll-mt-[var(--nav-height)] max-lg:order-2 lg:min-h-0">
        <ObservationMap
          observations={results}
          selectedId={selected}
          onSelect={setSelected}
          label="Map of observations"
          className="absolute inset-0"
        />
        <div
          className="pointer-events-none absolute bottom-[28px] left-md z-[500] grid gap-xs p-md max-sm:left-xs max-sm:right-xs max-sm:p-sm"
          style={{ background: 'color-mix(in oklab, var(--color-paper) 92%, transparent)', border: '1px solid var(--color-rule)' }}
        >
          <p className="label m-0 text-ink max-sm:hidden">Legend</p>
          <ul className="m-0 grid list-none gap-2xs p-0 text-sm text-ink max-sm:flex max-sm:flex-wrap max-sm:gap-x-md">
            {CATEGORIES.map((c) => (
              <li key={c.id} className="flex items-center gap-xs"><CategorySwatch category={c.id} size={18} /> {c.label}</li>
            ))}
            <li className="flex items-center gap-xs">
              <span aria-hidden="true" className="inline-block size-[18px]" style={{ border: '2px dashed var(--color-ink)', borderRadius: 4 }} /> Your observation
            </li>
          </ul>
          <p className="credit m-0 max-w-[26ch] max-sm:hidden">Coloured markers are invented sample records.</p>
        </div>
      </div>
    </div>
  )
}
