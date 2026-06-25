// =============================================================================

import { z } from "zod";
import type {
  TMDB_CONFIGURATION_COUNTRY_TYPE,
  TMDB_CONFIGURATION_JOB_TYPE,
  TMDB_CONFIGURATION_LANGUAGE_TYPE,
  TMDB_CONFIGURATION_TYPE,
} from "../type/TMDB_CONFIGURATION_TYPE";

// =============================================================================

// Zod schema for `TMDB_CONFIGURATION_TYPE`. The
// `GET /v3/configuration` response — image configuration
// plus the change-request map.
export const TMDB_CONFIGURATION_TYPE_Z_CONST = z.object({
  images: z.object({
    base_url: z.string(),
    secure_base_url: z.string(),
    backdrop_sizes: z.array(z.string()),
    logo_sizes: z.array(z.string()),
    poster_sizes: z.array(z.string()),
    profile_sizes: z.array(z.string()),
    still_sizes: z.array(z.string()),
  }),
  change_keys: z.array(z.string()),
}) satisfies z.ZodType<TMDB_CONFIGURATION_TYPE>;

// Zod schema for `TMDB_CONFIGURATION_COUNTRY_TYPE`. One
// entry in `GET /v3/configuration/countries`.
export const TMDB_CONFIGURATION_COUNTRY_TYPE_Z_CONST = z.object({
  iso_3166_1: z.string(),
  english_name: z.string(),
  native_name: z.string(),
}) satisfies z.ZodType<TMDB_CONFIGURATION_COUNTRY_TYPE>;

/** Array form of `TMDB_CONFIGURATION_COUNTRY_TYPE_Z_CONST`. */
export const TMDB_CONFIGURATION_COUNTRIES_TYPE_Z_CONST = z.array(
  TMDB_CONFIGURATION_COUNTRY_TYPE_Z_CONST,
);

// Zod schema for `TMDB_CONFIGURATION_LANGUAGE_TYPE`. One
// entry in `GET /v3/configuration/languages`.
export const TMDB_CONFIGURATION_LANGUAGE_TYPE_Z_CONST = z.object({
  iso_639_1: z.string(),
  english_name: z.string(),
  name: z.string(),
}) satisfies z.ZodType<TMDB_CONFIGURATION_LANGUAGE_TYPE>;

/** Array form of `TMDB_CONFIGURATION_LANGUAGE_TYPE_Z_CONST`. */
export const TMDB_CONFIGURATION_LANGUAGES_TYPE_Z_CONST = z.array(
  TMDB_CONFIGURATION_LANGUAGE_TYPE_Z_CONST,
);

// Zod schema for `TMDB_CONFIGURATION_JOB_TYPE`. One entry
// in `GET /v3/configuration/jobs` — a department with its
// per-job list.
export const TMDB_CONFIGURATION_JOB_TYPE_Z_CONST = z.object({
  department: z.string(),
  jobs: z.array(z.string()),
}) satisfies z.ZodType<TMDB_CONFIGURATION_JOB_TYPE>;

/** Array form of `TMDB_CONFIGURATION_JOB_TYPE_Z_CONST`. */
export const TMDB_CONFIGURATION_JOBS_TYPE_Z_CONST = z.array(
  TMDB_CONFIGURATION_JOB_TYPE_Z_CONST,
);

// =============================================================================
