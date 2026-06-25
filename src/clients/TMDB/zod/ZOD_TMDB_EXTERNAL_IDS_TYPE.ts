// =============================================================================

import { z } from "zod";
import type { TMDB_EXTERNAL_IDS_TYPE } from "../type/TMDB_EXTERNAL_IDS_TYPE";

// =============================================================================

// Zod schema for `TMDB_EXTERNAL_IDS_TYPE`. The flat bag of
// `*_id` fields on the `external_ids` endpoints
// (`/movie/{id}/external_ids`, `/tv/{id}/external_ids`,
// `/person/{id}/external_ids`, etc.).
//
// All fields are optional — TMDB may omit any source it
// doesn't have data for. `string | null` for the string
// fields mirrors TMDB's "field present but null" wire
// behaviour.
export const TMDB_EXTERNAL_IDS_TYPE_Z_CONST = z.object({
  imdb_id: z.string().nullable().optional(),
  wikidata_id: z.string().nullable().optional(),
  facebook_id: z.string().nullable().optional(),
  instagram_id: z.string().nullable().optional(),
  twitter_id: z.string().nullable().optional(),
  tiktok_id: z.string().nullable().optional(),
  youtube_id: z.string().nullable().optional(),
  tvdb_id: z.number().nullable().optional(),
  freebase_mid: z.string().nullable().optional(),
  freebase_id: z.string().nullable().optional(),
}) satisfies z.ZodType<TMDB_EXTERNAL_IDS_TYPE>;

// =============================================================================
