#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_company_details.ts
// Run:  bun BIN/TMDB/v3_company_details.ts
// Edit COMPANY_ID to look up a different company.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const COMPANY_ID = 6194; // Warner Bros.

// =============================================================================

const result = await TMDB_CLIENT.v3.company_details({
  company_id: COMPANY_ID,
});
console.log(result);

// =============================================================================
