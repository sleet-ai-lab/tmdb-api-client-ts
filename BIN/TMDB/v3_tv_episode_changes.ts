#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_tv_episode_changes.ts
// Run:  bun BIN/TMDB/v3_tv_episode_changes.ts
// Edit EPISODE_ID to look up a different episode (numeric TMDB
// episode id, not tv_id + season_number + episode_number).
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const EPISODE_ID = 62085; // Breaking Bad S01E01

// =============================================================================

const result = await TMDB_CLIENT.v3.tv_episode_changes({
  episode_id: EPISODE_ID,
  start_date: "2024-01-01",
  end_date: "2024-12-31",
  page: 1,
});
console.log(result);

// =============================================================================
