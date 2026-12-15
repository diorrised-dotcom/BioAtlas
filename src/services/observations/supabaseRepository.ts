import type { ObservationRepository } from './repository'

/**
 * Planned Supabase implementation, not active in the prototype.
 *
 * Intended schema (Postgres + PostGIS):
 *   observations (
 *     id uuid primary key default gen_random_uuid(),
 *     user_id uuid references auth.users not null,
 *     species_name text not null,
 *     gbif_taxon_key integer,          -- from the GBIF species match
 *     category text check (category in ('birds','insects','plants','wildlife')),
 *     observed_on date not null,
 *     location geography(point, 4326) not null,
 *     notes text,
 *     photo_path text,                 -- Supabase Storage object
 *     status text default 'unverified' -- unverified | community | expert
 *   )
 *   Row level security: anyone may read verified rows; users write their own.
 *
 * To activate: add @supabase/supabase-js, set VITE_SUPABASE_URL and
 * VITE_SUPABASE_ANON_KEY, implement the methods below and switch
 * VITE_DATA_BACKEND to "supabase".
 */
export function createSupabaseRepository(): ObservationRepository {
  throw new Error('The Supabase backend is not configured in this prototype. Set VITE_DATA_BACKEND=local.')
}
