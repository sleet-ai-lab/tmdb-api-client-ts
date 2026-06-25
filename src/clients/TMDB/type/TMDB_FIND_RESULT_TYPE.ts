// =============================================================================

import type { TMDB_MOVIE_SEARCH_RESULT_TYPE } from "./TMDB_MOVIE_SEARCH_RESULT_TYPE";
import type { TMDB_TV_SEARCH_RESULT_TYPE } from "./TMDB_TV_SEARCH_RESULT_TYPE";

// =============================================================================

// Response of `GET /find/{external_id}?external_source=imdb_id`.
//
// TMDB returns an array per result kind; we use `movie_results`
// and `tv_results` (the app only resolves IMDb IDs for movies
// and TV). The other arrays are typed as `unknown[]` for now —
// tighten the types if/when the app reads them.
export type TMDB_FIND_RESULT_TYPE = {
  movie_results: TMDB_MOVIE_SEARCH_RESULT_TYPE[];
  person_results: unknown[];
  tv_results: TMDB_TV_SEARCH_RESULT_TYPE[];
  tv_episode_results: unknown[];
  tv_season_results: unknown[];
};

// =============================================================================
