// =============================================================================

import { z } from "zod";
import type { TMDB_MOVIE_SEARCH_RESULT_TYPE } from "../type/TMDB_MOVIE_SEARCH_RESULT_TYPE";

// =============================================================================

// Zod schema for `TMDB_MOVIE_SEARCH_RESULT_TYPE`. One row of a
// `/search/movie` response.
export const TMDB_MOVIE_SEARCH_RESULT_TYPE_Z_CONST = z.object({
  adult: z.boolean(),
  backdrop_path: z.string().nullable(),
  genre_ids: z.array(z.number()),
  id: z.number(),
  original_language: z.string(),
  original_title: z.string(),
  overview: z.string(),
  popularity: z.number(),
  poster_path: z.string().nullable(),
  release_date: z.string(),
  title: z.string(),
  video: z.boolean(),
  vote_average: z.number(),
  vote_count: z.number(),
}) satisfies z.ZodType<TMDB_MOVIE_SEARCH_RESULT_TYPE>;

/** Array form of `TMDB_MOVIE_SEARCH_RESULT_TYPE_Z_CONST`. */
export const TMDB_MOVIE_SEARCH_RESULTS_TYPE_Z_CONST = z.array(
  TMDB_MOVIE_SEARCH_RESULT_TYPE_Z_CONST,
);

// =============================================================================
