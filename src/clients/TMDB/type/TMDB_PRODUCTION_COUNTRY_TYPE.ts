// =============================================================================

// A production country entry on a TMDB title. Returned inline
// in `/movie/{id}` and `/tv/{id}` details. `iso_3166_1` is the
// two-letter country code; `name` is the human-readable name.
export type TMDB_PRODUCTION_COUNTRY_TYPE = {
  iso_3166_1: string;
  name: string;
};

// =============================================================================
