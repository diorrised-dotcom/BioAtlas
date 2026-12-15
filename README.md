# BioAtlas

**Mapping biodiversity. Connecting communities. Protecting Europe's ecosystems.**

**Live demo:** https://meek-tapioca-8c08f2.netlify.app

Built with React 19, TypeScript, Tailwind CSS and Leaflet; integrates the GBIF and Wikimedia APIs; deployed on Netlify.

BioAtlas is a prototype of a European citizen-science and biodiversity intelligence platform. People record the plants and animals they see; the platform places every record on a shared map, links it to a species reference, and reports what a region has recorded. The prototype starts in Oldenburg, Lower Saxony.

## Run it

Double-click **Start BioAtlas.cmd** (Windows). It installs dependencies on first run and opens the site at http://localhost:5173.

Or, with Node.js 20 or newer:

```bash
npm install
npm run dev        # development server
npm run build      # type-check and production build into dist/
npm run preview    # serve the production build
```

## What is in the prototype

| Page | Route | What it does |
| --- | --- | --- |
| Home | `/` | Mission, demonstration figures, a live map of the sample records, how it works, featured sightings |
| Biodiversity map | `/map` | Leaflet + OpenStreetMap; category markers, search, category filters, legend, observation popups with photo, date and notes. Filters live in the URL |
| Species explorer | `/species` | 29 species of north-west Germany; search by common, Latin or German name; filter by category and habitat |
| Species profile | `/species/:slug` | Photo, names, habitat, identification, season, IUCN status, **live GBIF record counts**, sample records on a map |
| Contribute | `/contribute` | Photo upload (resized in the browser), species name with matching, category, date, map location picker or GPS, notes; validation; confirmation |
| Impact dashboard | `/dashboard` | Totals, monthly trend, category small multiples, category breakdown, contributors, a 2 km coverage grid, regions and sites; **live GBIF counts for the same area**, kept separate |
| About | `/about` | Mission, the five pillars, audiences, architecture status, roadmap, what the prototype is not |

Interface strings switch between English and German (footer).

## Data honesty

- **Sample data.** The 61 observations in `src/data/observations.ts` are invented for demonstration. The sites are real places around Oldenburg and each species occurs there in season, but no record was actually made. They are labelled "Sample data" wherever they appear and must never be published as records.
- **Your records.** Observations submitted in the prototype are stored only in the browser (`localStorage`). Nothing is uploaded.
- **Real data.** Counts labelled "Live from GBIF" are fetched at page load from the public GBIF occurrence API and are real published records.
- **No claims.** The prototype claims no partnerships, endorsements or funding, and trains no AI model.

## Architecture

```
src/
  components/   layout (header, footer), map (Leaflet map, markers, location picker), charts (SVG), ui
  data/         species reference, categories, sample observations, photo credits
  hooks/        useObservations: sample data plus the user's stored records
  i18n/         message catalogue (en, de) and provider
  lib/          statistics, formatting, image resizing
  pages/        one file per route, lazy-loaded
  services/
    observations/   ObservationRepository interface; local implementation; Supabase stub with schema
    gbif.ts         GBIF species match and occurrence counts (live)
    identification.ts   interface for a future photo identification service (not connected)
```

Stack: React 19, TypeScript, Tailwind CSS 4, Leaflet with react-leaflet, OpenStreetMap tiles, React Router. Charts are hand-written SVG, no chart library.

### Integration path

| Integration | State | Where |
| --- | --- | --- |
| Supabase auth and Postgres/PostGIS | Interface and schema drafted | `services/observations/supabaseRepository.ts`, `.env.example` |
| GBIF occurrence data | Working, read-only | `services/gbif.ts` |
| Publishing verified records to GBIF | Planned (via an IPT or GBIF registry) | |
| Species identification API | Interface only | `services/identification.ts` |
| Multilingual | Interface strings in en/de; page copy next | `i18n/` |
| External environmental datasets | Planned (protected areas, land cover) | |

To switch storage to Supabase: add `@supabase/supabase-js`, implement `createSupabaseRepository()`, set the variables from `.env.example`, and set `VITE_DATA_BACKEND=supabase`. No page code changes.

## Credits

- Map tiles and data: © OpenStreetMap contributors.
- Occurrence counts: GBIF.org.
- Photographs: Wikimedia Commons, hotlinked under their CC licences; each photographer and licence is credited beside the image (`src/data/photos.ts`). Opening photograph: *NSG Bornhorster Huntewiesen (Oldenburg, Nov. 2023)* by JoachimKohler-HB, CC BY-SA 4.0.
- Icons: Lucide (ISC). Type: Prata and Manrope (Google Fonts, OFL).

Before a public release, replace hotlinked photographs with licensed copies or the project's own photography, and re-check the IUCN categories against the Red List.
