#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_trending_tv.ts
// Run:  bun BIN/TMDB/v3_trending_tv.ts
// Edit time_window to "day" or "week".
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const time_window = "day";
const result = await TMDB_CLIENT.v3.trending_tv({ time_window });
console.log(result);

// =============================================================================
