// =============================================================================

// Response of `GET /v3/keyword/{keyword_id}`. A single keyword
// record — the same shape as the per-keyword entries on
// `/movie/{id}/keywords` and `/tv/{id}/keywords`, but returned
// as a single object instead of wrapped in a list.
export type TMDB_KEYWORD_DETAIL_TYPE = {
  id: number;
  name: string;
};

// =============================================================================
