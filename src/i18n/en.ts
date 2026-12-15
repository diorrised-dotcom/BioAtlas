export const en = {
  'nav.map': 'Map',
  'nav.species': 'Species',
  'nav.contribute': 'Contribute',
  'nav.dashboard': 'Impact',
  'nav.about': 'About',
  'nav.menu': 'Menu',
  'nav.close': 'Close',
  'action.exploreMap': 'Explore the map',
  'action.contribute': 'Contribute an observation',
  'home.title': 'Discover the biodiversity around you.',
  'home.lede': 'BioAtlas maps the plants and animals people record across Europe, starting in Oldenburg.',
  'footer.tagline': 'Mapping biodiversity. Connecting communities. Protecting Europe’s ecosystems.',
  'footer.prototype': 'Prototype. Observations shown are sample data unless marked as yours.',
  'footer.language': 'Language',
  'sample.badge': 'Sample data',
  'local.badge': 'Your record, unverified',
} as const

export type MessageKey = keyof typeof en
