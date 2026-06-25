// =============================================================================

import { z } from "zod";
import { TMDB_TV_EPISODE_TYPE_Z_CONST } from "./ZOD_TMDB_TV_SEASON_TYPE";
import { TMDB_GENRES_TYPE_Z_CONST } from "./ZOD_TMDB_GENRE_TYPE";
import { TMDB_PRODUCTION_COMPANIES_TYPE_Z_CONST } from "./ZOD_TMDB_PRODUCTION_COMPANY_TYPE";
import { TMDB_PRODUCTION_COUNTRIES_TYPE_Z_CONST } from "./ZOD_TMDB_PRODUCTION_COUNTRY_TYPE";
import { TMDB_SPOKEN_LANGUAGES_TYPE_Z_CONST } from "./ZOD_TMDB_SPOKEN_LANGUAGE_TYPE";
import { TMDB_TV_NETWORK_TYPE_Z_CONST } from "./ZOD_TMDB_TV_NETWORK_TYPE";
import type { TMDB_TV_DETAILS_TYPE } from "../type/TMDB_TV_DETAILS_TYPE";

// =============================================================================

// Zod schema for `created_by[]` entries on a TV detail. Mirrors
// the inline `TMDB_CREATED_BY_TYPE` from
// `TMDB_TV_DETAILS_TYPE.ts`.
const TMDB_CREATED_BY_TYPE_Z_CONST = z.object({
  id: z.number(),
  credit_id: z.string(),
  name: z.string(),
  gender: z.number(),
  profile_path: z.string().nullable(),
});

// Zod schema for the `seasons[]` summary entries on a TV
// detail. The full season payload (with episodes[]) lives at
// `/tv/{id}/season/{n}` and uses the dedicated
// `TMDB_TV_SEASON_TYPE` schema.
const TMDB_TV_SEASON_SUMMARY_TYPE_Z_CONST = z.object({
  air_date: z.string().nullable(),
  episode_count: z.number(),
  id: z.number(),
  name: z.string(),
  overview: z.string(),
  poster_path: z.string().nullable(),
  season_number: z.number(),
  vote_average: z.number(),
});

// Zod schema for `TMDB_TV_DETAILS_TYPE`. The full canonical
// TV-detail payload returned by `GET /tv/{id}`.
export const TMDB_TV_DETAILS_TYPE_Z_CONST = z.object({
  adult: z.boolean(),
  backdrop_path: z.string().nullable(),
  created_by: z.array(TMDB_CREATED_BY_TYPE_Z_CONST),
  episode_run_time: z.array(z.number()),
  first_air_date: z.string(),
  genres: TMDB_GENRES_TYPE_Z_CONST,
  homepage: z.string(),
  id: z.number(),
  in_production: z.boolean(),
  languages: z.array(z.string()),
  last_air_date: z.string().nullable(),
  last_episode_to_air: TMDB_TV_EPISODE_TYPE_Z_CONST.nullable(),
  name: z.string(),
  next_episode_to_air: TMDB_TV_EPISODE_TYPE_Z_CONST.nullable(),
  networks: z.array(TMDB_TV_NETWORK_TYPE_Z_CONST),
  number_of_episodes: z.number(),
  number_of_seasons: z.number(),
  origin_country: z.array(z.string()),
  original_language: z.string(),
  original_name: z.string(),
  overview: z.string(),
  popularity: z.number(),
  poster_path: z.string().nullable(),
  production_companies: TMDB_PRODUCTION_COMPANIES_TYPE_Z_CONST,
  production_countries: TMDB_PRODUCTION_COUNTRIES_TYPE_Z_CONST,
  seasons: z.array(TMDB_TV_SEASON_SUMMARY_TYPE_Z_CONST),
  spoken_languages: TMDB_SPOKEN_LANGUAGES_TYPE_Z_CONST,
  status: z.string(),
  tagline: z.string(),
  type: z.string(),
  vote_average: z.number(),
  vote_count: z.number(),
}) satisfies z.ZodType<TMDB_TV_DETAILS_TYPE>;

// =============================================================================
