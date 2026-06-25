#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_movie_top_rated.ts
// Run:  bun BIN/TMDB/v3_movie_top_rated.ts
// Edit region to scope to a different country.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.movie_top_rated({
  region: "US",
  language: "en-US",
  page: 1,
});
console.log(result);

// =============================================================================
