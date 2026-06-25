// =============================================================================

import { z } from "zod";
import type {
  TMDB_WATCH_PROVIDER_LIST_TYPE,
  TMDB_WATCH_PROVIDER_REGION_TYPE,
  TMDB_WATCH_PROVIDER_REGIONS_TYPE,
  TMDB_WATCH_PROVIDER_TYPE,
  TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE,
} from "../type/TMDB_WATCH_PROVIDER_TYPE";

// =============================================================================

// Zod schema for `TMDB_WATCH_PROVIDER_TYPE`. A single
// watch-provider record. `display_priorities` is optional
// (present on catalogue entries, absent on per-title
// entries) and `logo_path` may be null on per-title entries.
const TMDB_WATCH_PROVIDER_TYPE_Z_CONST = z.object({
  display_priorities: z.record(z.string(), z.number()).optional(),
  display_priority: z.number(),
  logo_path: z.string().nullable(),
  provider_name: z.string(),
  provider_id: z.number(),
}) satisfies z.ZodType<TMDB_WATCH_PROVIDER_TYPE>;

// Zod schema for `TMDB_WATCH_PROVIDER_REGION_TYPE`. A
// single country block on a watch-provider response. The
// country code is the map key in the outer `results` object,
// not a field on the per-country object itself.
const TMDB_WATCH_PROVIDER_REGION_TYPE_Z_CONST = z.object({
  link: z.string(),
  flatrate: z.array(TMDB_WATCH_PROVIDER_TYPE_Z_CONST).optional(),
  rent: z.array(TMDB_WATCH_PROVIDER_TYPE_Z_CONST).optional(),
  buy: z.array(TMDB_WATCH_PROVIDER_TYPE_Z_CONST).optional(),
  free: z.array(TMDB_WATCH_PROVIDER_TYPE_Z_CONST).optional(),
  ads: z.array(TMDB_WATCH_PROVIDER_TYPE_Z_CONST).optional(),
}) satisfies z.ZodType<TMDB_WATCH_PROVIDER_REGION_TYPE>;

// Zod schema for `TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE`.
// The `/movie/{id}/watch/providers` and TV equivalent
// response — keyed by country code.
export const TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE_Z_CONST = z.object({
  id: z.number(),
  results: z.record(z.string(), TMDB_WATCH_PROVIDER_REGION_TYPE_Z_CONST),
}) satisfies z.ZodType<TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE>;

// Zod schema for `TMDB_WATCH_PROVIDER_LIST_TYPE`. The
// `GET /watch/providers/{movie|tv}` response — the flat
// catalogue of providers.
export const TMDB_WATCH_PROVIDER_LIST_TYPE_Z_CONST = z.object({
  results: z.array(TMDB_WATCH_PROVIDER_TYPE_Z_CONST),
}) satisfies z.ZodType<TMDB_WATCH_PROVIDER_LIST_TYPE>;

// Zod schema for `TMDB_WATCH_PROVIDER_REGIONS_TYPE`. The
// `GET /watch/providers/regions` response.
export const TMDB_WATCH_PROVIDER_REGIONS_TYPE_Z_CONST = z.object({
  results: z.array(
    z.object({
      iso_3166_1: z.string(),
      english_name: z.string(),
      native_name: z.string(),
    }),
  ),
}) satisfies z.ZodType<TMDB_WATCH_PROVIDER_REGIONS_TYPE>;

// =============================================================================
