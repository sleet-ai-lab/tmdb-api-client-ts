#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_configuration_languages.ts
// Run:  bun BIN/TMDB/v3_configuration_languages.ts
// Fetches the static list of TMDB languages (ISO 639-1 tags +
// display names). Optional `language` query param localises
// the display names.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.configuration_languages({});
console.log("languages:", result.length);
console.log("first 3:", result.slice(0, 3));

// =============================================================================
