// =============================================================================

// TMDB API base URLs, by version.
//
// The base URLs are the source of truth for every request the client
// makes. Centralising them in one const means swapping the host (e.g.
// for a mock server in tests, or a CDN-fronted mirror in production)
// only touches this file.
//
// The image host is split out because TMDB serves poster / backdrop
// binaries from a different origin than the JSON API.
//
// v3 is the legacy REST API — it carries the bulk of the read-only
// endpoints we proxy (search, details, credits, etc.). v4 is the
// modern REST API used for auth + account + lists. See
// https://developer.themoviedb.org/docs/getting-started.
export const TMDB_API_BASE_URL_V3 = "https://api.themoviedb.org/3";
export const TMDB_API_BASE_URL_V4 = "https://api.themoviedb.org/4";
export const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

// =============================================================================
