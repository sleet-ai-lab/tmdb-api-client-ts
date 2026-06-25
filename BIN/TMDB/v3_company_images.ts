#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_company_images.ts
// Run:  bun BIN/TMDB/v3_company_images.ts
// Edit COMPANY_ID to look up a different company.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const COMPANY_ID = 6194; // Warner Bros.

// =============================================================================

const result = await TMDB_CLIENT.v3.company_images({
  company_id: COMPANY_ID,
});
console.log(result);

// =============================================================================
