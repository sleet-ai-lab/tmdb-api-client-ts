// =============================================================================

// Response of `GET /v3/configuration` (and the per-section
// sub-endpoints: `/configuration/countries`,
// `/configuration/languages`, etc.).
//
// The top-level `/configuration` endpoint returns the image
// configuration (base URLs + size key catalogue) plus the
// change-request map. Callers should hit the per-section
// endpoints for the static reference data they actually
// need; this top-level shape is the union of everything.
export type TMDB_CONFIGURATION_TYPE = {
  images: {
    base_url: string;
    secure_base_url: string;
    backdrop_sizes: string[];
    logo_sizes: string[];
    poster_sizes: string[];
    profile_sizes: string[];
    still_sizes: string[];
  };
  change_keys: string[];
};

// A single country entry on
// `GET /v3/configuration/countries`. `iso_3166_1` is the
// two-letter country code; `english_name` and `native_name`
// are the display names.
export type TMDB_CONFIGURATION_COUNTRY_TYPE = {
  iso_3166_1: string;
  english_name: string;
  native_name: string;
};

// A single language entry on
// `GET /v3/configuration/languages`. `iso_639_1` is the
// two-letter language code; `english_name` and `name` are
// display variants.
export type TMDB_CONFIGURATION_LANGUAGE_TYPE = {
  iso_639_1: string;
  english_name: string;
  name: string;
};

// A single job entry on `GET /v3/configuration/jobs`.
export type TMDB_CONFIGURATION_JOB_TYPE = {
  department: string;
  jobs: string[];
};

// =============================================================================
