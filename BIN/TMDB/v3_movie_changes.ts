#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_movie_changes.ts
// Run:  bun BIN/TMDB/v3_movie_changes.ts
// Edit MOVIE_ID to look up a different title. Use start_date /
// end_date to bound the change window.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const MOVIE_ID = 550; // Fight Club

// =============================================================================

const result = await TMDB_CLIENT.v3.movie_changes({
  movie_id: MOVIE_ID,
  start_date: "2024-01-01",
  end_date: "2024-12-31",
  page: 1,
});
console.log(result);

// =============================================================================
