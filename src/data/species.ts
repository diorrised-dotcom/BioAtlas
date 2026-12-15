import type { Species } from '../types'

/**
 * Species reference list for the prototype. Every species here occurs in
 * north-west Germany. Descriptions are written for BioAtlas; IUCN categories
 * are global assessments and should be re-checked against the Red List
 * before any public release.
 */
export const SPECIES: Species[] = [
  // Birds
  {
    slug: 'european-robin', commonName: 'European robin', commonNameDe: 'Rotkehlchen', scientificName: 'Erithacus rubecula',
    category: 'birds', habitats: ['woodland', 'gardens'], iucn: 'LC', season: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    summary: 'A small, round songbird with an orange face and breast. Robins sing through the winter, and both sexes hold territories.',
    habitatNote: 'Woodland edges, hedges, parks and gardens with shrubby cover. Common across Oldenburg year round.',
    identification: 'Orange from forehead to breast, edged in blue-grey; olive-brown back. Upright stance, flicks its wings and tail.',
  },
  {
    slug: 'white-stork', commonName: 'White stork', commonNameDe: 'Weißstorch', scientificName: 'Ciconia ciconia',
    category: 'birds', habitats: ['grassland', 'wetland'], iucn: 'LC', season: [3, 4, 5, 6, 7, 8],
    summary: 'A large wading bird that nests on rooftops, poles and platforms. Storks return from Africa in spring and feed on wet meadows.',
    habitatNote: 'Damp grassland and river floodplains such as the Hunte and Wesermarsch meadows, nesting in nearby villages.',
    identification: 'White body with black flight feathers, long red bill and red legs. Flies with neck outstretched.',
  },
  {
    slug: 'common-kingfisher', commonName: 'Common kingfisher', commonNameDe: 'Eisvogel', scientificName: 'Alcedo atthis',
    category: 'birds', habitats: ['water'], iucn: 'LC', season: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    summary: 'A sparrow-sized bird that dives for small fish from a perch over clear, slow water. Usually seen as a blue flash low over a river.',
    habitatNote: 'Rivers, canals and ponds with steep earth banks for nesting burrows. Hard winters reduce local numbers.',
    identification: 'Electric blue back, orange underparts, long dagger bill. Call is a sharp, high whistle in flight.',
  },
  {
    slug: 'grey-heron', commonName: 'Grey heron', commonNameDe: 'Graureiher', scientificName: 'Ardea cinerea',
    category: 'birds', habitats: ['water', 'wetland', 'grassland'], iucn: 'LC', season: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    summary: 'A tall, patient hunter that stands motionless in shallow water or on fields, waiting for fish, frogs and voles.',
    habitatNote: 'Riverbanks, ditches, lakes and wet grassland. Nests in colonies in tall trees.',
    identification: 'Grey back, white neck, black stripe above the eye. Flies with neck folded back and slow, deep wingbeats.',
  },
  {
    slug: 'eurasian-blue-tit', commonName: 'Eurasian blue tit', commonNameDe: 'Blaumeise', scientificName: 'Cyanistes caeruleus',
    category: 'birds', habitats: ['woodland', 'gardens'], iucn: 'LC', season: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    summary: 'An agile little tit that hangs upside down to search twigs for caterpillars. A regular at garden feeders and nest boxes.',
    habitatNote: 'Deciduous woodland, parks and gardens; breeding is timed to the spring peak of oak caterpillars.',
    identification: 'Blue cap, wings and tail, yellow belly, white cheeks with a dark eye stripe.',
  },
  {
    slug: 'great-spotted-woodpecker', commonName: 'Great spotted woodpecker', commonNameDe: 'Buntspecht', scientificName: 'Dendrocopos major',
    category: 'birds', habitats: ['woodland', 'gardens'], iucn: 'LC', season: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    summary: 'The most widespread woodpecker in Germany. In late winter it drums rapidly on dead branches to mark its territory.',
    habitatNote: 'Any woodland with old or dead trees, including city parks such as the Oldenburg Schlossgarten.',
    identification: 'Black and white with large white shoulder patches and red under the tail; males have a red nape patch.',
  },
  {
    slug: 'common-buzzard', commonName: 'Common buzzard', commonNameDe: 'Mäusebussard', scientificName: 'Buteo buteo',
    category: 'birds', habitats: ['grassland', 'woodland'], iucn: 'LC', season: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    summary: 'The most common bird of prey in Germany, often seen soaring in circles or perched on fence posts beside roads.',
    habitatNote: 'Farmland mosaics of fields, hedgerows and small woods, where it hunts voles.',
    identification: 'Broad rounded wings and a short fanned tail. Plumage varies from pale to dark brown. Mewing call.',
  },
  {
    slug: 'eurasian-skylark', commonName: 'Eurasian skylark', commonNameDe: 'Feldlerche', scientificName: 'Alauda arvensis',
    category: 'birds', habitats: ['grassland'], iucn: 'LC', season: [2, 3, 4, 5, 6, 7, 8, 9],
    summary: 'A streaky brown bird known for its long song delivered while hovering high over open fields. Numbers have fallen with intensive farming.',
    habitatNote: 'Open arable land, meadows and heath with low vegetation and few trees.',
    identification: 'Brown and streaked with a short crest; white edges to the tail. Best found by its continuous song overhead.',
  },
  // Insects
  {
    slug: 'peacock-butterfly', commonName: 'Peacock butterfly', commonNameDe: 'Tagpfauenauge', scientificName: 'Aglais io',
    category: 'insects', habitats: ['gardens', 'grassland', 'woodland'], iucn: 'LC', season: [3, 4, 5, 7, 8, 9],
    summary: 'A large butterfly with eyespots that startle predators. Adults hibernate in sheds and hollow trees and appear on the first warm days.',
    habitatNote: 'Gardens, woodland rides and meadows. Caterpillars feed on stinging nettle.',
    identification: 'Deep red wings with four blue, yellow and black eyespots. Undersides are almost black, like a dead leaf.',
  },
  {
    slug: 'buff-tailed-bumblebee', commonName: 'Buff-tailed bumblebee', commonNameDe: 'Dunkle Erdhummel', scientificName: 'Bombus terrestris',
    category: 'insects', habitats: ['gardens', 'grassland'], iucn: 'LC', season: [3, 4, 5, 6, 7, 8, 9, 10],
    summary: 'One of the first bumblebees of spring, when large queens search for nest sites in old mouse burrows. An important crop pollinator.',
    habitatNote: 'Almost anywhere with flowers: gardens, parks, field margins and road verges.',
    identification: 'Two yellow bands, one across the collar and one on the abdomen. Queens have a buff tail tip; workers often white.',
  },
  {
    slug: 'seven-spot-ladybird', commonName: 'Seven-spot ladybird', commonNameDe: 'Siebenpunkt-Marienkäfer', scientificName: 'Coccinella septempunctata',
    category: 'insects', habitats: ['gardens', 'grassland'], iucn: 'LC', season: [3, 4, 5, 6, 7, 8, 9, 10],
    summary: 'A familiar beetle and a hungry predator of aphids, both as adult and larva. It overwinters in leaf litter and grass tussocks.',
    habitatNote: 'Gardens, meadows, hedgerows and crops wherever aphids are found.',
    identification: 'Red wing cases with seven black spots, three on each side and one shared across the middle.',
  },
  {
    slug: 'emperor-dragonfly', commonName: 'Emperor dragonfly', commonNameDe: 'Große Königslibelle', scientificName: 'Anax imperator',
    category: 'insects', habitats: ['water', 'wetland'], iucn: 'LC', season: [5, 6, 7, 8],
    summary: 'One of the largest dragonflies in Europe. Males patrol ponds for long periods and rarely settle.',
    habitatNote: 'Large ponds, lakes and slow ditches with rich vegetation, including garden ponds.',
    identification: 'Apple-green thorax; the male has a sky-blue abdomen with a black stripe down the middle.',
  },
  {
    slug: 'stag-beetle', commonName: 'Stag beetle', commonNameDe: 'Hirschkäfer', scientificName: 'Lucanus cervus',
    category: 'insects', habitats: ['woodland', 'gardens'], iucn: 'NT', season: [6, 7],
    summary: 'The largest beetle in Germany. Larvae spend several years in decaying oak wood before adults emerge for a few weeks of summer.',
    habitatNote: 'Old oak woodland and parks with dead wood left in place. Protected in the EU under the Habitats Directive.',
    identification: 'Males up to 8 cm with large antler-like jaws; females smaller with short jaws. Flies on warm June evenings.',
  },
  {
    slug: 'brimstone', commonName: 'Common brimstone', commonNameDe: 'Zitronenfalter', scientificName: 'Gonepteryx rhamni',
    category: 'insects', habitats: ['woodland', 'gardens'], iucn: 'LC', season: [2, 3, 4, 5, 7, 8],
    summary: 'Often the first butterfly of the year. Adults live for up to a year and overwinter in the open, among evergreen leaves.',
    habitatNote: 'Woodland edges and hedges with buckthorn or alder buckthorn, the food plants of its caterpillars.',
    identification: 'Leaf-shaped wings with pointed tips; males sulphur yellow, females pale green-white. Always rests with wings closed.',
  },
  // Plants
  {
    slug: 'common-heather', commonName: 'Common heather', commonNameDe: 'Besenheide', scientificName: 'Calluna vulgaris',
    category: 'plants', habitats: ['grassland', 'wetland'], iucn: 'LC', season: [8, 9],
    summary: 'The low evergreen shrub that colours the heaths of northern Germany purple in late summer. Kept open by grazing and cutting.',
    habitatNote: 'Dry sandy heath and the drier edges of raised bogs on poor, acidic soils.',
    identification: 'Tiny scale-like leaves in four rows; spikes of small pink to purple bell flowers.',
  },
  {
    slug: 'round-leaved-sundew', commonName: 'Round-leaved sundew', commonNameDe: 'Rundblättriger Sonnentau', scientificName: 'Drosera rotundifolia',
    category: 'plants', habitats: ['wetland'], iucn: 'LC', season: [6, 7, 8],
    summary: 'A small carnivorous plant that catches insects on sticky, glistening hairs. It gains nitrogen that the bog cannot provide.',
    habitatNote: 'Wet, open sphagnum moss in raised bogs and moor remnants such as those north of Oldenburg.',
    identification: 'A flat rosette of round red leaves fringed with gland-tipped hairs; small white flowers on a tall stalk.',
  },
  {
    slug: 'common-cottongrass', commonName: 'Common cottongrass', commonNameDe: 'Schmalblättriges Wollgras', scientificName: 'Eriophorum angustifolium',
    category: 'plants', habitats: ['wetland'], iucn: 'LC', season: [5, 6],
    summary: 'A sedge whose seed heads turn wet moorland white in early summer. A good sign of a bog that still holds water.',
    habitatNote: 'Waterlogged peat, bog pools and rewetted moorland.',
    identification: 'Several drooping tufts of white cotton per stem; narrow grass-like leaves.',
  },
  {
    slug: 'english-oak', commonName: 'English oak', commonNameDe: 'Stieleiche', scientificName: 'Quercus robur',
    category: 'plants', habitats: ['woodland', 'gardens'], iucn: 'LC', season: [4, 5, 9, 10],
    summary: 'A long-lived tree that supports more insect species than almost any other native tree in Germany. Old oaks are habitats in their own right.',
    habitatNote: 'Mixed woodland, hedgerows and parkland; widespread on the sandy Geest around Oldenburg.',
    identification: 'Lobed leaves with very short stalks; acorns carried on long stalks, which gives the tree its German name.',
  },
  {
    slug: 'marsh-marigold', commonName: 'Marsh marigold', commonNameDe: 'Sumpfdotterblume', scientificName: 'Caltha palustris',
    category: 'plants', habitats: ['wetland', 'water'], iucn: 'LC', season: [3, 4, 5],
    summary: 'A bright spring flower of wet places, in bloom before most meadow plants. It has declined with the draining of wet grassland.',
    habitatNote: 'Wet meadows, ditches, alder woods and the margins of streams.',
    identification: 'Glossy heart-shaped leaves and large golden-yellow cup flowers with five petal-like sepals.',
  },
  {
    slug: 'wood-anemone', commonName: 'Wood anemone', commonNameDe: 'Buschwindröschen', scientificName: 'Anemonoides nemorosa',
    category: 'plants', habitats: ['woodland'], iucn: 'LC', season: [3, 4, 5],
    summary: 'A spring flower that carpets deciduous woods before the canopy closes. It spreads very slowly, so large carpets indicate old woodland.',
    habitatNote: 'Old deciduous woods and shady hedgebanks such as Eversten Holz.',
    identification: 'White star-shaped flowers, often tinged pink, held above a ring of three deeply divided leaves.',
  },
  {
    slug: 'yellow-iris', commonName: 'Yellow iris', commonNameDe: 'Sumpf-Schwertlilie', scientificName: 'Iris pseudacorus',
    category: 'plants', habitats: ['water', 'wetland'], iucn: 'LC', season: [5, 6, 7],
    summary: 'A tall iris of riverbanks and ditches. Its dense roots help stabilise banks and filter nutrients from the water.',
    habitatNote: 'Shallow water at the edges of rivers, ponds and drainage ditches.',
    identification: 'Sword-shaped leaves up to a metre tall; large yellow flowers with drooping outer petals.',
  },
  // Wildlife
  {
    slug: 'red-squirrel', commonName: 'Red squirrel', commonNameDe: 'Eichhörnchen', scientificName: 'Sciurus vulgaris',
    category: 'wildlife', habitats: ['woodland', 'gardens'], iucn: 'LC', season: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    summary: 'The only native squirrel in Germany. It buries nuts and seeds in autumn and builds round nests of twigs, called dreys, in tree forks.',
    habitatNote: 'Coniferous and mixed woodland, parks and large gardens with mature trees.',
    identification: 'Russet to dark brown with a bushy tail and ear tufts in winter. Coat colour varies widely in Germany.',
  },
  {
    slug: 'european-hedgehog', commonName: 'European hedgehog', commonNameDe: 'Braunbrustigel', scientificName: 'Erinaceus europaeus',
    category: 'wildlife', habitats: ['gardens', 'grassland', 'woodland'], iucn: 'NT', season: [4, 5, 6, 7, 8, 9, 10],
    summary: 'A nocturnal insect eater that travels up to two kilometres a night. Gaps under garden fences help it move between gardens.',
    habitatNote: 'Gardens, parks, hedgerows and woodland edges; hibernates from late autumn to spring.',
    identification: 'Covered in brown and cream spines, rolls into a ball when threatened. Often heard snuffling before it is seen.',
  },
  {
    slug: 'roe-deer', commonName: 'Roe deer', commonNameDe: 'Reh', scientificName: 'Capreolus capreolus',
    category: 'wildlife', habitats: ['woodland', 'grassland'], iucn: 'LC', season: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    summary: 'A small, shy deer that feeds at dawn and dusk on field edges. Bucks grow short antlers each year and shed them in late autumn.',
    habitatNote: 'Farmland with copses and hedges, woodland edges and clearings.',
    identification: 'Red-brown in summer, grey-brown in winter, with a white rump patch and no visible tail.',
  },
  {
    slug: 'red-fox', commonName: 'Red fox', commonNameDe: 'Rotfuchs', scientificName: 'Vulpes vulpes',
    category: 'wildlife', habitats: ['woodland', 'grassland', 'gardens'], iucn: 'LC', season: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    summary: 'An adaptable predator found from forests to city centres. Cubs are born in spring in an earth dug into a bank.',
    habitatNote: 'Farmland, woodland and towns; often seen crossing fields at dusk.',
    identification: 'Orange-red coat, white chest and a long bushy tail with a white tip; black backs to the ears.',
  },
  {
    slug: 'common-frog', commonName: 'Common frog', commonNameDe: 'Grasfrosch', scientificName: 'Rana temporaria',
    category: 'wildlife', habitats: ['water', 'wetland', 'gardens'], iucn: 'LC', season: [2, 3, 4, 5, 6, 7, 8, 9, 10],
    summary: 'One of the first amphibians to breed in spring, laying clumps of spawn in shallow ponds. Spends summer in damp vegetation.',
    habitatNote: 'Ponds, ditches and wet meadows for breeding; gardens and woodland for the rest of the year.',
    identification: 'Smooth olive to brown skin with a dark patch behind the eye; long hind legs.',
  },
  {
    slug: 'eurasian-otter', commonName: 'Eurasian otter', commonNameDe: 'Fischotter', scientificName: 'Lutra lutra',
    category: 'wildlife', habitats: ['water', 'wetland'], iucn: 'NT', season: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    summary: 'A semi-aquatic hunter that has been returning to rivers in Lower Saxony after decades of decline. Rarely seen; usually recorded by its tracks and droppings.',
    habitatNote: 'Clean rivers and lakes with dense bankside cover and plenty of fish.',
    identification: 'Long body, thick tapering tail, webbed feet. Swims low in the water with only the head showing.',
  },
  {
    slug: 'common-pipistrelle', commonName: 'Common pipistrelle', commonNameDe: 'Zwergfledermaus', scientificName: 'Pipistrellus pipistrellus',
    category: 'wildlife', habitats: ['gardens', 'woodland', 'water'], iucn: 'LC', season: [4, 5, 6, 7, 8, 9, 10],
    summary: 'A tiny bat that weighs about five grams and can eat thousands of midges in a night. Roosts in buildings.',
    habitatNote: 'Towns, gardens, parks and riversides; hunts along tree lines and over water at dusk.',
    identification: 'Very small with a fast, jerky flight. Echolocation calls peak around 45 kHz on a bat detector.',
  },
  {
    slug: 'smooth-newt', commonName: 'Smooth newt', commonNameDe: 'Teichmolch', scientificName: 'Lissotriton vulgaris',
    category: 'wildlife', habitats: ['water', 'gardens', 'wetland'], iucn: 'LC', season: [3, 4, 5, 6],
    summary: 'The most widespread newt in Germany. Adults return to ponds in early spring, where males court females with a tail-waving display.',
    habitatNote: 'Small fish-free ponds, ditches and garden ponds; damp cover under logs and stones on land.',
    identification: 'Small and brown with a spotted orange belly; breeding males grow a wavy crest along back and tail.',
  },
]

export const SPECIES_BY_SLUG = Object.fromEntries(SPECIES.map((s) => [s.slug, s])) as Record<string, Species>

export function findSpeciesByName(name: string): Species | undefined {
  const n = name.trim().toLowerCase()
  if (!n) return undefined
  return SPECIES.find(
    (s) => s.commonName.toLowerCase() === n || s.scientificName.toLowerCase() === n || s.commonNameDe.toLowerCase() === n,
  )
}
