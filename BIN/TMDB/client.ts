#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/client.ts
// Shared client setup for the TMDB test bins. Reads the bearer
// token from Bun.env (auto-loaded from .env) and builds a
// configured client that the per-endpoint bins import.
//
// The client is constructed once at module load. Each bin
// imports `TMDB_CLIENT` and calls into client.v3.<method>(...).
// =============================================================================

import { client_tmdb } from "../../src/clients/TMDB/index";

// =============================================================================

const TMDB_ACCESS_TOKEN = Bun.env.TMDB_ACCESS_TOKEN;
if (!TMDB_ACCESS_TOKEN) {
  console.error("TMDB_ACCESS_TOKEN is not set. Add it to .env first.");
  process.exit(1);
}

// =============================================================================

export const TMDB_CLIENT = client_tmdb({
  accessToken: TMDB_ACCESS_TOKEN,
});

// =============================================================================
