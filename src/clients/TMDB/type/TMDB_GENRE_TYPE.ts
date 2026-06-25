// =============================================================================

// A TMDB genre. Returned inline in the `genres` array of
// `/movie/{id}` and `/tv/{id}` details, and inside each
// `TMDB_GENRE_TYPE` in search results is referenced by numeric
// `genre_ids` instead.
export type TMDB_GENRE_TYPE = {
  id: number;
  name: string;
};

// =============================================================================
