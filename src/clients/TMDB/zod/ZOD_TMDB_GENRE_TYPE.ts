// =============================================================================

import { z } from "zod";
import type { TMDB_GENRE_TYPE } from "../type/TMDB_GENRE_TYPE";

// =============================================================================

// Zod schema for `TMDB_GENRE_TYPE`. Returned inline in movie /
// TV details `genres[]` arrays and referenced by numeric
// `genre_ids` in search results.
export const TMDB_GENRE_TYPE_Z_CONST = z.object({
  id: z.number(),
  name: z.string(),
}) satisfies z.ZodType<TMDB_GENRE_TYPE>;

/** Array form of `TMDB_GENRE_TYPE_Z_CONST`. */
export const TMDB_GENRES_TYPE_Z_CONST = z.array(TMDB_GENRE_TYPE_Z_CONST);

// =============================================================================
