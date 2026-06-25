// =============================================================================

// A single keyword entry on `/movie/{id}/keywords`,
// `/tv/{id}/keywords`, and `/search/keyword`. TMDB keywords
// are stable string keys for plot elements, themes, and so on
// (e.g. "fight-the-system", "rebellion").
export type TMDB_KEYWORD_TYPE = {
  id: number;
  name: string;
};

// =============================================================================
