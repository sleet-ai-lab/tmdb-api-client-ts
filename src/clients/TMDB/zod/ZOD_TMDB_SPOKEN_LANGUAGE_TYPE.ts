// =============================================================================

import { z } from "zod";
import type { TMDB_SPOKEN_LANGUAGE_TYPE } from "../type/TMDB_SPOKEN_LANGUAGE_TYPE";

// =============================================================================

// Zod schema for `TMDB_SPOKEN_LANGUAGE_TYPE`. Returned inline in
// movie / TV details `spoken_languages[]` arrays.
export const TMDB_SPOKEN_LANGUAGE_TYPE_Z_CONST = z.object({
  english_name: z.string(),
  iso_639_1: z.string(),
  name: z.string(),
}) satisfies z.ZodType<TMDB_SPOKEN_LANGUAGE_TYPE>;

/** Array form of `TMDB_SPOKEN_LANGUAGE_TYPE_Z_CONST`. */
export const TMDB_SPOKEN_LANGUAGES_TYPE_Z_CONST = z.array(
  TMDB_SPOKEN_LANGUAGE_TYPE_Z_CONST,
);

// =============================================================================
