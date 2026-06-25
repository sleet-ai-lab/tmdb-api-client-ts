// =============================================================================

// One result row in `/search/company`. Companies are
// production / distribution companies; the search result
// returns a flat object keyed by name. `logo_path` is the
// company logo on TMDB's CDN (or null if none).
export type TMDB_COMPANY_SEARCH_RESULT_TYPE = {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
};

// =============================================================================
