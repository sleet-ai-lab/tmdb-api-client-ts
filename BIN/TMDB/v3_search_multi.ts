#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_search_multi.ts
// Run:  bun BIN/TMDB/v3_search_multi.ts
// Edit QUERY to search for a different term.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const QUERY = "inception";

// =============================================================================

const result = await TMDB_CLIENT.v3.search_multi({ query: QUERY });
console.log(result);

// =============================================================================
