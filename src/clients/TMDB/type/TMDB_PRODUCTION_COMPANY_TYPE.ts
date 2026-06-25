// =============================================================================

// A production company entry on a TMDB title. Returned inline
// in `/movie/{id}` and `/tv/{id}` details.
export type TMDB_PRODUCTION_COMPANY_TYPE = {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
};

// =============================================================================
