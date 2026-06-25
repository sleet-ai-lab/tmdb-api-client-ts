#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_tv_season.ts
// Run:  bun BIN/TMDB/v3_tv_season.ts
// Edit TV_ID / SEASON_NUMBER to look up a different season.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const TV_ID = 1396;
const SEASON_NUMBER = 1;

// =============================================================================

const result = await TMDB_CLIENT.v3.tv_season({
  tv_id: TV_ID,
  season_number: SEASON_NUMBER,
});
console.log(result);

// =============================================================================
