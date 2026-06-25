// =============================================================================

import { z } from "zod";
import type {
  TMDB_ACCOUNT_FAVORITE_MOVIE_TYPE,
  TMDB_ACCOUNT_FAVORITE_TV_TYPE,
  TMDB_ACCOUNT_LIST_TYPE,
  TMDB_ACCOUNT_RATED_MOVIE_TYPE,
  TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE,
  TMDB_ACCOUNT_RATED_TV_TYPE,
  TMDB_ACCOUNT_TYPE,
  TMDB_ACCOUNT_WATCHLIST_MOVIE_TYPE,
  TMDB_ACCOUNT_WATCHLIST_TV_TYPE,
} from "../type/TMDB_ACCOUNT_TYPE";

// =============================================================================

// Zod schema for `TMDB_ACCOUNT_TYPE`. The
// `GET /v3/account/{account_id}` response.
export const TMDB_ACCOUNT_TYPE_Z_CONST = z.object({
  id: z.number(),
  username: z.string(),
  name: z.string(),
  include_adult: z.boolean(),
  iso_639_1: z.string().nullable(),
  iso_3166_1: z.string().nullable(),
  avatar: z.object({
    gravatar: z.object({ hash: z.string().nullable() }),
    tmdb: z.object({ avatar_path: z.string().nullable() }),
  }),
}) satisfies z.ZodType<TMDB_ACCOUNT_TYPE>;

// Zod schema for `TMDB_ACCOUNT_LIST_TYPE`. One entry in
// `/account/{id}/lists` — slim list summary.
export const TMDB_ACCOUNT_LIST_TYPE_Z_CONST = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string(),
  favorite_count: z.number(),
  item_count: z.number(),
  iso_639_1: z.string().optional(),
  list_type: z.string().optional(),
  poster_path: z.string().nullable().optional(),
}) satisfies z.ZodType<TMDB_ACCOUNT_LIST_TYPE>;

/** Array form of `TMDB_ACCOUNT_LIST_TYPE_Z_CONST`. */
export const TMDB_ACCOUNT_LISTS_TYPE_Z_CONST = z.array(
  TMDB_ACCOUNT_LIST_TYPE_Z_CONST,
);

// Zod schema for `TMDB_ACCOUNT_RATED_MOVIE_TYPE`. One
// entry in `/account/{id}/rated/movies` — the slim
// search-result-shaped movie row plus the user's rating.
export const TMDB_ACCOUNT_RATED_MOVIE_TYPE_Z_CONST = z.object({
  id: z.number(),
  adult: z.boolean(),
  backdrop_path: z.string().nullable(),
  genre_ids: z.array(z.number()),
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
  rating: z.number(),
}) satisfies z.ZodType<TMDB_ACCOUNT_RATED_MOVIE_TYPE>;

/** Array form of `TMDB_ACCOUNT_RATED_MOVIE_TYPE_Z_CONST`. */
export const TMDB_ACCOUNT_RATED_MOVIES_TYPE_Z_CONST = z.array(
  TMDB_ACCOUNT_RATED_MOVIE_TYPE_Z_CONST,
);

// Zod schema for `TMDB_ACCOUNT_RATED_TV_TYPE`. One entry
// in `/account/{id}/rated/tv` — the slim search-result-
// shaped TV row plus the user's rating.
export const TMDB_ACCOUNT_RATED_TV_TYPE_Z_CONST = z.object({
  id: z.number(),
  adult: z.boolean(),
  backdrop_path: z.string().nullable(),
  genre_ids: z.array(z.number()),
  origin_country: z.array(z.string()),
  original_language: z.string(),
  original_name: z.string(),
  overview: z.string(),
  popularity: z.number(),
  poster_path: z.string().nullable(),
  first_air_date: z.string(),
  name: z.string(),
  vote_average: z.number(),
  vote_count: z.number(),
  rating: z.number(),
}) satisfies z.ZodType<TMDB_ACCOUNT_RATED_TV_TYPE>;

/** Array form of `TMDB_ACCOUNT_RATED_TV_TYPE_Z_CONST`. */
export const TMDB_ACCOUNT_RATED_TV_TYPE_ARRAY_Z_CONST = z.array(
  TMDB_ACCOUNT_RATED_TV_TYPE_Z_CONST,
);

// Zod schema for `TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE`. One
// entry in `/account/{id}/rated/tv/episodes`.
export const TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE_Z_CONST = z.object({
  id: z.number(),
  name: z.string(),
  overview: z.string(),
  air_date: z.string(),
  episode_number: z.number(),
  production_code: z.string(),
  runtime: z.number().nullable(),
  season_number: z.number(),
  show_id: z.number(),
  still_path: z.string().nullable(),
  vote_average: z.number(),
  vote_count: z.number(),
  rating: z.number(),
}) satisfies z.ZodType<TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE>;

/** Array form of `TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE_Z_CONST`. */
export const TMDB_ACCOUNT_RATED_TV_EPISODES_TYPE_Z_CONST = z.array(
  TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE_Z_CONST,
);

// The favorite-movies / favorite-tv / watchlist-movies /
// watchlist-tv endpoints return rows with the same on-the-
// wire shape as the rated-movies / rated-tv rows (sans the
// `rating` field — they have all the same fields plus their
// own). The shape of `TMDB_ACCOUNT_RATED_MOVIE_TYPE` (with
// `rating`) covers both — callers can ignore `rating` when
// reading favorites / watchlists. We alias the same row
// schema under the per-endpoint names for clarity at the
// call site.
export {
  TMDB_ACCOUNT_RATED_MOVIE_TYPE_Z_CONST as TMDB_ACCOUNT_FAVORITE_MOVIE_TYPE_Z_CONST,
};
export {
  TMDB_ACCOUNT_RATED_TV_TYPE_Z_CONST as TMDB_ACCOUNT_FAVORITE_TV_TYPE_Z_CONST,
};
export {
  TMDB_ACCOUNT_RATED_MOVIE_TYPE_Z_CONST as TMDB_ACCOUNT_WATCHLIST_MOVIE_TYPE_Z_CONST,
};
export {
  TMDB_ACCOUNT_RATED_TV_TYPE_Z_CONST as TMDB_ACCOUNT_WATCHLIST_TV_TYPE_Z_CONST,
};
export type {
  TMDB_ACCOUNT_FAVORITE_MOVIE_TYPE,
  TMDB_ACCOUNT_FAVORITE_TV_TYPE,
  TMDB_ACCOUNT_WATCHLIST_MOVIE_TYPE,
  TMDB_ACCOUNT_WATCHLIST_TV_TYPE,
};

// =============================================================================
