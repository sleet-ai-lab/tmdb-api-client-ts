#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_person_popular.ts
// Run:  bun BIN/TMDB/v3_person_popular.ts
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.person_popular({
  language: "en-US",
  page: 1,
});
console.log(result);

// =============================================================================
