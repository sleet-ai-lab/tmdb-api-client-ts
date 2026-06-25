// =============================================================================

import { z } from "zod";
import type { TMDB_ERROR_TYPE } from "../type/TMDB_ERROR_TYPE";

// =============================================================================

// Zod schema for `TMDB_ERROR_TYPE`. The error envelope TMDB
// returns when a request fails. `success` is pinned to the
// literal `false` since this schema describes a failure only.
export const TMDB_ERROR_TYPE_Z_CONST = z.object({
  status_code: z.number(),
  status_message: z.string(),
  success: z.literal(false),
}) satisfies z.ZodType<TMDB_ERROR_TYPE>;

// =============================================================================
