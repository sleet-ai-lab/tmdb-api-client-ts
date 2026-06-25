// =============================================================================

// A single entry in the `alternative_titles[]` array on a movie
// or TV detail. `type` discriminates the title kind (e.g.
// "working", "DVD", "Festival"). Both `title` (the localised
// title text) and `iso_3166_1` (the country code) are required.
export type TMDB_ALTERNATIVE_TITLE_TYPE = {
  iso_3166_1: string;
  title: string;
  type: string;
};

// =============================================================================
