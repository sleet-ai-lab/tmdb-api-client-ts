#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_find.ts
// Run:  bun BIN/TMDB/v3_find.ts
// Edit EXTERNAL_ID / EXTERNAL_SOURCE to look up a different
// title or use a different external-id source.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const EXTERNAL_ID = "tt0114369";
const EXTERNAL_SOURCE = "imdb_id";

// =============================================================================

const result = await TMDB_CLIENT.v3.find({
  external_id: EXTERNAL_ID,
  external_source: EXTERNAL_SOURCE,
});
console.log(result);

// =============================================================================
