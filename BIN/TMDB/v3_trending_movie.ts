#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_trending_movie.ts
// Run:  bun BIN/TMDB/v3_trending_movie.ts
// Edit time_window to "day" or "week".
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const time_window = "day";
const result = await TMDB_CLIENT.v3.trending_movie({ time_window });
console.log(result);

// =============================================================================
