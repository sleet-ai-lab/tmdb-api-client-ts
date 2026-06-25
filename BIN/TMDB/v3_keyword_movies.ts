#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_keyword_movies.ts
// Run:  bun BIN/TMDB/v3_keyword_movies.ts
// Edit KEYWORD_ID to look up a different keyword.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const KEYWORD_ID = 8253; // "space opera" (placeholder)

// =============================================================================

const result = await TMDB_CLIENT.v3.keyword_movies({ keyword_id: KEYWORD_ID });
console.log(result);

// =============================================================================
