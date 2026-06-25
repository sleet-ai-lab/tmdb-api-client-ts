// =============================================================================

import { z } from "zod";
import type { TMDB_KEYWORD_TYPE } from "../type/TMDB_KEYWORD_TYPE";

// =============================================================================

// Zod schema for `TMDB_KEYWORD_TYPE`. The shape of a single
// keyword record (also used as the per-keyword entry on
// `/movie/{id}/keywords`, `/tv/{id}/keywords`, and
// `/search/keyword`).
export const TMDB_KEYWORD_TYPE_Z_CONST = z.object({
  id: z.number(),
  name: z.string(),
}) satisfies z.ZodType<TMDB_KEYWORD_TYPE>;

/** Array form of `TMDB_KEYWORD_TYPE_Z_CONST`. */
export const TMDB_KEYWORDS_TYPE_Z_CONST = z.array(TMDB_KEYWORD_TYPE_Z_CONST);

// =============================================================================
