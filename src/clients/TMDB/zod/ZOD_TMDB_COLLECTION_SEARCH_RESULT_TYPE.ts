// =============================================================================

import { z } from "zod";
import type { TMDB_COLLECTION_SEARCH_RESULT_TYPE } from "../type/TMDB_COLLECTION_SEARCH_RESULT_TYPE";

// =============================================================================

// Zod schema for `TMDB_COLLECTION_SEARCH_RESULT_TYPE`. One
// row of `/search/collection`.
export const TMDB_COLLECTION_SEARCH_RESULT_TYPE_Z_CONST = z.object({
  id: z.number(),
  backdrop_path: z.string().nullable(),
  name: z.string(),
  original_language: z.string(),
  original_name: z.string(),
  overview: z.string(),
  poster_path: z.string().nullable(),
}) satisfies z.ZodType<TMDB_COLLECTION_SEARCH_RESULT_TYPE>;

/** Array form of `TMDB_COLLECTION_SEARCH_RESULT_TYPE_Z_CONST`. */
export const TMDB_COLLECTION_SEARCH_RESULTS_TYPE_Z_CONST = z.array(
  TMDB_COLLECTION_SEARCH_RESULT_TYPE_Z_CONST,
);

// =============================================================================
