#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_person_changes_global.ts
// Run:  bun BIN/TMDB/v3_person_changes_global.ts
// Lists every person that changed in the given window.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.person_changes_global({
  start_date: "2024-01-01",
  end_date: "2024-12-31",
  page: 1,
});
console.log(result);

// =============================================================================
