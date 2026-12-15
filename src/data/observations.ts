import type { Observation } from '../types'
import { SPECIES_BY_SLUG } from './species'

/**
 * SAMPLE DATA. These observations are invented for demonstration. The places
 * are real sites in and around Oldenburg (Lower Saxony) and each species
 * occurs there in the stated season, but no record below was actually made.
 * They must never be exported, published or mixed with verified records.
 */

export interface Site {
  name: string
  region: 'Oldenburg (city)' | 'Ammerland' | 'Oldenburg district'
  lat: number
  lng: number
}

export const SITES = {
  schlossgarten: { name: 'Schlossgarten', region: 'Oldenburg (city)', lat: 53.1365, lng: 8.211 },
  eversten: { name: 'Eversten Holz', region: 'Oldenburg (city)', lat: 53.1315, lng: 8.193 },
  botanischer: { name: 'Botanischer Garten', region: 'Oldenburg (city)', lat: 53.1513, lng: 8.2048 },
  huntewiesen: { name: 'Bornhorster Huntewiesen', region: 'Oldenburg (city)', lat: 53.178, lng: 8.258 },
  bornhorsterSee: { name: 'Kleiner Bornhorster See', region: 'Oldenburg (city)', lat: 53.1745, lng: 8.266 },
  hunteOsternburg: { name: 'Hunte at Osternburg', region: 'Oldenburg (city)', lat: 53.137, lng: 8.233 },
  hunteTweelbaeke: { name: 'Hunte at Tweelbäke', region: 'Oldenburg (city)', lat: 53.108, lng: 8.275 },
  haaren: { name: 'Haarenniederung', region: 'Oldenburg (city)', lat: 53.15, lng: 8.17 },
  dobbenteich: { name: 'Dobbenteich', region: 'Oldenburg (city)', lat: 53.1372, lng: 8.205 },
  kuestenkanal: { name: 'Küstenkanal, Kreyenbrück', region: 'Oldenburg (city)', lat: 53.12, lng: 8.215 },
  kreyenbrueck: { name: 'Kreyenbrück gardens', region: 'Oldenburg (city)', lat: 53.116, lng: 8.205 },
  ohmstede: { name: 'Ohmstede gardens', region: 'Oldenburg (city)', lat: 53.162, lng: 8.245 },
  wildenloh: { name: 'Wildenloh', region: 'Ammerland', lat: 53.146, lng: 8.105 },
  ipwege: { name: 'Ipweger Moor', region: 'Ammerland', lat: 53.218, lng: 8.248 },
  zwischenahn: { name: 'Zwischenahner Meer', region: 'Ammerland', lat: 53.196, lng: 8.012 },
  barnefuehr: { name: 'Barneführer Holz', region: 'Oldenburg district', lat: 53.069, lng: 8.199 },
  pestrup: { name: 'Pestruper Gräberfeld heath', region: 'Oldenburg district', lat: 52.8935, lng: 8.444 },
} satisfies Record<string, Site>

export type SiteKey = keyof typeof SITES

type Row = [date: string, species: string, site: SiteKey, observer: string, notes: string]

