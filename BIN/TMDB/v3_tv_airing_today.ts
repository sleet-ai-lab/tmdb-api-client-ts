#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_tv_airing_today.ts
// Run:  bun BIN/TMDB/v3_tv_airing_today.ts
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.tv_airing_today({
  language: "en-US",
  page: 1,
});
console.log(result);

// =============================================================================
