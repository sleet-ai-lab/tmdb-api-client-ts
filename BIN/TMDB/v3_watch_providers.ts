#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_watch_providers.ts
// Run:  bun BIN/TMDB/v3_watch_providers.ts
// Reads the global watch-provider catalogue and the per-
// country provider map for a movie.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const regions = await TMDB_CLIENT.v3.watch_providers_regions({});
console.log("regions:", regions.results.length);

const movie = await TMDB_CLIENT.v3.movie_watch_providers({
  movie_id: 550,
});
console.log(
  "US buy providers:",
  movie.results.US?.buy?.map((p) => p.provider_name),
);
console.log("US link:", movie.results.US?.link);

// =============================================================================
