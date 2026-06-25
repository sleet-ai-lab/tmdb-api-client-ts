#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_person_changes.ts
// Run:  bun BIN/TMDB/v3_person_changes.ts
// Edit PERSON_ID to look up a different person.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const PERSON_ID = 819; // Edward Norton

// =============================================================================

const result = await TMDB_CLIENT.v3.person_changes({
  person_id: PERSON_ID,
  start_date: "2024-01-01",
  end_date: "2024-12-31",
  page: 1,
});
console.log(result);

// =============================================================================
