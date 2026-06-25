#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_configuration_jobs.ts
// Run:  bun BIN/TMDB/v3_configuration_jobs.ts
// Fetches the static list of TMDB crew jobs (e.g. Director,
// Screenplay). Optional `language` query param localises the
// job names.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.configuration_jobs({});
console.log("jobs:", result.length);
console.log(result);

// =============================================================================
