#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_search_person.ts
// Run:  bun BIN/TMDB/v3_search_person.ts
// Edit QUERY to search for a different term.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const QUERY = "brad pitt";

// =============================================================================

const result = await TMDB_CLIENT.v3.search_person({ query: QUERY });
console.log(result);

// =============================================================================
