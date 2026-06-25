#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v4_auth_request_token.ts
// Run:  bun BIN/TMDB/v4_auth_request_token.ts
// Creates a v4 user-auth request token. The user approves it
// at https://www.themoviedb.org/authenticate/{request_token}
// in a browser; the returned `request_token` is then exchanged
// via v4.auth_create_access_token for a v4 access token.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v4.auth_create_request_token({
  redirect_to: "https://example.com/auth/callback",
});
console.log("status:", result.status_code, result.status_message);
console.log("request_token:", result.request_token);
console.log(
  "approve at:",
  `https://www.themoviedb.org/authenticate/${result.request_token}`,
);

// =============================================================================
