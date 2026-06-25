#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_configuration_primary_translations.ts
// Run:  bun BIN/TMDB/v3_configuration_primary_translations.ts
// The static list of TMDB primary translations (language tags).
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.configuration_primary_translations();
console.log(result);

// =============================================================================
