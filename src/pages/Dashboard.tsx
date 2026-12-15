import { useEffect, useMemo, useState } from 'react'
import { MapContainer, Rectangle, TileLayer, Tooltip } from 'react-leaflet'
import { BarList } from '../components/charts/BarList'
import { LineChart } from '../components/charts/LineChart'
import { StackedBar } from '../components/charts/StackedBar'
import { OSM_ATTRIBUTION, OSM_TILES } from '../components/map/ObservationMap'
import { CategorySwatch } from '../components/ui/CategoryIcon'
import { PageHeader } from '../components/ui/PageHeader'
import { CATEGORIES } from '../data/categories'
import { OLDENBURG_CENTER } from '../data/observations'
import { useObservations } from '../hooks/useObservations'
import { formatNumber } from '../lib/format'
import { countBy, gridCells, monthlyCounts, regionOf, summarise } from '../lib/stats'
import { STUDY_AREA_WKT, occurrenceCountWhere } from '../services/gbif'

export function Dashboard() {
  const { all, local } = useObservations()
  const [includeMine, setIncludeMine] = useState(true)
  const data = includeMine ? all : all.filter((o) => o.source === 'sample')
  const s = summarise(data)

  const endMonth = useMemo(() => data.reduce((m, o) => (o.date.slice(0, 7) > m ? o.date.slice(0, 7) : m), '0000-00'), [data])
  const months = useMemo(() => monthlyCounts(data, endMonth), [data, endMonth])
  const peak = months.reduce((a, m) => (m.count > a.count ? m : a), months[0])
  const cats = CATEGORIES.map((c) => ({ key: c.id, label: c.label, value: data.filter((o) => o.category === c.id).length, color: `var(${c.colorVar})` }))
  const regions = countBy(data, regionOf)
  const sites = countBy(data, (o) => o.place).slice(0, 6)
  const topContributors = countBy(data, (o) => o.observer).slice(0, 6)
  const cells = useMemo(() => gridCells(data, 2), [data])
  const maxCell = Math.max(1, ...cells.map((c) => c.count))

  return (
    <>
      <PageHeader
        title="Biodiversity impact"
        lede="What the atlas has recorded so far, and how it compares with published open data for the same area."
        aside={
          local.length > 0 ? (
            <label className="chip">
              <input type="checkbox" className="size-4 accent-[var(--color-accent)]" checked={includeMine} onChange={(e) => setIncludeMine(e.target.checked)} />
              Include my {local.length} {local.length === 1 ? 'record' : 'records'}
            </label>
          ) : undefined
        }
      />

      {/* Sample statistics */}
      <section className="band-2 section-s" aria-labelledby="sample-title">
        <div className="wrap grid gap-xl">
          <div className="grid gap-md lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <h2 id="sample-title">The sample atlas in numbers</h2>
            <p className="muted">
              <span className="tag tag-sample mb-sm">Sample statistics</span>
              <br />
              Computed live from the invented demonstration records{local.length > 0 && includeMine ? ' and the records saved in this browser' : ''}. Useful for showing how the platform reports; not evidence about real populations.
            </p>
          </div>
          <dl className="index-head m-0 grid grid-cols-2 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
            <Stat value={s.observations} label="total observations" big accent />
            <Stat value={s.species} label="species documented" divider />
            <Stat value={s.contributors} label="community contributors" divider />
            <Stat value={s.regions} label={`regions mapped, ${s.sites} sites`} divider />
          </dl>
        </div>
      </section>

      {/* Trends */}
      <section className="section-s" aria-labelledby="trend-title">
        <div className="wrap grid gap-2xl lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
          <div className="grid content-start gap-lg">
            <div className="flex flex-wrap items-end justify-between gap-md">
              <h2 id="trend-title">Observation trends</h2>
              <span className="tag tag-sample">Sample data</span>
            </div>
            <p className="muted m-0">Records per month, last twelve months. Busiest month: {peak.label} with {peak.count}.</p>
            <LineChart
              data={months.map((m) => ({ label: m.label, value: m.count }))}
              title="Observations per month"
              summary={months.map((m) => `${m.label}: ${m.count}`).join(', ')}
            />
          </div>
          <div className="grid content-start gap-md">
            <h3>By category</h3>
            <ul className="m-0 grid list-none p-0">
              {CATEGORIES.map((c) => {
                const series = months.map((m) => ({ label: m.label, value: m.byCategory[c.id] }))
                const total = series.reduce((a, b) => a + b.value, 0)
                return (
                  <li key={c.id} className="rule-bottom grid grid-cols-[minmax(0,7rem)_minmax(0,1fr)_auto] items-center gap-md py-sm">
                    <span className="inline-flex items-center gap-xs text-sm font-medium text-ink"><CategorySwatch category={c.id} size={18} /> {c.label}</span>
                    <LineChart data={series} compact height={36} title={`${c.label} per month`} summary={series.map((d) => `${d.label} ${d.value}`).join(', ')} stroke={`var(${c.colorVar})`} />
                    <span className="num text-ink">{total}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Category + species */}
      <section className="section-s band-2" aria-labelledby="mix-title">
        <div className="wrap grid gap-2xl lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="grid content-start gap-lg">
            <h2 id="mix-title">Species category breakdown</h2>
            <StackedBar parts={cats} title="Observations by category" />
          </div>
          <div className="grid content-start gap-lg">
            <h2>Most active contributors</h2>
            <BarList rows={topContributors.map(([label, value]) => ({ label, value }))} title="Records per contributor" />
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section className="section-s" aria-labelledby="cover-title">
        <div className="wrap grid gap-xl">
          <div className="grid gap-md lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <h2 id="cover-title">Geographic coverage</h2>
            <p className="muted">Each square is 2 by 2 km. Darker squares hold more records; empty land is not yet surveyed, not empty of life.</p>
          </div>
          <div className="grid gap-2xl lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
            <div className="h-[480px]" role="region" aria-label="Coverage grid map">
              <MapContainer center={OLDENBURG_CENTER} zoom={10} scrollWheelZoom={false} className="h-full w-full">
                <TileLayer url={OSM_TILES} attribution={OSM_ATTRIBUTION} />
                {cells.map((c) => (
                  <Rectangle
                    key={`${c.south}:${c.west}`}
                    bounds={[[c.south, c.west], [c.north, c.east]]}
                    pathOptions={{ className: 'coverage-cell', weight: 1, fillOpacity: 0.25 + 0.6 * (c.count / maxCell) }}
                  >
                    <Tooltip>{c.count} records, {c.species.size} species</Tooltip>
                  </Rectangle>
                ))}
              </MapContainer>
            </div>
            <div className="grid content-start gap-xl">
              <div className="grid gap-sm">
                <h3>Regions</h3>
                <BarList rows={regions.map(([label, value]) => ({ label, value }))} title="Records by region" />
              </div>
              <div className="grid gap-sm">
                <h3>Busiest sites</h3>
                <BarList rows={sites.map(([label, value]) => ({ label, value }))} title="Records by site" highlightFirst={false} />
              </div>
              <p className="label m-0">{cells.length} grid squares hold at least one record.</p>
            </div>
          </div>
        </div>
      </section>

      <GbifPanel />
    </>
  )
}

function Stat({ value, label, big = false, accent = false, divider = false }: { value: number; label: string; big?: boolean; accent?: boolean; divider?: boolean }) {
  return (
    <div className={`grid content-end gap-xs py-lg pr-lg ${divider ? 'lg:border-l lg:pl-lg' : ''}`} style={{ borderColor: 'var(--color-rule)' }}>
      <dt className="label order-2">{label}</dt>
      <dd className="figure m-0" style={{ fontSize: big ? 'var(--text-display)' : 'var(--text-display-s)', color: accent ? 'var(--color-accent)' : undefined }}>
        {formatNumber(value)}
      </dd>
    </div>
  )
}

type Counts = { area: number; areaRecent: number; state: number }

function GbifPanel() {
  const [state, setState] = useState<{ status: 'loading' } | { status: 'error' } | { status: 'ready'; counts: Counts }>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const ctrl = new AbortController()
    Promise.all([
      occurrenceCountWhere({ geometry: STUDY_AREA_WKT }, ctrl.signal),
      occurrenceCountWhere({ geometry: STUDY_AREA_WKT, year: '2020,2026' }, ctrl.signal),
      occurrenceCountWhere({ gadmGid: 'DEU.9_1' }, ctrl.signal),
    ])
      .then(([area, areaRecent, st]) => setState({ status: 'ready', counts: { area, areaRecent, state: st } }))
      .catch(() => !ctrl.signal.aborted && setState({ status: 'error' }))
    return () => ctrl.abort()
  }, [attempt])

  return (
    <section className="band-cream section-s" aria-labelledby="gbif-title">
      <div className="wrap grid gap-xl">
        <div className="grid gap-md lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <h2 id="gbif-title">The same area in open data</h2>
          <p className="muted">
            <span className="tag mb-sm" style={{ borderColor: 'var(--color-accent-deep)', color: 'var(--color-accent-deep)' }}>Real published data, live from GBIF</span>
            <br />
            BioAtlas holds no verified measurements yet. For reference, these are real occurrence records published to GBIF by museums, surveys and recording schemes, counted at the moment you opened this page.
          </p>
        </div>
        {state.status === 'loading' && <p className="m-0" aria-busy="true">Counting records on GBIF.org</p>}
        {state.status === 'error' && (
          <div className="grid justify-items-start gap-sm" role="alert">
            <p className="m-0">GBIF could not be reached. The sample statistics above are unaffected.</p>
            <button type="button" className="btn btn-sm" onClick={() => {
                setState({ status: 'loading' })
                setAttempt((a) => a + 1)
              }}>Try again</button>
          </div>
        )}
        {state.status === 'ready' && (
          <dl className="index-head m-0 grid md:grid-cols-[repeat(3,minmax(0,1fr))]">
            {[
              { v: state.counts.area, l: 'records in the study area, all years' },
              { v: state.counts.areaRecent, l: 'records in the study area since 2020' },
              { v: state.counts.state, l: 'records in Lower Saxony' },
            ].map((f, i) => (
              <div key={f.l} className={`grid gap-xs py-lg pr-lg ${i ? 'md:border-l md:pl-lg' : ''}`} style={{ borderColor: 'var(--color-rule)' }}>
                <dt className="label order-2">{f.l}</dt>
                <dd className="figure m-0" style={{ fontSize: 'var(--text-display-s)' }}>{formatNumber(f.v)}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="credit m-0" style={{ color: 'inherit', opacity: 0.8 }}>
          Study area: the rectangle from 52.88 to 53.23 N and 8.00 to 8.46 E around the sample sites. Source: <a href="https://www.gbif.org" target="_blank" rel="noreferrer">GBIF.org</a> occurrence API.
        </p>
      </div>
    </section>
  )
}
