import { Link } from 'react-router-dom'
import { CATEGORY_BY_ID } from '../../data/categories'
import { SPECIES_PHOTOS } from '../../data/photos'
import { SPECIES_BY_SLUG } from '../../data/species'
import { formatDate } from '../../lib/format'
import type { Observation } from '../../types'
import { PhotoCredit } from '../ui/Photo'
import { SourceTag } from '../ui/SourceTag'

/** Observation details as shown in a map popup. */
export function ObservationCard({ obs }: { obs: Observation }) {
  const species = obs.speciesSlug ? SPECIES_BY_SLUG[obs.speciesSlug] : undefined
  const stock = obs.speciesSlug ? SPECIES_PHOTOS[obs.speciesSlug] : undefined
  const src = obs.imageDataUrl ?? stock?.url
  return (
    <article className="grid">
      {src && (
        <div className="photo" style={{ aspectRatio: '16 / 10' }}>
          <img src={src} alt={obs.imageDataUrl ? `Photo of ${obs.speciesName} by the observer` : species?.commonName ?? obs.speciesName} loading="lazy" />
        </div>
      )}
      <div className="grid gap-xs p-md">
        <div className="flex flex-wrap items-center gap-xs">
          <SourceTag source={obs.source} />
          <span className="label">{CATEGORY_BY_ID[obs.category].label}</span>
        </div>
        <h3 style={{ fontSize: '1.375rem' }}>{obs.speciesName}</h3>
        {species && <p className="latin m-0"><i>{species.scientificName}</i></p>}
        <dl className="m-0 grid grid-cols-[auto_minmax(0,1fr)] gap-x-md gap-y-2xs">
          <dt className="label">Date</dt>
          <dd className="m-0 text-ink"><time dateTime={obs.date}>{formatDate(obs.date)}</time></dd>
          <dt className="label">Place</dt>
          <dd className="m-0 text-ink">{obs.place}</dd>
          <dt className="label">Observer</dt>
          <dd className="m-0 text-ink">{obs.observer}</dd>
        </dl>
        {obs.notes && <p className="m-0">{obs.notes}</p>}
        {!obs.imageDataUrl && stock && (
          <p className="m-0"><span className="credit">Reference photo, not taken at this sighting. </span><PhotoCredit photo={stock} /></p>
        )}
        {species && (
          <Link to={`/species/${species.slug}`} className="link mt-2xs justify-self-start font-bold">
            Species profile
          </Link>
        )}
      </div>
    </article>
  )
}
