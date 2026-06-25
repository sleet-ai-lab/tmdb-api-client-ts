// =============================================================================

// Response of `GET /v3/company/{company_id}`. The full record
// for a production / distribution company. `description` is
// a free-text blurb; `headquarters` is the company HQ
// (city, state, country); `homepage` is the company website;
// `parent_company` is the immediate parent (or null if
// independent); `logo_path` is the TMDB CDN path for the
// company logo.
export type TMDB_COMPANY_TYPE = {
  id: number;
  name: string;
  description: string;
  headquarters: string;
  homepage: string;
  logo_path: string | null;
  origin_country: string;
  parent_company: string | null;
};

// =============================================================================
