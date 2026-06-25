#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_search_tv.ts
// Run:  bun BIN/TMDB/v3_search_tv.ts
// Edit QUERY to search for a different term.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const QUERY = "breaking bad";

// =============================================================================

const result = await TMDB_CLIENT.v3.search_tv({ query: QUERY });
console.log(result);

// =============================================================================
