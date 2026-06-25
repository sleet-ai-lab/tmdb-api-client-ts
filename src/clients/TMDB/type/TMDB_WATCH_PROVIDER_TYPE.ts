// =============================================================================

// A single watch-provider record.
//
// `logo_path` is the TMDB CDN path for the provider logo
// (or null on per-title entries where TMDB sometimes omits
// the logo).
//
// `display_priorities` is the priority map keyed by country
// code (`iso_3166_1`) — present on catalogue entries
// (`/watch/providers/movie`, `/watch/providers/tv`) where
// TMDB uses it to break ties when multiple providers offer
// the same content in the same country. Per-title entries
// (e.g. `/movie/{id}/watch/providers`) carry only the
// per-country `display_priority` integer instead.
export type TMDB_WATCH_PROVIDER_TYPE = {
  display_priorities?: { [iso_3166_1: string]: number };
  display_priority: number;
  logo_path: string | null;
  provider_name: string;
  provider_id: number;
};

// A single country block on a watch-provider response — the
// per-country availability for a title. `link` is TMDB's
// "JustWatch-style" deep link; `flatrate`, `rent`, `buy` are
// arrays of providers offering the title in that country via
// that consumption mode.
//
// Per-title shape: `/movie/{id}/watch/providers` and the TV
// equivalent. The country code lives in the map key, not on
// the per-country object itself, so the per-country object
// is just `{ link, flatrate?, rent?, buy?, free?, ads? }`.
export type TMDB_WATCH_PROVIDER_REGION_TYPE = {
  link: string;
  flatrate?: TMDB_WATCH_PROVIDER_TYPE[];
  rent?: TMDB_WATCH_PROVIDER_TYPE[];
  buy?: TMDB_WATCH_PROVIDER_TYPE[];
  free?: TMDB_WATCH_PROVIDER_TYPE[];
  ads?: TMDB_WATCH_PROVIDER_TYPE[];
};

// Response of
// `/movie/{id}/watch/providers` and the TV equivalent —
// keyed by country code. Each country value carries the
// per-mode availability lists.
export type TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE = {
  id: number;
  results: { [iso_3166_1: string]: TMDB_WATCH_PROVIDER_REGION_TYPE };
};

// Response of `/watch/providers/movie` and
// `/watch/providers/tv` — the catalogue of all known
// providers for a given media kind. `results` is the flat
// list of providers.
export type TMDB_WATCH_PROVIDER_LIST_TYPE = {
  results: TMDB_WATCH_PROVIDER_TYPE[];
};

// Response of `/watch/providers/regions` — the list of
// country codes TMDB has watch-provider data for. The value
// per code is the display-name pair (English + native).
export type TMDB_WATCH_PROVIDER_REGIONS_TYPE = {
  results: {
    iso_3166_1: string;
    english_name: string;
    native_name: string;
  }[];
};

// =============================================================================
