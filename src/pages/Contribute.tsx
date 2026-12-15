import { Check, ImagePlus, LocateFixed, Trash2 } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { LocationPicker, type LatLng } from '../components/map/LocationPicker'
import { CategorySwatch } from '../components/ui/CategoryIcon'
import { PageHeader } from '../components/ui/PageHeader'
import { CATEGORIES } from '../data/categories'
import { SPECIES, SPECIES_BY_SLUG, findSpeciesByName } from '../data/species'
import { useObservations } from '../hooks/useObservations'
import { formatDate, todayIso } from '../lib/format'
import { compressImage } from '../lib/image'
import type { CategoryId, Observation } from '../types'

type Field = 'photo' | 'species' | 'category' | 'date' | 'location' | 'rights'
type Errors = Partial<Record<Field, string>>

const FIELD_IDS: Record<Field, string> = {
  photo: 'f-photo',
  species: 'f-species',
  category: 'f-category-birds',
  date: 'f-date',
  location: 'f-location',
  rights: 'f-rights',
}

export function Contribute() {
  const [params] = useSearchParams()
  const preset = params.get('species') ? SPECIES_BY_SLUG[params.get('species')!] : undefined
  const { create, local, remove } = useObservations()

  const [image, setImage] = useState<string | null>(null)
  const [imageBusy, setImageBusy] = useState(false)
  const [drag, setDrag] = useState(false)
  const [speciesName, setSpeciesName] = useState(preset?.commonName ?? '')
  const [category, setCategory] = useState<CategoryId | ''>(preset?.category ?? '')
  const [date, setDate] = useState(todayIso())
  const [location, setLocation] = useState<LatLng | null>(null)
  const [place, setPlace] = useState('')
  const [observer, setObserver] = useState('')
  const [notes, setNotes] = useState('')
  const [rights, setRights] = useState(false)
  const [photoError, setPhotoError] = useState<string | null>(null)
  const [attempted, setAttempted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [saved, setSaved] = useState<Observation | null>(null)
  const [geo, setGeo] = useState<{ busy: boolean; msg?: string }>({ busy: false })
  const summaryRef = useRef<HTMLDivElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)

  const match = findSpeciesByName(speciesName)
  function onSpeciesChange(value: string) {
    setSpeciesName(value)
    const m = findSpeciesByName(value)
    if (m) setCategory(m.category)
  }

  async function takeFile(file?: File) {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setPhotoError('That file is not an image. Choose a JPEG, PNG or HEIC photo.')
      return
    }
    setImageBusy(true)
    try {
      setImage(await compressImage(file))
      setPhotoError(null)
    } catch {
      setPhotoError('This photo could not be read. Try another file.')
    } finally {
      setImageBusy(false)
    }
  }

  function locate() {
    if (!('geolocation' in navigator)) {
      setGeo({ busy: false, msg: 'This browser cannot share its location. Place the pin on the map instead.' })
      return
    }
    setGeo({ busy: true })
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setLocation({ lat: p.coords.latitude, lng: p.coords.longitude })
        setGeo({ busy: false, msg: `Located to within about ${Math.round(p.coords.accuracy)} m. Drag the pin to refine it.` })
      },
      () => setGeo({ busy: false, msg: 'Location was not shared. Place the pin on the map instead.' }),
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  function validate(): Errors {
    const e: Errors = {}
    if (!speciesName.trim()) e.species = 'Enter the species name, or your best description such as "small brown bird".'
    if (!category) e.category = 'Choose a category.'
    if (!date) e.date = 'Enter the date of the observation.'
    else if (date > todayIso()) e.date = 'The date cannot be in the future.'
    if (!location) e.location = 'Place a pin on the map where you made the observation.'
    if (image && !rights) e.rights = 'Confirm that you took the photo, or remove it.'
    return e
  }

  // Errors are derived: shown once a save was attempted, updated as fields change.
  const errors: Errors = { ...(attempted ? validate() : {}), ...(photoError ? { photo: photoError } : {}) }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    setAttempted(true)
    const e = validate()
    setSaveError(null)
    if (Object.keys(e).length) {
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    setSubmitting(true)
    try {
      const obs = await create({
        speciesSlug: match?.slug,
        speciesName: match?.commonName ?? speciesName.trim(),
        category: category as CategoryId,
        date,
        lat: +location!.lat.toFixed(5),
        lng: +location!.lng.toFixed(5),
        place: place.trim() || 'Pinned location',
        observer: observer.trim() || 'You',
        notes: notes.trim(),
        imageDataUrl: image ?? undefined,
      })
      setSaved(obs)
      window.scrollTo({ top: 0 })
      requestAnimationFrame(() => doneRef.current?.focus())
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'The observation could not be saved.')
    } finally {
      setSubmitting(false)
    }
  }

  function reset() {
    setSaved(null)
    setImage(null)
    setSpeciesName('')
    setCategory('')
    setDate(todayIso())
    setLocation(null)
    setPlace('')
    setNotes('')
    setRights(false)
    setPhotoError(null)
    setAttempted(false)
  }

  if (saved) {
    return (
      <section className="wrap grid gap-2xl py-3xl lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]" aria-labelledby="done-title">
        <div className="grid content-start gap-lg">
          <span className="inline-grid size-14 place-items-center rounded-full" style={{ background: 'var(--color-accent)', color: 'var(--color-accent-ink)' }}>
            <Check size={28} aria-hidden="true" />
          </span>
          <h1 id="done-title" ref={doneRef} tabIndex={-1} className="outline-none" style={{ fontSize: 'var(--text-display-s)' }}>
            Observation saved.
          </h1>
          <p className="lead">Your record of the {saved.speciesName} is on the map, marked as yours and unverified.</p>
          <p className="muted prose-measure">
            In this prototype, observations are stored only in this browser. Nothing is sent to a server, and no one else can see it. Shared storage and community verification arrive with the planned database phase.
          </p>
          <div className="flex flex-wrap gap-sm">
            <Link to={`/map?obs=${saved.id}&mine=1`} className="btn btn-primary">See it on the map</Link>
            <button type="button" className="btn btn-secondary" onClick={reset}>Record another</button>
          </div>
        </div>
        <SavedCard obs={saved} />
      </section>
    )
  }

  const errorList = (Object.entries(errors) as [Field, string | undefined][]).filter(([, v]) => v)

  return (
    <>
      <PageHeader
        title="Contribute an observation"
        lede="Record a plant or animal you have seen. A photo helps others confirm it, but a name, a date and a place are enough."
      />
      <form className="wrap grid gap-2xl pb-4xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" onSubmit={onSubmit} noValidate>
        <div className="grid content-start gap-2xl">
          {errorList.length > 0 && (
            <div ref={summaryRef} tabIndex={-1} role="alert" className="grid gap-sm p-lg outline-none" style={{ border: '1.5px solid var(--color-error)' }}>
              <p className="m-0 font-bold text-ink">Check {errorList.length === 1 ? 'one field' : `${errorList.length} fields`} before saving</p>
              <ul className="m-0 grid list-disc gap-2xs pl-lg">
                {errorList.map(([f, msg]) => (
                  <li key={f}><a className="link" href={`#${FIELD_IDS[f]}`}>{msg}</a></li>
                ))}
              </ul>
            </div>
          )}

          {/* Photo */}
          <fieldset className="m-0 grid gap-sm border-0 p-0">
            <legend className="mb-sm p-0"><h2 style={{ fontSize: 'var(--text-2xl)' }}>Photo</h2></legend>
            {image ? (
              <div className="grid gap-sm">
                <div className="photo" style={{ aspectRatio: '4 / 3' }}>
                  <img src={image} alt="Your uploaded photo" />
                </div>
                <div className="flex flex-wrap gap-sm">
                  <label className="btn btn-quiet btn-sm">
                    Replace photo
                    <input type="file" accept="image/*" className="sr-only" onChange={(e) => takeFile(e.target.files?.[0])} />
                  </label>
                  <button type="button" className="btn btn-quiet btn-sm" onClick={() => { setImage(null); setRights(false) }}>
                    <Trash2 size={16} aria-hidden="true" /> Remove
                  </button>
                </div>
                <label className="flex items-start gap-sm text-ink" htmlFor="f-rights">
                  <input id="f-rights" type="checkbox" className="mt-[5px] size-5 accent-[var(--color-accent)]" checked={rights} onChange={(e) => setRights(e.target.checked)} aria-invalid={!!errors.rights} aria-describedby={errors.rights ? 'e-rights' : undefined} />
                  I took this photo and agree it can be shown with my observation.
                </label>
                {errors.rights && <p id="e-rights" className="field-error m-0">{errors.rights}</p>}
              </div>
            ) : (
              <label
                className="dropzone"
                data-drag={drag}
                onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
                onDragLeave={() => setDrag(false)}
                onDrop={(e) => { e.preventDefault(); setDrag(false); takeFile(e.dataTransfer.files?.[0]) }}
              >
                <ImagePlus size={32} aria-hidden="true" className="text-[var(--color-accent)]" />
                <span className="font-bold text-ink">{imageBusy ? 'Preparing photo' : 'Drop a photo here, or choose a file'}</span>
                <span className="label">JPEG, PNG or HEIC. Resized in your browser before saving.</span>
                <input id="f-photo" type="file" accept="image/*" className="sr-only" onChange={(e) => takeFile(e.target.files?.[0])} disabled={imageBusy} />
              </label>
            )}
            {errors.photo && <p className="field-error m-0">{errors.photo}</p>}
          </fieldset>

          {/* What */}
          <fieldset className="m-0 grid gap-lg border-0 p-0">
            <legend className="mb-sm p-0"><h2 style={{ fontSize: 'var(--text-2xl)' }}>What you saw</h2></legend>
            <div className="grid gap-xs">
              <label htmlFor="f-species" className="font-medium text-ink">Species name</label>
              <input
                id="f-species"
                className="field"
                list="species-list"
                autoComplete="off"
                value={speciesName}
                onChange={(e) => onSpeciesChange(e.target.value)}
                aria-invalid={!!errors.species}
                aria-describedby="h-species e-species"
                placeholder="European robin"
              />
              <datalist id="species-list">
                {SPECIES.map((s) => <option key={s.slug} value={s.commonName}>{s.scientificName}</option>)}
              </datalist>
              <p id="h-species" className="label m-0">
                {match ? (
                  <>Matched to <Link className="link" to={`/species/${match.slug}`}>{match.commonName}</Link>, <i>{match.scientificName}</i>.</>
                ) : speciesName.trim() ? (
                  'Not in the reference list. It will be saved as written.'
                ) : (
                  'Common, Latin or German name. Unsure? Describe it.'
                )}
              </p>
              {errors.species && <p id="e-species" className="field-error m-0">{errors.species}</p>}
            </div>

            <fieldset className="m-0 grid gap-xs border-0 p-0" aria-describedby={errors.category ? 'e-category' : undefined}>
              <legend className="mb-xs p-0 font-medium text-ink">Category</legend>
              <div className="grid grid-cols-2 gap-xs sm:grid-cols-4">
                {CATEGORIES.map((c) => (
                  <label key={c.id} className="chip justify-start" style={category === c.id ? { background: 'var(--color-ink)', color: 'var(--color-paper)', borderColor: 'var(--color-ink)' } : undefined}>
                    <input id={`f-category-${c.id}`} type="radio" name="category" value={c.id} className="sr-only" checked={category === c.id} onChange={() => setCategory(c.id)} />
                    <CategorySwatch category={c.id} size={20} /> {c.label}
                  </label>
                ))}
              </div>
              {errors.category && <p id="e-category" className="field-error m-0">{errors.category}</p>}
            </fieldset>

            <div className="grid gap-xs sm:max-w-[16rem]">
              <label htmlFor="f-date" className="font-medium text-ink">Date observed</label>
              <input id="f-date" type="date" className="field" value={date} max={todayIso()} onChange={(e) => setDate(e.target.value)} aria-invalid={!!errors.date} aria-describedby={errors.date ? 'e-date' : undefined} />
              {errors.date && <p id="e-date" className="field-error m-0">{errors.date}</p>}
            </div>
          </fieldset>

          {/* Where */}
          <fieldset className="m-0 grid gap-md border-0 p-0">
            <legend className="mb-sm p-0"><h2 style={{ fontSize: 'var(--text-2xl)' }}>Where</h2></legend>
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <p id="f-location" tabIndex={-1} className="m-0 text-ink outline-none">
                {location ? <>Pinned at <span className="num">{location.lat.toFixed(5)}, {location.lng.toFixed(5)}</span></> : 'Click the map to place a pin.'}
              </p>
              <button type="button" className="btn btn-quiet btn-sm" onClick={locate} disabled={geo.busy}>
                <LocateFixed size={16} aria-hidden="true" /> {geo.busy ? 'Locating' : 'Use my location'}
              </button>
            </div>
            <LocationPicker value={location} onChange={setLocation} invalid={!!errors.location} />
            {geo.msg && <p className="label m-0" role="status">{geo.msg}</p>}
            {errors.location && <p className="field-error m-0">{errors.location}</p>}
            <div className="grid gap-xs">
              <label htmlFor="f-place" className="font-medium text-ink">Place name <span className="label">(optional)</span></label>
              <input id="f-place" className="field" value={place} onChange={(e) => setPlace(e.target.value)} placeholder="Schlossgarten, by the pond" />
            </div>
          </fieldset>

          {/* Notes */}
          <fieldset className="m-0 grid gap-lg border-0 p-0">
            <legend className="mb-sm p-0"><h2 style={{ fontSize: 'var(--text-2xl)' }}>Notes</h2></legend>
            <div className="grid gap-xs">
              <label htmlFor="f-notes" className="font-medium text-ink">What was it doing? <span className="label">(optional)</span></label>
              <textarea id="f-notes" className="field" rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Behaviour, numbers, weather, anything that helps." maxLength={800} />
              <span className="label num">{notes.length} / 800</span>
            </div>
            <div className="grid gap-xs sm:max-w-[24rem]">
              <label htmlFor="f-observer" className="font-medium text-ink">Your name or nickname <span className="label">(optional)</span></label>
              <input id="f-observer" className="field" value={observer} onChange={(e) => setObserver(e.target.value)} autoComplete="nickname" />
            </div>
          </fieldset>

          <div className="grid justify-items-start gap-sm rule-top pt-xl">
            {saveError && <p className="field-error m-0" role="alert">{saveError}</p>}
            <button type="submit" className="btn btn-primary" disabled={submitting || imageBusy}>
              {submitting ? 'Saving' : 'Save observation'}
            </button>
            <p className="label m-0">Saved in this browser only. Nothing is uploaded in the prototype.</p>
          </div>
        </div>

        <aside className="grid content-start gap-xl lg:sticky lg:top-[calc(var(--nav-height)+var(--space-xl))] lg:self-start" aria-label="Guidance and your records">
          <div className="index-head grid gap-sm pt-lg">
            <h2 style={{ fontSize: 'var(--text-2xl)' }}>A good record</h2>
            <ol className="m-0 grid list-decimal gap-xs pl-lg">
              <li>One organism per record, the clearest photo you have.</li>
              <li>The date you saw it, not the date you upload.</li>
              <li>The pin where it was, not where you live.</li>
              <li>Keep a distance from nests, dens and breeding sites.</li>
            </ol>
          </div>
          <div className="index-head grid gap-sm pt-lg">
            <h2 style={{ fontSize: 'var(--text-2xl)' }}>Your records</h2>
            {local.length === 0 ? (
              <p className="muted m-0">None yet. Records you save appear here and on the map.</p>
            ) : (
              <ul className="m-0 grid list-none p-0">
                {local.map((o) => (
                  <li key={o.id} className="rule-bottom flex items-center justify-between gap-sm py-sm">
                    <span className="grid min-w-0">
                      <span className="truncate font-medium text-ink">{o.speciesName}</span>
                      <span className="label"><time dateTime={o.date}>{formatDate(o.date)}</time></span>
                    </span>
                    <button
                      type="button"
                      className="icon-btn shrink-0"
                      aria-label={`Delete ${o.speciesName}, ${formatDate(o.date)}`}
                      onClick={() => window.confirm(`Delete your ${o.speciesName} record? This cannot be undone.`) && remove(o.id)}
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </form>
    </>
  )
}

function SavedCard({ obs }: { obs: Observation }) {
  const sp = obs.speciesSlug ? SPECIES_BY_SLUG[obs.speciesSlug] : undefined
  return (
    <figure className="m-0 grid content-start gap-md">
      {obs.imageDataUrl && (
        <div className="photo" style={{ aspectRatio: '4 / 3' }}>
          <img src={obs.imageDataUrl} alt={`Your photo of ${obs.speciesName}`} />
        </div>
      )}
      <figcaption>
        <dl className="index-head m-0 grid">
          {[
            ['Species', <>{obs.speciesName}{sp && <> (<i>{sp.scientificName}</i>)</>}</>],
            ['Category', CATEGORIES.find((c) => c.id === obs.category)?.label],
            ['Date', formatDate(obs.date)],
            ['Place', `${obs.place} (${obs.lat.toFixed(4)}, ${obs.lng.toFixed(4)})`],
            ['Status', 'Unverified, stored on this device'],
          ].map(([k, v]) => (
            <div key={String(k)} className="rule-bottom grid grid-cols-[minmax(0,8rem)_minmax(0,1fr)] gap-md py-sm">
              <dt className="label">{k}</dt>
              <dd className="m-0 text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </figcaption>
    </figure>
  )
}
