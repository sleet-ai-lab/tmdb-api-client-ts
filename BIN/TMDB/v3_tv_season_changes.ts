#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_tv_season_changes.ts
// Run:  bun BIN/TMDB/v3_tv_season_changes.ts
// Edit SEASON_ID to look up a different season (numeric TMDB
// season id, not tv_id + season_number).
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const SEASON_ID = 3572; // Breaking Bad, Season 1

// =============================================================================

const result = await TMDB_CLIENT.v3.tv_season_changes({
  season_id: SEASON_ID,
  start_date: "2024-01-01",
  end_date: "2024-12-31",
  page: 1,
});
console.log(result);

// =============================================================================
