// =============================================================================

// Response of `GET /v3/company/{company_id}/alternative_names`.
// A list of alternative names for a company — same shape as
// `/network/{id}/alternative_names`. `type` and `name` are
// both required.
export type TMDB_COMPANY_ALTERNATIVE_NAME_TYPE = {
  name: string;
  type: string;
};

// The `logos[]` array entry on
// `GET /v3/company/{company_id}/images`. Same shape as the
// shared `TMDB_IMAGE_TYPE` for image lists, but on company
// logos the `iso_639_1` field is always `null` (logos aren't
// localised) and `vote_*` is 0 (logo voting is rare).
export type TMDB_COMPANY_LOGO_TYPE = {
  aspect_ratio: number;
  height: number;
  iso_639_1: string | null;
  file_path: string;
  vote_average: number;
  vote_count: number;
  width: number;
};

// =============================================================================