const ROWS: Row[] = [
  ['2025-12-06', 'european-robin', 'schlossgarten', 'fieldnotes_ol', 'Singing from a holly by the palace pond in the early afternoon.'],
  ['2025-12-14', 'grey-heron', 'hunteOsternburg', 'hunte_walker', 'Standing on the bank opposite the harbour, fishing in the shallows.'],
  ['2025-12-20', 'eurasian-blue-tit', 'ohmstede', 'garden_counts', 'Two birds at a feeder together with great tits.'],
  ['2026-01-04', 'common-buzzard', 'huntewiesen', 'birding_ammerland', 'Perched on a fence post along the dyke path.'],
  ['2026-01-11', 'great-spotted-woodpecker', 'eversten', 'k.janssen', 'Drumming on a dead oak limb near the main path.'],
  ['2026-01-25', 'red-squirrel', 'botanischer', 's.meyer', 'Feeding on pine cones below the conifer collection.'],
  ['2026-02-08', 'common-kingfisher', 'haaren', 'j.oltmanns', 'Flew low upstream and perched on an overhanging willow.'],
  ['2026-02-15', 'great-spotted-woodpecker', 'schlossgarten', 'fieldnotes_ol', 'A pair drumming in alternation.'],
  ['2026-02-22', 'roe-deer', 'wildenloh', 'a.devries', 'Three animals at the forest edge at dusk.'],
  ['2026-02-28', 'brimstone', 'botanischer', 's.meyer', 'First butterfly of the year on a sunny afternoon.'],
  ['2026-03-07', 'common-frog', 'dobbenteich', 'garden_counts', 'Fresh spawn clumps in the shallow north corner.'],
  ['2026-03-14', 'white-stork', 'huntewiesen', 'birding_ammerland', 'First stork of the season back on the meadows.'],
  ['2026-03-18', 'marsh-marigold', 'haaren', 'j.oltmanns', 'Flowering along a wet ditch beside the cycle path.'],
  ['2026-03-22', 'peacock-butterfly', 'ohmstede', 'garden_counts', 'Basking on a south-facing wall.'],
  ['2026-03-29', 'wood-anemone', 'eversten', 'k.janssen', 'A dense carpet under beech and oak.'],
  ['2026-03-31', 'smooth-newt', 'dobbenteich', 'school_group_a', 'Crested male seen during a pond survey.'],
  ['2026-04-05', 'buff-tailed-bumblebee', 'botanischer', 's.meyer', 'Queen searching the ground for a nest site.'],
  ['2026-04-11', 'wood-anemone', 'barnefuehr', 'b.fischer', 'Flowering widely along the stream valley.'],
  ['2026-04-12', 'eurasian-skylark', 'huntewiesen', 'hunte_walker', 'Several birds singing over the grazed meadows.'],
  ['2026-04-19', 'white-stork', 'bornhorsterSee', 'birding_ammerland', 'Two storks feeding together at the reed edge.'],
  ['2026-04-25', 'seven-spot-ladybird', 'ohmstede', 'garden_counts', 'On nettles with aphids.'],
  ['2026-04-28', 'european-hedgehog', 'kreyenbrueck', 'nightwatch_bats', 'Crossing a garden lawn shortly after dark.'],
  ['2026-05-02', 'english-oak', 'eversten', 'k.janssen', 'Fresh leaves and catkins on an old oak.'],
  ['2026-05-09', 'common-cottongrass', 'ipwege', 'moorkind', 'Large stand in seed in a rewetted section.'],
  ['2026-05-16', 'yellow-iris', 'kuestenkanal', 'j.oltmanns', 'Flowering along the canal margin.'],
  ['2026-05-17', 'eurasian-blue-tit', 'schlossgarten', 'fieldnotes_ol', 'Carrying caterpillars to a nest box.'],
  ['2026-05-23', 'common-pipistrelle', 'hunteOsternburg', 'nightwatch_bats', 'Several hunting over the water, recorded on a bat detector.'],
  ['2026-05-24', 'smooth-newt', 'botanischer', 'school_group_a', 'Seen in the garden pond during a class visit.'],
  ['2026-05-30', 'roe-deer', 'barnefuehr', 'b.fischer', 'A doe grazing in a clearing.'],
  ['2026-06-06', 'stag-beetle', 'barnefuehr', 'b.fischer', 'Male in flight at dusk near old oaks.'],
  ['2026-06-07', 'emperor-dragonfly', 'bornhorsterSee', 'a.devries', 'Male patrolling the open water.'],
  ['2026-06-13', 'round-leaved-sundew', 'ipwege', 'moorkind', 'Dozens of rosettes on wet moss, several holding prey.'],
  ['2026-06-14', 'yellow-iris', 'haaren', 'j.oltmanns', 'Clumps in flower by the footbridge.'],
  ['2026-06-20', 'white-stork', 'huntewiesen', 'hunte_walker', 'Adult carrying nest material.'],
  ['2026-06-21', 'buff-tailed-bumblebee', 'pestrup', 'heath_walks', 'Workers on bramble flowers.'],
  ['2026-06-27', 'red-fox', 'huntewiesen', 'a.devries', 'Hunting voles in freshly mown grass.'],
  ['2026-06-28', 'european-hedgehog', 'ohmstede', 'garden_counts', 'Adult with two young near the compost heap.'],
  ['2026-07-04', 'emperor-dragonfly', 'zwischenahn', 'birding_ammerland', 'Female laying eggs in floating vegetation.'],
  ['2026-07-05', 'peacock-butterfly', 'huntewiesen', 'hunte_walker', 'Fresh adults on thistles.'],
  ['2026-07-11', 'common-kingfisher', 'hunteOsternburg', 'hunte_walker', 'Fishing from a mooring post.'],
  ['2026-07-18', 'round-leaved-sundew', 'ipwege', 'moorkind', 'In flower on the wettest hummocks.'],
  ['2026-07-19', 'grey-heron', 'zwischenahn', 'birding_ammerland', 'Hunting in the reeds near the jetty.'],
  ['2026-07-25', 'common-pipistrelle', 'schlossgarten', 'nightwatch_bats', 'Bat walk count, many passes along the pond.'],
  ['2026-07-26', 'seven-spot-ladybird', 'pestrup', 'heath_walks', 'Larvae and adults on broom.'],
  ['2026-08-02', 'common-heather', 'pestrup', 'heath_walks', 'Heath beginning to flower.'],
  ['2026-08-08', 'eurasian-otter', 'hunteTweelbaeke', 'hunte_walker', 'Tracks and droppings on a sandbank. Identified from field signs only.'],
  ['2026-08-15', 'common-heather', 'pestrup', 'b.fischer', 'In full flower across the heath.'],
  ['2026-08-16', 'common-buzzard', 'wildenloh', 'a.devries', 'Juvenile calling from the forest edge.'],
  ['2026-08-22', 'eurasian-skylark', 'pestrup', 'heath_walks', 'One bird still singing late in the season.'],
  ['2026-08-29', 'grey-heron', 'hunteTweelbaeke', 'hunte_walker', 'Two birds on the far bank.'],
  ['2026-09-05', 'red-squirrel', 'schlossgarten', 'fieldnotes_ol', 'Burying beech nuts in the lawn.'],
  ['2026-09-12', 'brimstone', 'wildenloh', 'a.devries', 'Feeding on knapweed at the forest edge.'],
  ['2026-09-19', 'english-oak', 'barnefuehr', 'b.fischer', 'A heavy acorn crop this year.'],
  ['2026-09-26', 'common-frog', 'ipwege', 'moorkind', 'Young frogs in wet grass along the moor path.'],
  ['2026-10-03', 'european-hedgehog', 'kreyenbrueck', 'nightwatch_bats', 'Foraging in leaf litter.'],
  ['2026-10-10', 'roe-deer', 'huntewiesen', 'hunte_walker', 'Group of five on the meadows at dawn.'],
  ['2026-10-17', 'red-fox', 'eversten', 'k.janssen', 'Crossing the path in the late afternoon.'],
  ['2026-11-07', 'european-robin', 'botanischer', 's.meyer', 'Following a gardener raking the beds.'],
  ['2026-11-14', 'common-buzzard', 'huntewiesen', 'birding_ammerland', 'Three birds soaring over the reserve.'],
  ['2026-11-21', 'eurasian-blue-tit', 'eversten', 'school_group_a', 'In a mixed flock with long-tailed tits.'],
  ['2026-11-28', 'great-spotted-woodpecker', 'ohmstede', 'garden_counts', 'At the fat-ball feeder.'],
]

/** Small deterministic offset so records at one site do not stack. */
function jitter(i: number): [number, number] {
  const a = Math.sin(i * 12.9898) * 43758.5453
  const b = Math.sin(i * 78.233) * 12543.1234
  return [((a - Math.floor(a)) - 0.5) * 0.004, ((b - Math.floor(b)) - 0.5) * 0.006]
}

export const SAMPLE_OBSERVATIONS: Observation[] = ROWS.map(([date, slug, siteKey, observer, notes], i) => {
  const sp = SPECIES_BY_SLUG[slug]
  const site = SITES[siteKey]
  const [dLat, dLng] = jitter(i + 1)
  return {
    id: `sample-${String(i + 1).padStart(3, '0')}`,
    source: 'sample',
    speciesSlug: slug,
    speciesName: sp.commonName,
    category: sp.category,
    date,
    lat: +(site.lat + dLat).toFixed(5),
    lng: +(site.lng + dLng).toFixed(5),
    place: site.name,
    observer,
    notes,
  }
})

export const SITE_REGION: Record<string, Site['region']> = Object.fromEntries(
  Object.values(SITES).map((s) => [s.name, s.region]),
)

export const OLDENBURG_CENTER: [number, number] = [53.143, 8.214]
