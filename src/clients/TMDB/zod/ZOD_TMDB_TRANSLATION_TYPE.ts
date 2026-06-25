// =============================================================================

import { z } from "zod";
import type { TMDB_TRANSLATION_TYPE } from "../type/TMDB_TRANSLATION_TYPE";

// =============================================================================

// Zod schema for `TMDB_TRANSLATION_TYPE`. The shape of a
// single entry in the `translations[]` array on
// `/movie/{id}/translations`, `/tv/{id}/translations`,
// `/person/{id}/translations`, etc.
//
// The `data` block carries the actual localised values —
// any given translation may have any subset of these
// fields, so all are optional. `value` is `z.unknown()`
// because TMDB encodes free-form mixed content here (e.g.
// movie translations can include `runtime`, `tagline`,
// etc., that aren't part of the canonical list).
const TMDB_TRANSLATION_DATA_Z_CONST = z
  .object({
    title: z.string().optional(),
    overview: z.string().optional(),
    homepage: z.string().optional(),
    biography: z.string().optional(),
    tagline: z.string().optional(),
    name: z.string().optional(),
  })
  .passthrough();

export const TMDB_TRANSLATION_TYPE_Z_CONST = z.object({
  iso_3166_1: z.string(),
  iso_639_1: z.string(),
  name: z.string(),
  english_name: z.string(),
  data: TMDB_TRANSLATION_DATA_Z_CONST,
}) satisfies z.ZodType<TMDB_TRANSLATION_TYPE>;

/** Array form of `TMDB_TRANSLATION_TYPE_Z_CONST`. */
export const TMDB_TRANSLATIONS_TYPE_Z_CONST = z.array(
  TMDB_TRANSLATION_TYPE_Z_CONST,
);

// =============================================================================
