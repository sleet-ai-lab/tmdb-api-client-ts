// =============================================================================

import { z } from "zod";
import type {
  TMDB_MOVIE_DATE_PAGINATED_TYPE,
  TMDB_MOVIE_DATES_TYPE,
  TMDB_MOVIE_LISTING_TYPE,
  TMDB_TV_LISTING_TYPE,
} from "../type/TMDB_MOVIE_LISTING_TYPE";

// =============================================================================

// Zod schema for `TMDB_MOVIE_LISTING_TYPE`. A slim movie
// row used by listing endpoints (`popular`, `top_rated`,
// `now_playing`, `upcoming`, `recommendations`, `similar`).
export const TMDB_MOVIE_LISTING_TYPE_Z_CONST = z.object({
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
}) satisfies z.ZodType<TMDB_MOVIE_LISTING_TYPE>;

/** Array form of `TMDB_MOVIE_LISTING_TYPE_Z_CONST`. */
export const TMDB_MOVIE_LISTINGS_TYPE_Z_CONST = z.array(
  TMDB_MOVIE_LISTING_TYPE_Z_CONST,
);

// Zod schema for `TMDB_TV_LISTING_TYPE`. A slim TV row
// used by listing endpoints.
export const TMDB_TV_LISTING_TYPE_Z_CONST = z.object({
  adult: z.boolean(),
  backdrop_path: z.string().nullable(),
  first_air_date: z.string(),
  genre_ids: z.array(z.number()),
  id: z.number(),
  name: z.string(),
  origin_country: z.array(z.string()),
  original_language: z.string(),
  original_name: z.string(),
  overview: z.string(),
  popularity: z.number(),
  poster_path: z.string().nullable(),
  vote_average: z.number(),
  vote_count: z.number(),
}) satisfies z.ZodType<TMDB_TV_LISTING_TYPE>;

/** Array form of `TMDB_TV_LISTING_TYPE_Z_CONST`. */
export const TMDB_TV_LISTINGS_TYPE_Z_CONST = z.array(
  TMDB_TV_LISTING_TYPE_Z_CONST,
);

// Zod schema for `TMDB_MOVIE_DATES_TYPE`. The `dates` block
// on `/movie/now_playing` — the release-window min/max.
const TMDB_MOVIE_DATES_TYPE_Z_CONST = z.object({
  maximum: z.string(),
  minimum: z.string(),
}) satisfies z.ZodType<TMDB_MOVIE_DATES_TYPE>;

// Zod schema for `TMDB_MOVIE_DATE_PAGINATED_TYPE`. The
// `/movie/now_playing` (and `/movie/upcoming`) response —
// the `dates` window plus the paginated rows.
export const TMDB_MOVIE_DATE_PAGINATED_TYPE_Z_CONST = z.object({
  dates: TMDB_MOVIE_DATES_TYPE_Z_CONST,
  page: z.number(),
  results: TMDB_MOVIE_LISTINGS_TYPE_Z_CONST,
  total_pages: z.number(),
  total_results: z.number(),
}) satisfies z.ZodType<TMDB_MOVIE_DATE_PAGINATED_TYPE>;

// =============================================================================
