#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_search_company.ts
// Run:  bun BIN/TMDB/v3_search_company.ts
// Edit QUERY to search for a different term.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const QUERY = "warner";

// =============================================================================

const result = await TMDB_CLIENT.v3.search_company({ query: QUERY });
console.log(result);

// =============================================================================
