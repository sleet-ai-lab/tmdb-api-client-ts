// =============================================================================

import { z } from "zod";
import type { TMDB_TRENDING_TIME_WINDOW_TYPE } from "../type/TMDB_TRENDING_TIME_WINDOW_TYPE";

// =============================================================================

// Zod schema for `TMDB_TRENDING_TIME_WINDOW_TYPE`. String
// literal union of the trending window values accepted by
// the trending endpoints.
export const TMDB_TRENDING_TIME_WINDOW_TYPE_Z_CONST = z.union([
  z.literal("day"),
  z.literal("week"),
]) satisfies z.ZodType<TMDB_TRENDING_TIME_WINDOW_TYPE>;

// =============================================================================
