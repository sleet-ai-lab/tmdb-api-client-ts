#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_person_movie_credits.ts
// Run:  bun BIN/TMDB/v3_person_movie_credits.ts
// Edit PERSON_ID to look up a different person.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const PERSON_ID = 819;

// =============================================================================

const result = await TMDB_CLIENT.v3.person_movie_credits({
  person_id: PERSON_ID,
});
console.log(result);

// =============================================================================
