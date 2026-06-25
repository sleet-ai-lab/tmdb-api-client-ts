#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_tv_latest.ts
// Run:  bun BIN/TMDB/v3_tv_latest.ts
// Returns the most recently created TV record (real-time).
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.tv_latest({});
console.log(result);

// =============================================================================
