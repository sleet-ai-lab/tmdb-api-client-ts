// =============================================================================

// The standard TMDB paginated response envelope. Returned by every
// `/search/*` and most `/discover/*` endpoints.
//
// `page` is 1-indexed; `total_pages` and `total_results` reflect
// TMDB's view of the corpus at request time and may be capped.
export type TMDB_PAGINATED_TYPE<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};

// =============================================================================
