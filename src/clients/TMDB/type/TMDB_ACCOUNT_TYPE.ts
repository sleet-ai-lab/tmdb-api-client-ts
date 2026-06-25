// =============================================================================

// Response of `GET /v3/account/{account_id}`. The user's
// account profile (v3 — uses `session_id` query param).
//
// `avatar` is the same structured avatar block as the v4
// account shape. `iso_639_1` and `iso_3166_1` are the user's
// preferred language / country; both nullable.
export type TMDB_ACCOUNT_TYPE = {
  id: number;
  username: string;
  name: string;
  include_adult: boolean;
  iso_639_1: string | null;
  iso_3166_1: string | null;
  avatar: {
    gravatar: { hash: string | null };
    tmdb: {
      avatar_path: string | null;
    };
  };
};

// A single entry in the account lists response
// (`/account/{id}/lists`). Slim shape — full list details
// come from `/list/{list_id}`.
export type TMDB_ACCOUNT_LIST_TYPE = {
  id: number;
  name: string;
  description: string;
  favorite_count: number;
  item_count: number;
  iso_639_1?: string;
  list_type?: string;
  poster_path?: string | null;
};

// A single entry in the account rated-movies / rated-tv /
// rated-tv-episodes responses. The kind-specific fields are
// slim — search-result-shaped rows.
export type TMDB_ACCOUNT_RATED_MOVIE_TYPE = {
  id: number;
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
  rating: number;
};

export type TMDB_ACCOUNT_RATED_TV_TYPE = {
  id: number;
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  origin_country: string[];
  original_language: string;
  original_name: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  first_air_date: string;
  name: string;
  vote_average: number;
  vote_count: number;
  rating: number;
};

export type TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE = {
  id: number;
  name: string;
  overview: string;
  air_date: string;
  episode_number: number;
  production_code: string;
  runtime: number | null;
  season_number: number;
  show_id: number;
  still_path: string | null;
  vote_average: number;
  vote_count: number;
  rating: number;
};

// A single entry in the account favorite-movies /
// favorite-tv responses.
export type TMDB_ACCOUNT_FAVORITE_MOVIE_TYPE =
  TMDB_ACCOUNT_RATED_MOVIE_TYPE;
export type TMDB_ACCOUNT_FAVORITE_TV_TYPE = TMDB_ACCOUNT_RATED_TV_TYPE;

// A single entry in the account watchlist-movies /
// watchlist-tv responses.
export type TMDB_ACCOUNT_WATCHLIST_MOVIE_TYPE =
  TMDB_ACCOUNT_RATED_MOVIE_TYPE;
export type TMDB_ACCOUNT_WATCHLIST_TV_TYPE = TMDB_ACCOUNT_RATED_TV_TYPE;

// =============================================================================
