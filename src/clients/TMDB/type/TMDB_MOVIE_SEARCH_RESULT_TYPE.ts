// =============================================================================

// One row in a TMDB `/search/movie` response. Slimmer than the
// full movie details type — search results don't carry the full
// credits / production / collection metadata, just enough to
// render a list row.
export type TMDB_MOVIE_SEARCH_RESULT_TYPE = {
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

// =============================================================================
