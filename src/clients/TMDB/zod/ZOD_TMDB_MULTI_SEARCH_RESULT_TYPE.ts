// =============================================================================

import { z } from "zod";
import type { TMDB_MULTI_SEARCH_RESULT_TYPE } from "../type/TMDB_MULTI_SEARCH_RESULT_TYPE";
import { TMDB_KNOWN_FOR_ITEM_TYPE_Z_CONST } from "./ZOD_TMDB_PERSON_SEARCH_RESULT_TYPE";

// =============================================================================

// Zod schema for `TMDB_MULTI_SEARCH_RESULT_TYPE`. One row of
// `/search/multi` — a movie, TV, or person discriminated by
// `media_type`. All kind-specific fields are optional; the
// `media_type` discriminator is the only field guaranteed
// to be present.
export const TMDB_MULTI_SEARCH_RESULT_TYPE_Z_CONST = z.object({
  id: z.number(),
  media_type: z.union([
    z.literal("movie"),
    z.literal("tv"),
    z.literal("person"),
  ]),
  adult: z.boolean().optional(),
  backdrop_path: z.string().nullable(),
  genre_ids: z.array(z.number()).optional(),
  original_language: z.string().optional(),
  original_title: z.string().optional(),
  overview: z.string().optional(),
  popularity: z.number().optional(),
  poster_path: z.string().nullable(),
  release_date: z.string().optional(),
  title: z.string().optional(),
  video: z.boolean().optional(),
  vote_average: z.number().optional(),
  vote_count: z.number().optional(),
  first_air_date: z.string().optional(),
  name: z.string().optional(),
  origin_country: z.array(z.string()).optional(),
  original_name: z.string().optional(),
  gender: z.number().nullable().optional(),
  known_for: z.array(TMDB_KNOWN_FOR_ITEM_TYPE_Z_CONST).optional(),
  known_for_department: z.string().optional(),
  original_name_person: z.string().optional(),
  profile_path: z.string().nullable().optional(),
}) satisfies z.ZodType<TMDB_MULTI_SEARCH_RESULT_TYPE>;

/** Array form of `TMDB_MULTI_SEARCH_RESULT_TYPE_Z_CONST`. */
export const TMDB_MULTI_SEARCH_RESULTS_TYPE_Z_CONST = z.array(
  TMDB_MULTI_SEARCH_RESULT_TYPE_Z_CONST,
);

// =============================================================================
