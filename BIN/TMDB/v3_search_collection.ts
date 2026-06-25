#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_search_collection.ts
// Run:  bun BIN/TMDB/v3_search_collection.ts
// Edit QUERY to search for a different term.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const QUERY = "star wars";

// =============================================================================

const result = await TMDB_CLIENT.v3.search_collection({ query: QUERY });
console.log(result);

// =============================================================================
