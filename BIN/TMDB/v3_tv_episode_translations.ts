#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_tv_episode_translations.ts
// Run:  bun BIN/TMDB/v3_tv_episode_translations.ts
// Edit TV_ID / SEASON_NUMBER / EPISODE_NUMBER to look up a
// different episode.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const TV_ID = 1396; // Breaking Bad
const SEASON_NUMBER = 1;
const EPISODE_NUMBER = 1;

// =============================================================================

const result = await TMDB_CLIENT.v3.tv_episode_translations({
  tv_id: TV_ID,
  season_number: SEASON_NUMBER,
  episode_number: EPISODE_NUMBER,
});
console.log(result);

// =============================================================================
