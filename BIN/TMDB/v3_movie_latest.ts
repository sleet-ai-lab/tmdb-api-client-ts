#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_movie_latest.ts
// Run:  bun BIN/TMDB/v3_movie_latest.ts
// Returns the most recently created movie record (real-time).
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.movie_latest({});
console.log(result);

// =============================================================================
