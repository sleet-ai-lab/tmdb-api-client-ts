// =============================================================================

// Response of `GET /v3/network/{network_id}`. The full record
// for a TV network / streaming service. `headquarters` is
// the network's HQ city; `homepage` is the network website;
// `logo_path` is the TMDB CDN path for the network logo.
export type TMDB_NETWORK_TYPE_DETAIL = {
  id: number;
  name: string;
  headquarters: string;
  homepage: string;
  logo_path: string | null;
  origin_country: string;
};

// Response of `GET /v3/network/{network_id}/alternative_names`.
// Same shape as the company alternative names endpoint.
export type TMDB_NETWORK_ALTERNATIVE_NAME_TYPE = {
  name: string;
  type: string;
};

// =============================================================================
