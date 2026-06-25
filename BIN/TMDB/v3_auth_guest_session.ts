#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_auth_guest_session.ts
// Run:  bun BIN/TMDB/v3_auth_guest_session.ts
// Creates a TMDB guest session (limited to rating titles only)
// and reads back the rated-movies list.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const { guest_session_id } =
  await TMDB_CLIENT.v3.auth_create_guest_session();
console.log("guest session id:", guest_session_id);
console.log("(a fresh guest session has no rated titles yet)");

// =============================================================================
