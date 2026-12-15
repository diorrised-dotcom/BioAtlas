import { Link } from 'react-router-dom'
import { Photo } from '../components/ui/Photo'
import { PLACE_PHOTOS } from '../data/photos'

const PILLARS = [
  {
    name: 'Citizen science',
    text: 'Most of what Europe knows about where species live was recorded by volunteers. BioAtlas makes that work easier to start and easier to share: a photo, a date and a pin on the map.',
  },
  {
    name: 'Biodiversity monitoring',
    text: 'Single sightings become evidence when they repeat. Records gathered year after year at the same sites show arrivals, declines and range shifts early enough to act on.',
  },
  {
    name: 'Community participation',
    text: 'Schools, walking groups, allotment holders and councils each see different corners of a region. The atlas gives them one shared map and credits every contributor by name.',
  },
  {
    name: 'Open environmental data',
    text: 'Records are meant to flow outward. Verified BioAtlas observations are designed for publication to GBIF under open licences, and the platform reads open datasets back in for context.',
  },
  {
    name: 'European expansion',
    text: 'The prototype starts in Oldenburg, Lower Saxony. The data model, species references and interface are built to add regions and languages without rebuilding the platform.',
  },
]

const AUDIENCES = [
  ['Citizens', 'Learn what lives nearby, record it, and see it count.'],
  ['Environmental organisations', 'Run surveys and recording days on a shared map.'],
  ['Researchers', 'Access structured, dated, located records with clear provenance.'],
  ['Schools', 'Field lessons that end in real data rather than a worksheet.'],
  ['Municipalities', 'See where biodiversity is recorded before planning decisions.'],
]

const STACK: [string, 'Working' | 'Interface ready' | 'Planned', string][] = [
  ['Interactive map', 'Working', 'Leaflet with OpenStreetMap tiles, category markers, search and filters.'],
  ['Species reference', 'Working', '29 species of north-west Germany with names in three forms, habitats and seasons.'],
  ['GBIF open data', 'Working', 'Live, read-only counts of published occurrence records per species and per area.'],
  ['Observation storage', 'Working', 'Submissions are kept in the browser for the prototype, behind a repository interface.'],
  ['Accounts and shared database', 'Interface ready', 'Supabase authentication and Postgres with PostGIS; schema drafted, not connected.'],
  ['Species identification', 'Interface ready', 'An external identification service can suggest names from photos. No model is trained here.'],
  ['Multilingual interface', 'Interface ready', 'English and German interface strings; page copy moves into the catalogue next.'],
  ['External environmental datasets', 'Planned', 'Protected areas, land cover and climate layers for context on the map.'],
]

const PHASES = [
  ['Now', 'Prototype', 'The interface, data model and integrations shown here, with sample records around Oldenburg.'],
  ['Next', 'Oldenburg pilot', 'Accounts, a shared database, community and expert verification, and publication of verified records to GBIF.'],
  ['Later', 'Regional network', 'Further regions and languages, partner-run recording schemes and open data exports for public bodies.'],
]

