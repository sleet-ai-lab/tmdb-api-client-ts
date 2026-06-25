#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_collection_translations.ts
// Run:  bun BIN/TMDB/v3_collection_translations.ts
// Edit COLLECTION_ID to look up a different collection.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const COLLECTION_ID = 10; // Star Wars Collection

// =============================================================================

const result = await TMDB_CLIENT.v3.collection_translations({
  collection_id: COLLECTION_ID,
});
console.log(result);

// =============================================================================
