#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_tv_alternative_titles.ts
// Run:  bun BIN/TMDB/v3_tv_alternative_titles.ts
// Edit TV_ID to look up a different show.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const TV_ID = 1396; // Breaking Bad

// =============================================================================

const result = await TMDB_CLIENT.v3.tv_alternative_titles({ tv_id: TV_ID });
console.log(result);

// =============================================================================
