#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_genre_movie_list.ts
// Run:  bun BIN/TMDB/v3_genre_movie_list.ts
// The static list of TMDB movie genres.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.genre_movie_list({
  language: "en-US",
});
console.log(result);

// =============================================================================
