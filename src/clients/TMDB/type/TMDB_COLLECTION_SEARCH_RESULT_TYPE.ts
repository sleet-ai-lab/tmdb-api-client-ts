// =============================================================================

// One result row in `/search/collection`. Collections are
// groupings of related movies (e.g. "The Matrix Collection").
// `poster_path` and `backdrop_path` are TMDB CDN paths (or
// null); `original_language` is the BCP-47 code of the
// collection's primary language.
export type TMDB_COLLECTION_SEARCH_RESULT_TYPE = {
  id: number;
  backdrop_path: string | null;
  name: string;
  original_language: string;
  original_name: string;
  overview: string;
  poster_path: string | null;
};

// =============================================================================
