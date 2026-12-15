import { ArrowLeft, ExternalLink } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ObservationMap } from '../components/map/ObservationMap'
import { CategorySwatch } from '../components/ui/CategoryIcon'
import { Photo } from '../components/ui/Photo'
import { LiveTag } from '../components/ui/SourceTag'
import { CATEGORY_BY_ID, HABITAT_LABEL, IUCN_LABEL, MONTHS } from '../data/categories'
import { SPECIES_PHOTOS } from '../data/photos'
import { SPECIES, SPECIES_BY_SLUG } from '../data/species'
import { useObservations } from '../hooks/useObservations'
import { formatDate, formatNumber } from '../lib/format'
import { gbifSpeciesUrl, matchSpecies, occurrenceCount } from '../services/gbif'
import type { Species } from '../types'
import { NotFound } from './NotFound'

type GbifState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; key: number; name: string; germany: number; world: number }

function useGbif(species: Species) {
  const [state, setState] = useState<GbifState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const ctrl = new AbortController()
    ;(async () => {
      try {
        const m = await matchSpecies(species.scientificName, ctrl.signal)
        if (!m.usageKey || m.matchType === 'NONE') throw new Error('No matching taxon on GBIF.')
        const [germany, world] = await Promise.all([
          occurrenceCount(m.usageKey, { country: 'DE' }, ctrl.signal),
          occurrenceCount(m.usageKey, {}, ctrl.signal),
        ])
        setState({ status: 'ready', key: m.usageKey, name: m.scientificName ?? species.scientificName, germany, world })
      } catch (e) {
        if (!ctrl.signal.aborted) setState({ status: 'error', message: e instanceof Error ? e.message : 'GBIF could not be reached.' })
      }
    })()
    return () => ctrl.abort()
  }, [species.scientificName, attempt])
  return {
    state,
    retry: () => {
      setState({ status: 'loading' })
      setAttempt((a) => a + 1)
    },
  }
}

export function SpeciesDetail() {
  const { slug = '' } = useParams()
  const species = SPECIES_BY_SLUG[slug]
  if (!species) return <NotFound />
  return <SpeciesView key={slug} species={species} />
}

