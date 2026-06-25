// =============================================================================

import { z } from "zod";
import type { TMDB_STATUS_RESPONSE_TYPE } from "../type/TMDB_STATUS_RESPONSE_TYPE";

// =============================================================================

// Zod schema for `TMDB_STATUS_RESPONSE_TYPE`. The generic
// success / failure envelope returned by TMDB's write
// endpoints (POST / PUT / DELETE).
export const TMDB_STATUS_RESPONSE_TYPE_Z_CONST = z.object({
  success: z.boolean().optional(),
  status_code: z.number(),
  status_message: z.string(),
}) satisfies z.ZodType<TMDB_STATUS_RESPONSE_TYPE>;

// =============================================================================
