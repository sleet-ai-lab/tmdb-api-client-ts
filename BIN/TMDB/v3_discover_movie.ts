#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_discover_movie.ts
// Run:  bun BIN/TMDB/v3_discover_movie.ts
// Edit query to discover different movies.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.discover_movie({
  sort_by: "popularity.desc",
  page: 1,
  with_genres: "28", // action
  "primary_release_date.gte": "2020-01-01",
  language: "en-US",
});
console.log(result);

// =============================================================================
