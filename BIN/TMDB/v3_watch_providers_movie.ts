#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_watch_providers_movie.ts
// Run:  bun BIN/TMDB/v3_watch_providers_movie.ts
// Lists every movie watch provider in the global catalogue.
// Use watch_region to scope to a country (e.g. "US").
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.watch_providers_movie({
  watch_region: "US",
  language: "en-US",
});
console.log(result);

// =============================================================================
