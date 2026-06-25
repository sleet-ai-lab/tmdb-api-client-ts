#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_watch_providers_regions.ts
// Run:  bun BIN/TMDB/v3_watch_providers_regions.ts
// Fetches the static list of TMDB-supported watch-provider
// regions (ISO 3166-1 country codes + display names).
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.watch_providers_regions({});
console.log("regions:", result.results.length);
console.log(
  "US:",
  result.results.find((r) => r.iso_3166_1 === "US"),
);

// =============================================================================
