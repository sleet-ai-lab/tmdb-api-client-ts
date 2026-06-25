#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_movie_changes_global.ts
// Run:  bun BIN/TMDB/v3_movie_changes_global.ts
// Lists every movie that changed in the given window. Use
// start_date / end_date to bound it (defaults: last 24h).
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.movie_changes_global({
  start_date: "2024-01-01",
  end_date: "2024-12-31",
  page: 1,
});
console.log(result);

// =============================================================================
