#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_search_keyword.ts
// Run:  bun BIN/TMDB/v3_search_keyword.ts
// Edit QUERY to search for a different term.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const QUERY = "space";

// =============================================================================

const result = await TMDB_CLIENT.v3.search_keyword({ query: QUERY });
console.log(result);

// =============================================================================
