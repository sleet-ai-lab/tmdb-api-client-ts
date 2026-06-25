#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_review.ts
// Run:  bun BIN/TMDB/v3_review.ts
// Edit REVIEW_ID to look up a different review. Valid IDs can
// be found via v3_movie_reviews.ts / v3_tv_reviews.ts.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const REVIEW_ID = "5f1b7f7c9b3c2c0035a9b7c1";

// =============================================================================

const result = await TMDB_CLIENT.v3.review({ review_id: REVIEW_ID });
console.log(result);

// =============================================================================