export function About() {
  return (
    <>
      <header className="wrap grid gap-xl pt-3xl pb-2xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <h1 style={{ fontSize: 'var(--text-display-s)', maxWidth: '16ch' }}>Biodiversity information, made public.</h1>
        <p className="lead">
          BioAtlas aims to make biodiversity information more accessible by connecting citizen observations, open biodiversity datasets and local environmental knowledge.
        </p>
      </header>

      <div className="wrap pb-2xl">
        <Photo
          photo={PLACE_PHOTOS.huntewiesenSheep}
          alt="Sheep grazing the wet meadows of the Bornhorster Huntewiesen in Oldenburg"
          ratio="21 / 9"
          credit
          caption={<span className="label">Grazing keeps the Bornhorster Huntewiesen open for meadow birds.</span>}
        />
      </div>

      <section className="section-s" aria-labelledby="vision-title">
        <div className="wrap grid gap-2xl lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div className="grid content-start gap-md">
            <h2 id="vision-title">The vision</h2>
            <p className="muted">
              Over the long term, BioAtlas is meant to support biodiversity monitoring, environmental education and evidence-based conservation across European regions.
            </p>
          </div>
          <ol className="index-head m-0 list-none p-0">
            {PILLARS.map((p) => (
              <li key={p.name} className="rule-bottom grid gap-sm py-lg md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-xl">
                <h3 style={{ fontSize: 'var(--text-2xl)' }}>{p.name}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-s band-2" aria-labelledby="who-title">
        <div className="wrap grid gap-2xl lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 id="who-title">Who it serves</h2>
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Audiences and what BioAtlas offers each</caption>
            <thead>
              <tr className="index-head">
                <th scope="col" className="label py-sm font-medium">Audience</th>
                <th scope="col" className="label py-sm font-medium">What they get</th>
              </tr>
            </thead>
            <tbody>
              {AUDIENCES.map(([who, what]) => (
                <tr key={who} className="rule-bottom">
                  <th scope="row" className="py-md pr-lg align-top font-normal text-ink" style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)' }}>{who}</th>
                  <td className="py-md align-top">{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-s" aria-labelledby="tech-title">
        <div className="wrap grid gap-xl">
          <div className="grid gap-md lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <h2 id="tech-title">Technical architecture</h2>
            <p className="muted">
              React, TypeScript and Tailwind CSS on the front end. Each integration sits behind its own interface, so a service can be connected without touching the pages.
            </p>
          </div>
          <div>
            <table className="w-full border-collapse text-left max-md:[&_thead]:hidden max-md:[&_tr]:grid max-md:[&_tr]:gap-xs max-md:[&_tr]:py-md max-md:[&_td]:p-0 max-md:[&_th]:p-0">
              <caption className="sr-only">Components and their status in the prototype</caption>
              <thead>
                <tr className="index-head">
                  <th scope="col" className="label py-sm pr-lg font-medium">Component</th>
                  <th scope="col" className="label py-sm pr-lg font-medium">Status</th>
                  <th scope="col" className="label py-sm font-medium">Detail</th>
                </tr>
              </thead>
              <tbody>
                {STACK.map(([name, status, detail]) => (
                  <tr key={name} className="rule-bottom">
                    <th scope="row" className="py-md pr-lg align-top font-medium text-ink">{name}</th>
                    <td className="py-md pr-lg align-top">
                      <span className={`tag ${status === 'Working' ? 'tag-live' : status === 'Interface ready' ? 'tag-local' : ''}`}>{status}</span>
                    </td>
                    <td className="py-md align-top">{detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band-cream section-s" aria-labelledby="road-title">
        <div className="wrap grid gap-xl">
          <h2 id="road-title">Roadmap</h2>
          <ol className="index-head m-0 grid list-none p-0 md:grid-cols-[repeat(3,minmax(0,1fr))]">
            {PHASES.map(([when, name, text], i) => (
              <li key={name} className={`grid content-start gap-sm py-lg pr-lg ${i ? 'md:border-l md:pl-lg' : ''}`} style={{ borderColor: 'var(--color-rule)' }}>
                <span className="label">{when}</span>
                <h3 style={{ fontSize: 'var(--text-2xl)' }}>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-s" aria-labelledby="honest-title">
        <div className="wrap grid gap-2xl lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 id="honest-title">What this prototype is not</h2>
          <ul className="index-head m-0 grid list-none p-0">
            {[
              'It holds no real survey data. Every observation shown, unless you saved it yourself, is invented sample data at real places.',
              'It claims no partnerships, funding or institutional endorsements.',
              'It does not identify species automatically and trains no AI model.',
              'Live figures labelled GBIF are real published data and are kept separate from the sample statistics.',
            ].map((t) => (
              <li key={t} className="rule-bottom py-md text-ink">{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-s band-2" aria-labelledby="join-title">
        <div className="wrap grid gap-xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <h2 id="join-title">Start with one record.</h2>
          <div className="flex flex-wrap gap-sm lg:justify-end">
            <Link to="/contribute" className="btn btn-primary">Contribute an observation</Link>
            <Link to="/map" className="btn btn-secondary">Explore the map</Link>
          </div>
        </div>
      </section>
    </>
  )
}
