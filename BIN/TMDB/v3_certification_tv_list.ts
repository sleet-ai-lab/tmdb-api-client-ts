#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_certification_tv_list.ts
// Run:  bun BIN/TMDB/v3_certification_tv_list.ts
// The static list of TV content ratings by country.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.certification_tv_list();
console.log(result);

// =============================================================================
