// =============================================================================

import { z } from "zod";
import type { TMDB_PRODUCTION_COUNTRY_TYPE } from "../type/TMDB_PRODUCTION_COUNTRY_TYPE";

// =============================================================================

// Zod schema for `TMDB_PRODUCTION_COUNTRY_TYPE`. Returned inline
// in movie / TV details `production_countries[]` arrays.
export const TMDB_PRODUCTION_COUNTRY_TYPE_Z_CONST = z.object({
  iso_3166_1: z.string(),
  name: z.string(),
}) satisfies z.ZodType<TMDB_PRODUCTION_COUNTRY_TYPE>;

/** Array form of `TMDB_PRODUCTION_COUNTRY_TYPE_Z_CONST`. */
export const TMDB_PRODUCTION_COUNTRIES_TYPE_Z_CONST = z.array(
  TMDB_PRODUCTION_COUNTRY_TYPE_Z_CONST,
);

// =============================================================================
