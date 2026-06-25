// =============================================================================

// Single primitive query value accepted by `tmdb_request_fun`.
//
// TMDB query parameters are documented as strings, numbers, or
// booleans (e.g. `include_adult=true`, `page=1`, `language=en-US`).
// The `undefined` branch is filtered out at request time so callers
// can spread optional params without conditional logic.
export type TMDB_QUERY_VALUE_TYPE = string | number | boolean | undefined;

// A JSON-serialisable request body for write endpoints. TMDB's
// POST/PUT endpoints accept a flat object payload (e.g. a movie
// rating is `{ "value": 8.5 }`); `Record<string, unknown>` covers
// the common shape without forcing every method to redeclare it.
export type TMDB_BODY_TYPE = Record<string, unknown>;

// Options accepted by the low-level `tmdb_request_fun`.
//
// `method` defaults to `"GET"`. The client uses `"POST"`,
// `"PUT"`, or `"DELETE"` for the handful of write endpoints
// (favorites, ratings, lists, sessions, etc.). TMDB's write
// endpoints are JSON-in / JSON-out, so `body` is also typed
// as a flat JSON object when supplied.
//
// `query` is a flat string-keyed map; the client factory
// assembles it from each endpoint's typed params object.
export type TMDB_REQUEST_OPTS_TYPE = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: TMDB_BODY_TYPE;
  query?: Record<string, TMDB_QUERY_VALUE_TYPE>;
};

// =============================================================================
