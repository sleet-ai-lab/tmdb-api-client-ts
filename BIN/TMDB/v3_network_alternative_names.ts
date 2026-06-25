#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_network_alternative_names.ts
// Run:  bun BIN/TMDB/v3_network_alternative_names.ts
// Edit NETWORK_ID to look up a different network.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const NETWORK_ID = 49; // HBO

// =============================================================================

const result = await TMDB_CLIENT.v3.network_alternative_names({
  network_id: NETWORK_ID,
});
console.log(result);

// =============================================================================
