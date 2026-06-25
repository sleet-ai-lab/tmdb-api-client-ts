// =============================================================================

import { z } from "zod";
import type { TMDB_ALTERNATIVE_TITLE_TYPE } from "../type/TMDB_ALTERNATIVE_TITLE_TYPE";

// =============================================================================

// Zod schema for `TMDB_ALTERNATIVE_TITLE_TYPE`. The shape of
// a single entry in the `alternative_titles[]` array on a
// movie or TV detail.
export const TMDB_ALTERNATIVE_TITLE_TYPE_Z_CONST = z.object({
  iso_3166_1: z.string(),
  title: z.string(),
  type: z.string(),
}) satisfies z.ZodType<TMDB_ALTERNATIVE_TITLE_TYPE>;

/** Array form of `TMDB_ALTERNATIVE_TITLE_TYPE_Z_CONST`. */
export const TMDB_ALTERNATIVE_TITLES_TYPE_Z_CONST = z.array(
  TMDB_ALTERNATIVE_TITLE_TYPE_Z_CONST,
);

// =============================================================================
