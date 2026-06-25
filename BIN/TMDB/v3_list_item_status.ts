#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_list_item_status.ts
// Run:  bun BIN/TMDB/v3_list_item_status.ts
// Edit LIST_ID and MOVIE_ID to query a different list / movie.
// Public endpoint — no auth required. Returns whether the
// movie is on the list and the movie's ID.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const LIST_ID = 10;
const MOVIE_ID = 120; // LOTR: Fellowship

const status = await TMDB_CLIENT.v3.list_item_status({
  list_id: LIST_ID,
  movie_id: MOVIE_ID,
});
console.log(status);

// =============================================================================
