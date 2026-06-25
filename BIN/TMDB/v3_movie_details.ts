#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_movie_details.ts
// Run:  bun BIN/TMDB/v3_movie_details.ts
// Edit MOVIE_ID to look up a different title.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const MOVIE_ID = 550;

// =============================================================================

const result = await TMDB_CLIENT.v3.movie_details({ movie_id: MOVIE_ID });
console.log(result);

// =============================================================================
