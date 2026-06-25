#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_configuration_countries.ts
// Run:  bun BIN/TMDB/v3_configuration_countries.ts
// Fetches the static list of TMDB countries (ISO 3166-1 tags +
// display names). Optional `language` query param localises the
// display names.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.configuration_countries({});
console.log("countries:", result.length);
console.log("first 3:", result.slice(0, 3));

// =============================================================================
