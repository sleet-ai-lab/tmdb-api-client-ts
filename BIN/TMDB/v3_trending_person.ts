#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_trending_person.ts
// Run:  bun BIN/TMDB/v3_trending_person.ts
// Edit time_window to "day" or "week".
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const time_window = "day";
const result = await TMDB_CLIENT.v3.trending_person({ time_window });
console.log(result);

// =============================================================================
