// =============================================================================

// Error envelope returned by TMDB's JSON API when a request fails.
//
// Detected by checking either:
// - `res.ok === false`, or
// - the parsed body has `success: false` (some endpoints return
//   `success: false` with a non-2xx status; the client treats both
//   as failure and throws a `TMDBError`).
//
// Mirrors the wire shape — do not add fields here that TMDB does
// not return.
export type TMDB_ERROR_TYPE = {
  status_code: number;
  status_message: string;
  success: false;
};

// =============================================================================
