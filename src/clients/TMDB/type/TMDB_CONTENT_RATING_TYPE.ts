// =============================================================================

// A single content-rating entry on
// `/tv/{id}/content_ratings`. TMDB's TV content ratings are
// per-country (the `iso_3166_1` code, e.g. "US") and the
// `rating` string is the local classification (e.g. "TV-14").
export type TMDB_CONTENT_RATING_TYPE = {
  iso_3166_1: string;
  rating: string;
};

// =============================================================================
