// =============================================================================

import { z } from "zod";
import type {
  TMDB_KNOWN_FOR_ITEM_TYPE,
  TMDB_PERSON_SEARCH_RESULT_TYPE,
} from "../type/TMDB_PERSON_SEARCH_RESULT_TYPE";

// =============================================================================

// Zod schema for `TMDB_KNOWN_FOR_ITEM_TYPE`. The `known_for`
// entry on a `/search/person` row — best-effort optional for
// kind-specific fields because the row may be a movie or TV
// shape.
const TMDB_KNOWN_FOR_ITEM_TYPE_Z_CONST = z.object({
  id: z.number(),
  media_type: z.union([z.literal("movie"), z.literal("tv")]),
  adult: z.boolean().optional(),
  backdrop_path: z.string().nullable(),
  genre_ids: z.array(z.number()).optional(),
  original_language: z.string().optional(),
  original_title: z.string().optional(),
  original_name: z.string().optional(),
  overview: z.string().optional(),
  popularity: z.number().optional(),
  poster_path: z.string().nullable(),
  release_date: z.string().optional(),
  first_air_date: z.string().optional(),
  title: z.string().optional(),
  name: z.string().optional(),
  video: z.boolean().optional(),
  vote_average: z.number().optional(),
  vote_count: z.number().optional(),
  origin_country: z.array(z.string()).optional(),
}) satisfies z.ZodType<TMDB_KNOWN_FOR_ITEM_TYPE>;

// Zod schema for `TMDB_PERSON_SEARCH_RESULT_TYPE`. One row
// of `/search/person` and the row shape of
// `/trending/person`.
export { TMDB_KNOWN_FOR_ITEM_TYPE_Z_CONST };
export const TMDB_PERSON_SEARCH_RESULT_TYPE_Z_CONST = z.object({
  id: z.number(),
  name: z.string(),
  original_name: z.string(),
  media_type: z.literal("person").optional(),
  adult: z.boolean().optional(),
  gender: z.number().nullable().optional(),
  known_for_department: z.string().optional(),
  profile_path: z.string().nullable(),
  popularity: z.number(),
  known_for: z.array(TMDB_KNOWN_FOR_ITEM_TYPE_Z_CONST),
}) satisfies z.ZodType<TMDB_PERSON_SEARCH_RESULT_TYPE>;

/** Array form of `TMDB_PERSON_SEARCH_RESULT_TYPE_Z_CONST`. */
export const TMDB_PERSON_SEARCH_RESULTS_TYPE_Z_CONST = z.array(
  TMDB_PERSON_SEARCH_RESULT_TYPE_Z_CONST,
);

// =============================================================================
