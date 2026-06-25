// =============================================================================

// Response of `POST /v4/auth/access_token`.
//
// `account_id` identifies the user; `access_token` is the
// v4-format token to use as a Bearer credential for the user's
// account-level endpoints (favorites, watchlists, lists).
export type TMDB_V4_ACCESS_TOKEN_TYPE = {
  success: boolean;
  account_id: string;
  access_token: string;
};

// =============================================================================