function SpeciesView({ species: s }: { species: Species }) {
  const photo = SPECIES_PHOTOS[s.slug]
  const cat = CATEGORY_BY_ID[s.category]
  const { all } = useObservations()
  const records = all.filter((o) => o.speciesSlug === s.slug).sort((a, b) => b.date.localeCompare(a.date))
  const { state: gbif, retry } = useGbif(s)
  const related = SPECIES.filter((x) => x.category === s.category && x.slug !== s.slug).slice(0, 4)

  useEffect(() => {
    document.title = `${s.commonName} (${s.scientificName}): BioAtlas`
    return () => {
      document.title = 'BioAtlas: mapping biodiversity across Europe'
    }
  }, [s])

  return (
    <article>
      <div className="wrap pt-xl">
        <Link to={`/species?cat=${s.category}`} className="link inline-flex items-center gap-xs text-sm font-medium">
          <ArrowLeft size={16} aria-hidden="true" /> All {cat.label.toLowerCase()}
        </Link>
      </div>

      <header className="wrap grid gap-xl pb-3xl pt-xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <Photo photo={photo} alt={`${s.commonName}, ${s.scientificName}`} ratio="4 / 3" credit priority />
        <div className="grid content-start gap-lg">
          <div className="grid gap-xs">
            <span className="inline-flex items-center gap-xs text-sm font-medium text-ink">
              <CategorySwatch category={s.category} /> {cat.label}
            </span>
            <h1 style={{ fontSize: 'var(--text-display-s)' }}>{s.commonName}</h1>
            <p className="m-0 text-ink" style={{ fontSize: 'var(--text-lg)' }}><i>{s.scientificName}</i></p>
            <p className="label m-0">German: {s.commonNameDe}</p>
          </div>
          <p className="lead">{s.summary}</p>
          <dl className="index-head m-0 grid">
            <Row term="Habitat">{s.habitats.map((h) => HABITAT_LABEL[h]).join(', ')}</Row>
            <Row term="IUCN Red List">{IUCN_LABEL[s.iucn]} (global)</Row>
            <Row term="Sample records">{records.length}</Row>
          </dl>
        </div>
      </header>

      {/* Field notes */}
      <section className="band-2 section-s" aria-labelledby="notes-title">
        <div className="wrap grid gap-2xl lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <h2 id="notes-title">Field notes</h2>
          <div className="grid gap-xl">
            <div className="grid gap-xs">
              <h3>Where to look</h3>
              <p>{s.habitatNote}</p>
            </div>
            <div className="grid gap-xs">
              <h3>How to recognise it</h3>
              <p>{s.identification}</p>
            </div>
            <div className="grid gap-sm">
              <h3>When to look</h3>
              <ol className="m-0 grid list-none grid-cols-[repeat(12,minmax(0,1fr))] gap-[3px] p-0" aria-label={`Months most often seen: ${s.season.map((m) => MONTHS[m - 1]).join(', ')}`}>
                {MONTHS.map((m, i) => {
                  const on = s.season.includes(i + 1)
                  return (
                    <li key={m} className="grid gap-2xs text-center">
                      <span aria-hidden="true" className="block h-8" style={{ background: on ? 'var(--color-accent)' : 'var(--color-paper-3)' }} />
                      <span className="label" style={{ fontSize: 'var(--text-xs)', color: on ? 'var(--color-ink)' : undefined }}>{m}</span>
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* GBIF live */}
      <section className="section-s" aria-labelledby="gbif-title">
        <div className="wrap grid gap-xl">
          <div className="flex flex-wrap items-end justify-between gap-md">
            <h2 id="gbif-title">Published records worldwide</h2>
            <LiveTag />
          </div>
          {gbif.status === 'loading' && (
            <div className="grid gap-lg md:grid-cols-[repeat(2,minmax(0,1fr))]" aria-busy="true" aria-label="Loading GBIF counts">
              <div className="skeleton h-[112px]" />
              <div className="skeleton h-[112px]" />
            </div>
          )}
          {gbif.status === 'error' && (
            <div className="grid justify-items-start gap-sm p-lg" style={{ border: '1px solid var(--color-rule)' }} role="alert">
              <p className="m-0 text-ink">GBIF could not be reached just now.</p>
              <p className="m-0 muted">{gbif.message} The rest of this page uses local data and still works.</p>
              <button type="button" className="btn btn-quiet btn-sm" onClick={retry}>Try again</button>
            </div>
          )}
          {gbif.status === 'ready' && (
            <>
              <dl className="index-head m-0 grid md:grid-cols-[repeat(2,minmax(0,1fr))]">
                <div className="grid gap-xs py-lg md:pr-lg">
                  <dt className="label order-2">occurrence records in Germany</dt>
                  <dd className="figure m-0" style={{ fontSize: 'var(--text-display-s)', color: 'var(--color-accent)' }}>{formatNumber(gbif.germany)}</dd>
                </div>
                <div className="grid gap-xs py-lg md:border-l md:pl-lg" style={{ borderColor: 'var(--color-rule)' }}>
                  <dt className="label order-2">occurrence records worldwide</dt>
                  <dd className="figure m-0" style={{ fontSize: 'var(--text-display-s)' }}>{formatNumber(gbif.world)}</dd>
                </div>
              </dl>
              <p className="credit max-w-[72ch]">
                Real figures, fetched now from the Global Biodiversity Information Facility for {gbif.name}. They count published records from many institutions and are independent of the BioAtlas sample data.{' '}
                <a href={gbifSpeciesUrl(gbif.key)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2xs">
                  Open on GBIF.org <ExternalLink size={12} aria-hidden="true" />
                </a>
              </p>
            </>
          )}
        </div>
      </section>

      {/* Sample records */}
      <section className="section-s band-2" aria-labelledby="records-title">
        <div className="wrap grid gap-xl">
          <div className="flex flex-wrap items-end justify-between gap-md">
            <h2 id="records-title">In the sample atlas</h2>
            <Link to={`/map?q=${encodeURIComponent(s.commonName)}`} className="btn btn-secondary">Show on the full map</Link>
          </div>
          {records.length === 0 ? (
            <div className="grid justify-items-start gap-md">
              <p className="m-0">No records of the {s.commonName.toLowerCase()} yet.</p>
              <Link to={`/contribute?species=${s.slug}`} className="btn btn-primary">Record one</Link>
            </div>
          ) : (
            <div className="grid gap-xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <ObservationMap observations={records} label={`Sample records of ${s.commonName}`} className="h-[400px] w-full" scrollWheelZoom={false} />
              <ol className="index-head m-0 list-none p-0">
                {records.map((o) => (
                  <li key={o.id} className="rule-bottom grid gap-2xs py-md">
                    <span className="flex flex-wrap items-baseline justify-between gap-sm">
                      <span className="font-medium text-ink">{o.place}</span>
                      <time className="label num" dateTime={o.date}>{formatDate(o.date)}</time>
                    </span>
                    <span className="m-0">{o.notes}</span>
                    <span className="flex gap-xs">
                      <span className={`tag ${o.source === 'sample' ? 'tag-sample' : 'tag-local'}`}>{o.source === 'sample' ? 'Sample data' : 'Your record, unverified'}</span>
                      <span className="label">{o.observer}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>

      {/* Related */}
      <section className="section" aria-labelledby="related-title">
        <div className="wrap grid gap-xl">
          <h2 id="related-title">More {cat.label.toLowerCase()}</h2>
          <ul className="m-0 grid list-none gap-[var(--gap-columns)] p-0 sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(4,minmax(0,1fr))]">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={`/species/${r.slug}`} className="card-link grid gap-sm">
                  <Photo photo={SPECIES_PHOTOS[r.slug]} alt={r.commonName} ratio="4 / 3" />
                  <span className="card-title" style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-title)', color: 'var(--color-ink)' }}>{r.commonName}</span>
                  <span className="latin"><i>{r.scientificName}</i></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  )
}

function Row({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="rule-bottom grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] gap-md py-sm">
      <dt className="label">{term}</dt>
      <dd className="m-0 text-ink">{children}</dd>
    </div>
  )
}
