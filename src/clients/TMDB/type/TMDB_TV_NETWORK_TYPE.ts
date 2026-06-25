// =============================================================================

// `networks[]` entry on `/tv/{id}` and on `/tv/{id}/season/{n}`.
// Same shape in both places. `origin_country` is the ISO-3166-1
// two-letter code as a string (not an object like production
// countries use).
export type TMDB_TV_NETWORK_TYPE = {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
};

// =============================================================================
