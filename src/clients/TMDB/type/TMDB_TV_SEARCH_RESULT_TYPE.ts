// =============================================================================

// One row in a TMDB `/search/tv` response. Slimmer than the
// full TV details type — search results don't carry the full
// credits / production / seasons metadata.
export type TMDB_TV_SEARCH_RESULT_TYPE = {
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

// =============================================================================
