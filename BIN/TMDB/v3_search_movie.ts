#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_search_movie.ts
// Run:  bun BIN/TMDB/v3_search_movie.ts
// Edit QUERY to search for a different term.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const QUERY = "fight club";

// =============================================================================

const result = await TMDB_CLIENT.v3.search_movie({ query: QUERY });
console.log(result);

// =============================================================================
