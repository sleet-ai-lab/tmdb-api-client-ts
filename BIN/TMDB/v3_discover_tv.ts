#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_discover_tv.ts
// Run:  bun BIN/TMDB/v3_discover_tv.ts
// Edit sort_by / with_genres / date range to discover different shows.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.discover_tv({
  sort_by: "popularity.desc",
  page: 1,
  with_genres: "18", // drama
  "first_air_date.gte": "2020-01-01",
  language: "en-US",
});
console.log(result);

// =============================================================================
