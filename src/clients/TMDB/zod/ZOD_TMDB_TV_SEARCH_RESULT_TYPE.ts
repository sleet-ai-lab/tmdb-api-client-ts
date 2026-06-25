// =============================================================================

import { z } from "zod";
import type { TMDB_TV_SEARCH_RESULT_TYPE } from "../type/TMDB_TV_SEARCH_RESULT_TYPE";

// =============================================================================

// Zod schema for `TMDB_TV_SEARCH_RESULT_TYPE`. One row of a
// `/search/tv` response.
export const TMDB_TV_SEARCH_RESULT_TYPE_Z_CONST = z.object({
  adult: z.boolean(),
  backdrop_path: z.string().nullable(),
  first_air_date: z.string(),
  genre_ids: z.array(z.number()),
  id: z.number(),
  name: z.string(),
  origin_country: z.array(z.string()),
  original_language: z.string(),
  original_name: z.string(),
  overview: z.string(),
  popularity: z.number(),
  poster_path: z.string().nullable(),
  vote_average: z.number(),
  vote_count: z.number(),
}) satisfies z.ZodType<TMDB_TV_SEARCH_RESULT_TYPE>;

/** Array form of `TMDB_TV_SEARCH_RESULT_TYPE_Z_CONST`. */
export const TMDB_TV_SEARCH_RESULTS_TYPE_Z_CONST = z.array(
  TMDB_TV_SEARCH_RESULT_TYPE_Z_CONST,
);

// =============================================================================
