// =============================================================================

// Response of `POST /v4/auth/request_token`. The success
// envelope for the first step of the v4 user-auth flow. The
// `request_token` is the short-lived token the user approves
// via the browser flow at
// https://www.themoviedb.org/authenticate/{request_token}.
// The token is then exchanged for an `access_token` (v4)
// which in turn is exchanged for a session_id.
//
// Note: the v4 response does NOT carry an `expires_at`
// (unlike the v3 `/authentication/token/new` response).
// The token's lifetime is encoded in the token's JWT `exp`
// claim.
export type TMDB_V4_REQUEST_TOKEN_TYPE = {
  success: boolean;
  status_code: number;
  status_message: string;
  request_token: string;
};

// =============================================================================
