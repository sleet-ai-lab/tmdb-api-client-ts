// =============================================================================

// Response of `GET /v3/certification/movie/list` and
// `/v3/certification/tv/list`. The list is keyed by country
// code (`iso_3166_1`) and each country maps to a list of
// `certification` + `meaning` + `order` records.
export type TMDB_CERTIFICATION_LIST_TYPE = {
  certifications: {
    [iso_3166_1: string]: TMDB_CERTIFICATION_TYPE[];
  };
};

// A single certification record. `certification` is the local
// classification code (e.g. "PG-13", "TV-MA"), `meaning` is
// the long-form description, `order` is TMDB's display
// ordering (lower = first).
export type TMDB_CERTIFICATION_TYPE = {
  certification: string;
  meaning: string;
  order: number;
};

// =============================================================================
