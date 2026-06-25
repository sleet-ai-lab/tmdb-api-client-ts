#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_tv_changes.ts
// Run:  bun BIN/TMDB/v3_tv_changes.ts
// Edit TV_ID to look up a different show. Use start_date /
// end_date to bound the change window.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const TV_ID = 1396; // Breaking Bad

// =============================================================================

const result = await TMDB_CLIENT.v3.tv_changes({
  tv_id: TV_ID,
  start_date: "2024-01-01",
  end_date: "2024-12-31",
  page: 1,
});
console.log(result);

// =============================================================================
