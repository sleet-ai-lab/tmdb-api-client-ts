#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_certification_movie_list.ts
// Run:  bun BIN/TMDB/v3_certification_movie_list.ts
// The static list of MPAA-style movie certifications by country.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.certification_movie_list();
console.log(result);

// =============================================================================
