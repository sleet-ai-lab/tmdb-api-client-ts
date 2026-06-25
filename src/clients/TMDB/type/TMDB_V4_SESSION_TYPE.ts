// =============================================================================

// Response of `POST /v4/auth/session`. The third (and final)
// step of the v4 user-auth flow: the freshly-issued
// `access_token` (v4) is exchanged for a long-lived
// `session_id` that the client passes to v3 write endpoints
// (favorites, ratings, watchlists, lists) as a `session_id`
// query param.
//
// The `success` field is the only one TMDB documents as
// returned by this endpoint; the other fields are best-effort
// for forward compatibility.
export type TMDB_V4_SESSION_TYPE = {
  success: boolean;
  session_id: string;
  account_id?: string;
};

// =============================================================================
