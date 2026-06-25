// =============================================================================

// Response of `GET /v3/authentication/token/new`. The first
// step of the v3 user-auth flow (mirrored by the v4 flow).
// `expires_at` is an ISO 8601 timestamp at which the token
// becomes invalid; `request_token` is the token the user
// approves via the browser flow at
// https://www.themoviedb.org/authenticate/{request_token}.
export type TMDB_AUTH_TOKEN_TYPE = {
  success: boolean;
  expires_at: string;
  request_token: string;
};

// Response of `POST /v3/authentication/session/new`. The
// third (and final) step of the v3 user-auth flow: the user-
// approved `request_token` is exchanged for a long-lived
// `session_id` that the client passes to v3 write endpoints
// (favorites, ratings, watchlists, lists) as a `session_id`
// query param.
export type TMDB_AUTH_SESSION_TYPE = {
  success: boolean;
  session_id: string;
};

// Response of `GET /v3/authentication/guest_session/new`.
// Guest sessions are limited — they can only rate movies, TV,
// and episodes — but they don't require user auth. The
// `guest_session_id` is the credential to pass as a
// `guest_session_id` query param to the relevant rate
// endpoints.
export type TMDB_AUTH_GUEST_SESSION_TYPE = {
  success: boolean;
  guest_session_id: string;
  expires_at: string;
};

// =============================================================================
