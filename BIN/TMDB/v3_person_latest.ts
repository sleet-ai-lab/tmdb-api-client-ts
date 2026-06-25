#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_person_latest.ts
// Run:  bun BIN/TMDB/v3_person_latest.ts
// Returns the most recently created person record (real-time).
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.person_latest({});
console.log(result);

// =============================================================================
