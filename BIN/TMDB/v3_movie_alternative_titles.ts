#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_movie_alternative_titles.ts
// Run:  bun BIN/TMDB/v3_movie_alternative_titles.ts
// Edit MOVIE_ID to look up a different title.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const MOVIE_ID = 550; // Fight Club

// =============================================================================

const result = await TMDB_CLIENT.v3.movie_alternative_titles({
  movie_id: MOVIE_ID,
});
console.log(result);

// =============================================================================
