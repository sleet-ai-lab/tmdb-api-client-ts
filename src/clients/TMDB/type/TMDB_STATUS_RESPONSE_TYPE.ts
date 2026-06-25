// =============================================================================

// Generic success / failure envelope returned by TMDB's write
// endpoints (POST / PUT / DELETE on /account, /list, /rating,
// /favorite, /watchlist, etc.).
//
// Field semantics:
//   - `success` — `true` on the happy path. May be omitted on
//     older endpoint versions that return a plain
//     `{ status_code, status_message }` shape, so it's optional
//     here for forward compatibility.
//   - `status_code` — TMDB-integer (1 = success, 12 = updated,
//     13 = deleted). See TMDB's status code table.
//   - `status_message` — human-readable description.
export type TMDB_STATUS_RESPONSE_TYPE = {
  success?: boolean;
  status_code: number;
  status_message: string;
};

// =============================================================================
