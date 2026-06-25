#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_person_tagged_images.ts
// Run:  bun BIN/TMDB/v3_person_tagged_images.ts
// Edit PERSON_ID to look up a different person.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const PERSON_ID = 819; // Edward Norton

// =============================================================================

const result = await TMDB_CLIENT.v3.person_tagged_images({
  person_id: PERSON_ID,
});
console.log(result);

// =============================================================================
