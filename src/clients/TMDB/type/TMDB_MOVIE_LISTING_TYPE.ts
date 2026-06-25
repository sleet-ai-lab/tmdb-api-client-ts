// =============================================================================

// A slim movie-shape row used by listing endpoints that
// return movie rows without a per-endpoint wrapper. Same
// shape as `TMDB_MOVIE_SEARCH_RESULT_TYPE` — separate type
// alias for clarity at call sites that read listing data
// (e.g. `popular`, `top_rated`, `now_playing`, `upcoming`,
// `recommendations`, `similar`) rather than search hits.
export type TMDB_MOVIE_LISTING_TYPE = {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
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
};

// Same idea, for TV listing endpoints (`popular`,
// `top_rated`, `airing_today`, `on_the_air`,
// `recommendations`, `similar`).
export type TMDB_TV_LISTING_TYPE = {
  adult: boolean;
  backdrop_path: string | null;
  first_air_date: string;
  genre_ids: number[];
  id: number;
  name: string;
  origin_country: string[];
  original_language: string;
  original_name: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  vote_average: number;
  vote_count: number;
};

// "Now playing" wrapper: `/movie/now_playing` returns a
// paginated list of movies, plus a `dates` block with the
// release-window min/max the listing is filtered to.
export type TMDB_MOVIE_DATES_TYPE = {
  maximum: string;
  minimum: string;
};

export type TMDB_MOVIE_DATE_PAGINATED_TYPE = {
  dates: TMDB_MOVIE_DATES_TYPE;
  page: number;
  results: TMDB_MOVIE_LISTING_TYPE[];
  total_pages: number;
  total_results: number;
};

// =============================================================================
