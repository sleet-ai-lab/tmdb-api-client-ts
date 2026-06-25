#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_tv_translations.ts
// Run:  bun BIN/TMDB/v3_tv_translations.ts
// Edit TV_ID to look up a different show.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const TV_ID = 1396; // Breaking Bad

// =============================================================================

const result = await TMDB_CLIENT.v3.tv_translations({ tv_id: TV_ID });
console.log(result);

// =============================================================================
