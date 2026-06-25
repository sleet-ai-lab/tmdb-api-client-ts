#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_credit.ts
// Run:  bun BIN/TMDB/v3_credit.ts
// Edit CREDIT_ID to look up a different credit. Valid IDs can
// be found in any *_credits response.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const CREDIT_ID = "52fe4250c3a36847f8014f70";

// =============================================================================

const result = await TMDB_CLIENT.v3.credit({ credit_id: CREDIT_ID });
console.log(result);

// =============================================================================
