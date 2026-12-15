import { Link } from 'react-router-dom'
import { ObservationMap } from '../components/map/ObservationMap'
import { CategorySwatch } from '../components/ui/CategoryIcon'
import { Photo } from '../components/ui/Photo'
import { CATEGORIES } from '../data/categories'
import { PLACE_PHOTOS, SPECIES_PHOTOS } from '../data/photos'
import { SPECIES_BY_SLUG } from '../data/species'
import { useObservations } from '../hooks/useObservations'
import { useI18n } from '../i18n/I18nProvider'
import { formatDate, formatNumber } from '../lib/format'
import { summarise } from '../lib/stats'

const STEPS = [
  { name: 'Notice', line: 'A bird at the feeder, a flower on the verge, tracks on a riverbank. Anything alive counts.' },
  { name: 'Record', line: 'Add a photo, the date and the place on the map. Name the species if you know it.' },
  { name: 'Understand', line: 'Your record joins the regional picture: where species live, when they appear, what is changing.' },
]

/** Hand-picked sample records shown as featured sightings. */
const FEATURED = ['sample-032', 'sample-030', 'sample-046']

export function Home() {
  const { t } = useI18n()
  const { sample } = useObservations()
  const s = summarise(sample)
  const featured = FEATURED.map((id) => sample.find((o) => o.id === id)!).filter(Boolean)
  const [lead, ...rest] = featured

  return (
    <>
      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-photo">
          <img src={PLACE_PHOTOS.huntewiesen.url} alt="" fetchPriority="high" />
        </div>
        <div className="wrap grid gap-lg pb-3xl pt-4xl lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-end">
          <div className="grid gap-lg">
            <h1 id="hero-title">{t('home.title')}</h1>
            <p className="lead text-ink">{t('home.lede')}</p>
            <div className="flex flex-wrap gap-sm pt-xs">
              <Link to="/map" className="btn btn-primary">{t('action.exploreMap')}</Link>
              <Link to="/contribute" className="btn btn-secondary">{t('action.contribute')}</Link>
            </div>
          </div>
          <p className="credit lg:justify-self-end lg:text-right" style={{ color: 'var(--color-ink-2)' }}>
            Bornhorster Huntewiesen nature reserve, Oldenburg
          </p>
        </div>
      </section>

      {/* Figures: demonstration data */}
      <section className="band-2 section-s" aria-labelledby="figures-title">
        <div className="wrap grid gap-xl">
          <div className="flex flex-wrap items-baseline justify-between gap-md">
            <h2 id="figures-title" style={{ fontSize: 'var(--text-2xl)' }}>The sample atlas of Oldenburg</h2>
            <span className="tag tag-sample">{t('sample.badge')}</span>
          </div>
          <dl className="m-0 grid grid-cols-2 lg:grid-cols-4">
            {[
              { v: s.observations, l: 'observations recorded', accent: true },
              { v: s.species, l: 'species documented' },
              { v: s.contributors, l: 'contributors' },
              { v: s.sites, l: `sites across ${s.regions} districts` },
            ].map((f, i) => (
              <div key={f.l} className={`grid gap-xs py-md pr-lg ${i > 0 ? 'lg:border-l lg:pl-lg' : ''} ${i % 2 ? 'max-lg:border-l max-lg:pl-lg' : ''}`} style={{ borderColor: 'var(--color-rule)' }}>
                <dt className="label order-2">{f.l}</dt>
                <dd className="figure m-0" style={{ fontSize: 'var(--text-display-s)', color: f.accent ? 'var(--color-accent)' : undefined }}>{formatNumber(f.v)}</dd>
              </div>
            ))}
          </dl>
          <p className="credit max-w-[70ch]">
            Demonstration data. These figures are computed from the invented sample records that ship with this prototype. They are not real survey results.
          </p>
        </div>
      </section>

      {/* Signature: the map */}
      <section className="section" aria-labelledby="map-title">
        <div className="wrap grid gap-xl">
          <div className="grid gap-lg lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:items-end">
            <h2 id="map-title">Every record has a place on the map.</h2>
            <div className="grid gap-md lg:justify-items-end">
              <ul className="m-0 flex list-none flex-wrap gap-x-lg gap-y-xs p-0" aria-label="Map legend">
                {CATEGORIES.map((c) => (
                  <li key={c.id} className="inline-flex items-center gap-xs text-sm font-medium text-ink">
                    <CategorySwatch category={c.id} /> {c.label}
                  </li>
                ))}
              </ul>
              <Link to="/map" className="btn btn-secondary">Open the full map</Link>
            </div>
          </div>
          <ObservationMap
            observations={sample}
            label="Sample observations around Oldenburg"
            className="h-[540px] w-full"
            scrollWheelZoom={false}
            fit={false}
            zoom={11}
          />
          <p className="credit">Sample records at 17 real sites in Oldenburg, Ammerland and the Oldenburg district. Select a marker for details.</p>
        </div>
      </section>

      {/* How it works: index */}
      <section className="section band-2" aria-labelledby="how-title">
        <div className="wrap grid gap-2xl lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div className="grid content-start gap-md">
            <h2 id="how-title">How BioAtlas works</h2>
            <p className="muted max-w-[36ch]">Three steps, the same for a school class, a birder or a city ecologist.</p>
          </div>
          <ol className="index-head m-0 list-none p-0">
            {STEPS.map((step, i) => (
              <li key={step.name} className="rule-bottom grid gap-sm py-lg md:grid-cols-[3rem_minmax(0,14rem)_minmax(0,1fr)] md:items-baseline md:gap-lg">
                <span className="figure muted" style={{ fontSize: 'var(--text-xl)' }}>{i + 1}</span>
                <h3 style={{ fontSize: 'var(--text-3xl)' }}>{step.name}</h3>
                <p>{step.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Featured sightings */}
      <section className="section" aria-labelledby="featured-title">
        <div className="wrap grid gap-xl">
          <div className="flex flex-wrap items-end justify-between gap-md">
            <h2 id="featured-title">Found this year around Oldenburg</h2>
            <span className="tag tag-sample">{t('sample.badge')}</span>
          </div>
          <div className="grid gap-[var(--gap-columns)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            {lead && <FeaturedCard obsId={lead.id} big />}
            <div className="grid gap-[var(--gap-columns)]">
              {rest.map((o) => <FeaturedCard key={o.id} obsId={o.id} />)}
            </div>
          </div>
        </div>
      </section>

      {/* Mission: cream band */}
      <section className="band-cream section" aria-labelledby="mission-title">
        <div className="wrap grid gap-xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <h2 id="mission-title" style={{ fontSize: 'var(--text-display-s)', maxWidth: '18ch' }}>
            Europe cannot protect what it has not mapped.
          </h2>
          <div className="grid gap-lg">
            <p>
              BioAtlas connects citizen observations, open biodiversity datasets and local knowledge, so that schools, councils, researchers and neighbours work from the same picture of the living landscape.
            </p>
            <Link to="/about" className="link justify-self-start font-bold">Read the mission</Link>
          </div>
        </div>
      </section>

      {/* Close: the job */}
      <section className="section" aria-labelledby="cta-title">
        <div className="wrap grid gap-xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <div className="grid gap-md">
            <h2 id="cta-title">Your street is part of the atlas.</h2>
            <p className="lead">Record what lives where you live. One observation takes about two minutes.</p>
          </div>
          <div className="flex flex-wrap gap-sm lg:justify-end">
            <Link to="/contribute" className="btn btn-primary">{t('action.contribute')}</Link>
            <Link to="/species" className="btn btn-secondary">Browse species</Link>
          </div>
        </div>
      </section>
    </>
  )
}

function FeaturedCard({ obsId, big = false }: { obsId: string; big?: boolean }) {
  const { sample } = useObservations()
  const o = sample.find((x) => x.id === obsId)
  if (!o || !o.speciesSlug) return null
  const sp = SPECIES_BY_SLUG[o.speciesSlug]
  return (
    <article className="grid content-start gap-md">
      <Photo photo={SPECIES_PHOTOS[sp.slug]} alt={sp.commonName} ratio={big ? '1 / 1' : '16 / 9'} credit />
      <div className="grid gap-2xs">
        <h3 style={{ fontSize: big ? 'var(--text-3xl)' : 'var(--text-2xl)' }}>
          <Link to={`/species/${sp.slug}`} className="link" style={{ textDecorationThickness: 1 }}>{sp.commonName}</Link>
        </h3>
        <span className="latin"><i>{sp.scientificName}</i></span>
        <p className="mt-xs">{o.notes}</p>
        <span className="label">
          {o.place}, <time dateTime={o.date}>{formatDate(o.date)}</time>
        </span>
      </div>
    </article>
  )
}
