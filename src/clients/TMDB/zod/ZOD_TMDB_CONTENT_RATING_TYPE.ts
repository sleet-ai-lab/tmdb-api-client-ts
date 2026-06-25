// =============================================================================

import { z } from "zod";
import type { TMDB_CONTENT_RATING_TYPE } from "../type/TMDB_CONTENT_RATING_TYPE";

// =============================================================================

// Zod schema for `TMDB_CONTENT_RATING_TYPE`. The shape of a
// single entry in the `results[]` array on
// `/tv/{id}/content_ratings`.
export const TMDB_CONTENT_RATING_TYPE_Z_CONST = z.object({
  iso_3166_1: z.string(),
  rating: z.string(),
}) satisfies z.ZodType<TMDB_CONTENT_RATING_TYPE>;

/** Array form of `TMDB_CONTENT_RATING_TYPE_Z_CONST`. */
export const TMDB_CONTENT_RATINGS_TYPE_Z_CONST = z.array(
  TMDB_CONTENT_RATING_TYPE_Z_CONST,
);

// =============================================================================
