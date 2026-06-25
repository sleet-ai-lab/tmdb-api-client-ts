// =============================================================================

// Response of `GET /v3/configuration/primary_translations` —
// a flat list of `<lang>-<country>` strings (e.g. "en-US",
// "fr-FR") that TMDB uses to index translations.
export type TMDB_CONFIGURATION_PRIMARY_TRANSLATION_TYPE = string[];

// Response of `GET /v3/configuration/timezones`. The list is
// keyed by country code; each entry is a country block with
// the list of IANA timezone identifiers valid for that
// country. Callers wanting a flat string list can flatten via
// `results.flatMap((c) => c.zones)`.
export type TMDB_CONFIGURATION_TIMEZONE_TYPE = {
  iso_3166_1: string;
  zones: string[];
}[];

// =============================================================================
